// A fake Google AI service for the local tests. It copies the form of the real answers and errors. It is not the real Google.
// The error forms come from the Gemini API documents and from real answers to requests with a wrong key (Dec 25 2026).
const HOST = 'https://generativelanguage.googleapis.com/';
const GOOD = 'AQ.TestKey-0123456789abcdefghijWXYZ';
const info = (reason) => ({ '@type': 'type.googleapis.com/google.rpc.ErrorInfo', reason, domain: 'googleapis.com', metadata: { service: 'generativelanguage.googleapis.com' } });
const E = (code, message, status, details = []) => ({ status: code, body: { error: { code, message, status, details } } });
const ERR = {
  wrong: E(400, 'API key not valid. Please pass a valid API key.', 'INVALID_ARGUMENT', [info('API_KEY_INVALID')]),
  auth401: E(401, 'Request had invalid authentication credentials.', 'UNAUTHENTICATED', [info('ACCESS_TOKEN_TYPE_UNSUPPORTED')]),
  leaked: E(403, 'Your API key was reported as leaked. Please use another API key.', 'PERMISSION_DENIED'),
  site: E(403, 'Requests from referer https://example.com/ are blocked.', 'PERMISSION_DENIED', [info('API_KEY_HTTP_REFERRER_BLOCKED')]),
  off: E(403, 'Generative Language API has not been used in project 1 before or it is disabled.', 'PERMISSION_DENIED', [info('SERVICE_DISABLED')]),
  credit: E(402, 'Your prepayment credits are depleted.', 'RESOURCE_EXHAUSTED'),
  day: E(429, 'You exceeded your current quota.', 'RESOURCE_EXHAUSTED', [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier', quotaValue: '500' }] }, { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '9663s' }]),
  minute: E(429, 'You exceeded your current quota.', 'RESOURCE_EXHAUSTED', [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier' }] }, { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '31.4s' }]),
  busy: E(503, 'The model is overloaded. Please try again later.', 'UNAVAILABLE'),
  region: E(400, 'User location is not supported for the API use.', 'FAILED_PRECONDITION'),
  noModel: E(404, 'models/x is not found for API version v1beta.', 'NOT_FOUND')
};
const text = (t, finishReason = 'STOP') => ({ status: 200, body: { candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason }], modelVersion: 'fake' } });
const json = o => text(JSON.stringify(o));
function makeGemini() {
  const g = { calls: [], next: [], GOOD, noModels: new Set() };
  // Gives the answer for one request. Put answers in g.next to choose them; without that, a request gets "OK".
  g.answer = (url, headers, bodyText) => {
    const h = Object.fromEntries(Object.entries(headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
    const model = (url.match(/models\/([^:]+):generateContent$/) || [])[1];
    const body = JSON.parse(bodyText); g.calls.push({ url, model, key: h['x-goog-api-key'], body, auth: h.authorization });
    if (!model) return E(404, 'fake: bad path', 'NOT_FOUND');
    const bad = Object.keys(body).find(k => !['contents', 'generationConfig', 'store'].includes(k)); if (bad) return E(400, 'Unknown name "' + bad + '"', 'INVALID_ARGUMENT');
    if (h['x-goog-api-key'] !== GOOD) return ERR.wrong;
    if (g.noModels.has(model)) return ERR.noModel;
    const n = g.next.shift(); return n || text('OK');
  };
  g.wrap = fetch0 => async (url, opt = {}) => {
    if (!String(url).startsWith(HOST)) return fetch0(url, opt);
    const next = g.next[0];
    if (next === 'offline') { g.next.shift(); throw new TypeError('Failed to fetch'); }
    if (next === 'hang') { g.next.shift(); return new Promise((_, rej) => opt.signal.addEventListener('abort', () => rej(new Error('AbortError')))); }
    if (g.slow) await new Promise(r => setTimeout(r, g.slow));
    const a = g.answer(String(url), opt.headers, opt.body); const t = a.raw !== undefined ? a.raw : JSON.stringify(a.body);
    return { ok: a.status < 300, status: a.status, json: async () => JSON.parse(t), text: async () => t };
  };
  return g;
}
module.exports = { makeGemini, ERR, text, json, HOST };
