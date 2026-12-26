// Fake Gemini, ChatGPT and Claude services for the local tests. They copy the form of the real requests, answers and errors. They are not the real services.
// Sources: the API documents of Google, OpenAI and Anthropic, and real answers of Google and Anthropic to a wrong key (Dec 25 and 26 2026).
const assert = require('assert');
const HOSTS = { gemini: 'https://generativelanguage.googleapis.com/', openai: 'https://api.openai.com/', claude: 'https://api.anthropic.com/' };
const GOOD = { gemini: 'AQ.TestKey-0123456789abcdefghijWXYZ', openai: 'sk-proj-TestKey0123456789abcdefghiWXYZ', claude: 'sk-ant-api03-TestKey0123456789abcWXYZ' };
const g = (status, message, st, details = []) => ({ status, body: { error: { code: status, message, status: st, details } } });
const o = (status, code, message, type = null) => ({ status, body: { error: { message, type, param: null, code } } });
const c = (status, type, message) => ({ status, body: { type: 'error', error: { type, message }, request_id: 'req_1' } });
const info = reason => ({ '@type': 'type.googleapis.com/google.rpc.ErrorInfo', reason });
const quota = id => ({ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: id }] });
// The same problem in the words of each service.
const ERR = {
  gemini: { wrong: g(400, 'API key not valid. Please pass a valid API key.', 'INVALID_ARGUMENT', [info('API_KEY_INVALID')]), credit: g(402, 'Your prepayment credits are depleted.', 'RESOURCE_EXHAUSTED'),
    minute: { ...g(429, 'You exceeded your current quota.', 'RESOURCE_EXHAUSTED', [quota('GenerateRequestsPerMinutePerProjectPerModel-FreeTier'), { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '31.4s' }]) },
    day: g(429, 'You exceeded your current quota.', 'RESOURCE_EXHAUSTED', [quota('GenerateRequestsPerDayPerProjectPerModel-FreeTier')]), leaked: g(403, 'Your API key was reported as leaked.', 'PERMISSION_DENIED'),
    refused: g(403, 'Permission denied.', 'PERMISSION_DENIED'), noModel: g(404, 'models/x is not found', 'NOT_FOUND'), busy: g(503, 'The model is overloaded.', 'UNAVAILABLE'), region: g(400, 'User location is not supported for the API use.', 'FAILED_PRECONDITION'), bad: g(400, 'Invalid JSON payload.', 'INVALID_ARGUMENT') },
  openai: { wrong: o(401, 'invalid_api_key', 'Incorrect API key provided: sk-bad.', 'invalid_request_error'), credit: o(429, 'credit_balance_exhausted', 'Your credit balance is depleted.', 'insufficient_quota'), minute: { ...o(429, 'rate_limit_exceeded', 'Rate limit reached.', 'requests'), wait: '32' },
    spend: o(429, 'project_spend_limit_exceeded', 'The project reached its limit.', 'insufficient_permissions'), refused: o(401, 'missing_scope', 'You have insufficient permissions for this operation. Missing scopes: api.responses.write.'), noModel: o(404, 'model_not_found', 'The model does not exist or you do not have access to it.'), busy: o(503, 'server_is_overloaded', 'Overloaded.', 'service_unavailable_error'), region: o(403, 'unsupported_country_region_territory', 'Country, region, or territory not supported'), bad: o(400, 'invalid_value', 'Invalid value.') },
  claude: { wrong: c(401, 'authentication_error', 'invalid x-api-key'), credit: c(402, 'billing_error', 'Your credit balance is too low.'), minute: { ...c(429, 'rate_limit_error', 'This request would exceed your rate limit.'), wait: '32' },
    spend: c(429, 'rate_limit_error', 'You have reached your monthly spend limit.'), refused: c(403, 'permission_error', 'Your API key does not have permission.'), noModel: c(404, 'not_found_error', 'model: x'), busy: c(529, 'overloaded_error', 'Overloaded'), bad: c(400, 'invalid_request_error', 'output_config: bad.') }
};
// A real service refuses a schema that is not complete. This check does the same.
function strictSchema(s, at = 'schema') { if (Array.isArray(s) || !s || typeof s !== 'object') return; if (s.type === 'object') { assert.strictEqual(s.additionalProperties, false, at + ': additionalProperties'); assert.deepStrictEqual([...s.required].sort(), Object.keys(s.properties).sort(), at + ': required'); for (const k in s.properties) strictSchema(s.properties[k], at + '.' + k); } if (s.items) strictSchema(s.items, at + '[]'); for (const k in s) assert.ok(['type', 'properties', 'required', 'items', 'enum', 'additionalProperties'].includes(k), at + ': ' + k); }
const only = (obj, keys, what) => { for (const k in obj) assert.ok(keys.includes(k), what + ' has the unknown field ' + k); };
const SVC = {
  gemini: { read(url, h, b) { const model = (url.match(/v1beta\/models\/([\w.-]+):generateContent$/) || [])[1]; assert.ok(model, 'Gemini address'); only(b, ['contents', 'generationConfig', 'store'], 'Gemini'); assert.strictEqual(b.store, false); const p = b.contents[0].parts, f = b.generationConfig && b.generationConfig.responseFormat.text;
      if (f) assert.strictEqual(f.mimeType, 'APPLICATION_JSON'); const i = p.find(x => x.inlineData); return { key: h['x-goog-api-key'], model, text: p.find(x => x.text).text, image: i && i.inlineData.data, schema: f && f.schema }; },
    ok: t => ({ candidates: [{ content: { role: 'model', parts: [{ text: 'thinking', thought: true }, { text: t }] }, finishReason: 'STOP' }] }), cut: t => ({ candidates: [{ content: { parts: [{ text: t }] }, finishReason: 'MAX_TOKENS' }] }), no: () => ({ candidates: [{ finishReason: 'SAFETY' }] }) },
  openai: { read(url, h, b) { assert.strictEqual(url, HOSTS.openai + 'v1/responses'); only(b, ['model', 'store', 'max_output_tokens', 'input', 'text'], 'OpenAI'); assert.strictEqual(b.store, false); const p = b.input[0].content, f = b.text && b.text.format;
      if (f) { assert.ok(f.type === 'json_schema' && f.strict === true && f.name); strictSchema(f.schema); } const i = p.find(x => x.type === 'input_image'); if (i) assert.ok(/^data:image\/jpeg;base64,/.test(i.image_url)); return { key: (h.authorization || '').replace('Bearer ', ''), model: b.model, text: p.find(x => x.type === 'input_text').text, image: i && i.image_url.split(',')[1], schema: f && f.schema }; },
    ok: t => ({ status: 'completed', output: [{ type: 'reasoning', summary: [] }, { type: 'message', role: 'assistant', content: [{ type: 'output_text', text: t }] }] }), cut: t => ({ status: 'incomplete', incomplete_details: { reason: 'max_output_tokens' }, output: [{ type: 'message', content: [{ type: 'output_text', text: t }] }] }), no: () => ({ status: 'completed', output: [{ type: 'message', content: [{ type: 'refusal', refusal: 'No.' }] }] }) },
  claude: { read(url, h, b) { assert.strictEqual(url, HOSTS.claude + 'v1/messages'); assert.strictEqual(h['anthropic-dangerous-direct-browser-access'], 'true'); assert.strictEqual(h['anthropic-version'], '2026-10-21'); only(b, ['model', 'max_tokens', 'fallbacks', 'output_config', 'messages'], 'Claude'); assert.ok(b.max_tokens > 0);
      if (/haiku/.test(b.model)) assert.ok(!b.fallbacks && !h['anthropic-beta']); else assert.ok(b.fallbacks === 'default' && h['anthropic-beta'] === 'server-side-fallback-2026-07-01'); const p = b.messages[0].content, f = b.output_config.format; if (f) { assert.strictEqual(f.type, 'json_schema'); strictSchema(f.schema); }
      const i = p.find(x => x.type === 'image'); if (i) assert.ok(i.source.type === 'base64' && i.source.media_type === 'image/jpeg'); return { key: h['x-api-key'], model: b.model, text: p.find(x => x.type === 'text').text, image: i && i.source.data, schema: f && f.schema }; },
    ok: t => ({ type: 'message', stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: t }] }), cut: t => ({ type: 'message', stop_reason: 'max_tokens', content: [{ type: 'text', text: t }] }), no: () => ({ type: 'message', stop_reason: 'refusal', content: [] }) }
};
// ai.next: a list of answers. An object = a JSON answer. A string = a problem from ERR, or 'cut', 'no', 'text', 'offline', 'hang'. With no answer in the list, the service says "OK".
function makeAI() {
  const ai = { calls: [], next: [], GOOD, noModels: new Set(), slow: 0 };
  const which = url => Object.keys(HOSTS).find(k => url.startsWith(HOSTS[k]));
  ai.answer = (url, headers, bodyText) => {
    const id = which(url), h = Object.fromEntries(Object.entries(headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
    let q; try { q = SVC[id].read(url, h, JSON.parse(bodyText)); } catch (e) { ai.formError = e; return ERR[id].bad; }
    ai.calls.push({ id, url, ...q }); if (q.key !== GOOD[id]) return ERR[id].wrong; if (ai.noModels.has(q.model)) return ERR[id].noModel;
    const n = ai.next.shift(), S = SVC[id]; if (n === undefined) return { status: 200, body: S.ok('OK') }; if (typeof n === 'object') return { status: 200, body: S.ok(JSON.stringify(n)) };
    if (n === 'cut') return { status: 200, body: S.cut('{"items":[') }; if (n === 'no') return { status: 200, body: S.no() }; if (n === 'text') return { status: 200, body: S.ok('Here is your list!') };
    assert.ok(ERR[id][n], id + ' has no ' + n); return ERR[id][n];
  };
  ai.wrap = fetch0 => async (url, opt = {}) => {
    if (!which(String(url))) return fetch0(url, opt); const n = ai.next[0];
    if (n === 'offline') { ai.next.shift(); throw new TypeError('Failed to fetch'); }
    if (n === 'hang') { ai.next.shift(); return new Promise((_, rej) => opt.signal.addEventListener('abort', () => rej(new Error('AbortError')))); }
    if (ai.slow) await new Promise(r => setTimeout(r, ai.slow)); const a = ai.answer(String(url), opt.headers, opt.body);
    return { ok: a.status < 300, status: a.status, headers: { get: k => k === 'retry-after' ? a.wait || null : null }, json: async () => JSON.parse(JSON.stringify(a.body)) };
  };
  return ai;
}
module.exports = { makeAI, ERR, GOOD, HOSTS };
