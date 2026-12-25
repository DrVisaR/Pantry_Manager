// Local tests for the AI part of version 3. They run the page in a simulated browser (jsdom) with a fake Google and a fake Google AI.
// Run from the top folder: NODE_PATH=<folder with jsdom> node web-google-ai-key/tests/test-ai.js
const path = require('path'), assert = require('assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const { oneFile } = require('../../tools/one-file');
const { makeGoogle } = require('../../web-google-sheets/tests/fake-google');
const { makeGemini, ERR, text, json } = require('./fake-gemini');
const SRC = path.join(__dirname, '..', 'index.html');
const cfg = h => h.replace("clientId: ''", "clientId: '123-test.apps.googleusercontent.com'").replace("apiKey: ''", "apiKey: 'AIzaTEST'").replace("projectNumber: ''", "projectNumber: '123456'");
const RAW = oneFile(SRC), HTML = cfg(RAW), SAMPLE = oneFile(SRC, { sample: true });
const BASE = 'https://drvisar.github.io/Pantry_Manager/web-google-ai-key/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0; const ok = (c, m) => { assert.ok(c, m); pass++; console.log('  ok -', m); };
const errors = [];
function page({ html = HTML, url = BASE, g, ai, user = 'a@example.com', local, session }) {
  const vc = new VirtualConsole(); vc.on('jsdomError', e => errors.push(e.stack || e.message)); vc.on('error', e => errors.push('console.error ' + e));
  return new JSDOM(html, { url, runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, beforeParse(w) {
    if (g) g.install(w, user); else w.fetch = async () => { w.__net = (w.__net || 0) + 1; throw new TypeError('Failed to fetch'); };
    if (ai) w.fetch = ai.wrap(w.fetch); w.AbortController = AbortController; w.PANTRY_AI_WAIT = 0; w.PANTRY_AI_TIMEOUT = 150;
    for (const k in local || {}) w.localStorage.setItem(k, local[k]); for (const k in session || {}) w.sessionStorage.setItem(k, session[k]);
    w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
    // The simulated browser cannot draw. These lines stand in for the code that makes a photo smaller.
    w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {};
    w.Image = class { set src(v) { this.width = 100; this.height = 200; setTimeout(() => this.onload(), 0); } };
    w.HTMLCanvasElement.prototype.getContext = () => ({ fillRect() {}, drawImage() {} }); w.HTMLCanvasElement.prototype.toDataURL = () => 'data:image/jpeg;base64,UEhPVE8=';
  } }).window;
}
const $ = (w, s) => w.document.querySelector(s), $$ = (w, s) => [...w.document.querySelectorAll(s)];
const click = (w, el) => { assert.ok(el, 'element to click'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); };
const tab = (w, t) => click(w, $(w, `[data-tab=${t}]`));
const photo = async (w, n = 1) => { const i = $(w, '#picIn'); Object.defineProperty(i, 'files', { value: Array.from({ length: n }, () => new w.File(['x'], 'r.jpg', { type: 'image/jpeg' })), configurable: true }); i.dispatchEvent(new w.Event('change')); await sleep(120 + 60 * n); };
const setKey = async (w, k, keep) => { click(w, $(w, '[data-act=settings]')); click(w, $(w, '[data-act=setTab][data-v=ai]')); $(w, '#aiKey').value = k; $(w, '#aiKeep').checked = !!keep; $(w, '#aiForm').dispatchEvent(new w.Event('submit', { cancelable: true })); await sleep(60); };
const profile = async (w, who, { diets = [], avoid = '' }) => { click(w, $(w, '[data-act=settings]')); click(w, $(w, `[data-act=setTab][data-v=${who}]`)); $$(w, '.prD').forEach(c => c.checked = diets.includes(c.value)); $(w, '#prA').value = avoid; $(w, '#prForm').dispatchEvent(new w.Event('submit', { cancelable: true })); await sleep(20); click(w, $(w, '[data-act=close]')); };
const ing = (name, pantry_item = '', quantity = 1, unit = 'ea', optional = false) => ({ quantity, unit, name, pantry_item, optional });
const rec = (name, ingredients, x = {}) => Object.assign({ name, cuisine: 'Test', minutes: 20, servings: 2, meals: ['dinner'], kid_friendly: true, ingredients, steps: ['Cook it.'], calories: 400, protein_g: 25, carbs_g: 45, fat_g: 13, prep_ahead: '' }, x);
const ideas = w => $$(w, '#aiIdeas h3').map(e => e.textContent);
const inAll = (w, s) => [w.localStorage, w.sessionStorage].some(st => Object.keys(st).some(k => String(st.getItem(k)).includes(s)));

const T = {
 async key() {
  const g = makeGoogle(), ai = makeGemini(); const w = page({ g, ai }); await sleep(60);
  click(w, $(w, '[data-act=signIn]')); await sleep(120); $(w, '#suS').checked = true; click(w, $(w, '[data-act=makeSheet]')); await sleep(250);
  ok($$(w, '#pantryList .pitem').length === 52, 'Google sign-in and the sheet work as in version 2');
  tab(w, 'meals'); ok(/Needs an AI key/.test($(w, '#aiCard').textContent) && $$(w, '#recipeList .rc').length > 5, 'no key: recipe list works, and a box tells how to add a key');
  await setKey(w, 'short'); ok(/not look like a full key/.test($(w, '#aiFormMsg').textContent) && !ai.calls.length, 'a short text is not sent to Google');
  const BADKEY = 'AQ.WrongKey-000000000000000000'; await setKey(w, BADKEY);
  ok(/did not save the key/.test($(w, '#aiFormMsg').textContent) && !inAll(w, BADKEY), 'a wrong key is not saved, and the app says why');
  ok($(w, '#aiKey').type === 'password', 'the key box hides the key');
  ai.noModels.add('gemini-3.5-flash-lite'); await setKey(w, ai.GOOD);
  ok(/Key added/.test($(w, '#setBody').textContent) && /WXYZ/.test($(w, '#setBody').textContent) && !$(w, '#setBody').innerHTML.includes(ai.GOOD), 'a good key is saved; the screen shows only the last 4 characters');
  ok(ai.calls.slice(-1)[0].model === 'gemini-3.8-flash', 'if Google retires the first model, the app uses the next one');
  ok(w.sessionStorage.getItem('pp-ai-key') === ai.GOOD && !w.localStorage.getItem('pp-ai-key'), 'default: the key is only in this tab');
  ok(ai.calls.every(c => !c.url.includes('AQ.') && c.body.store === false && !c.auth), 'the key is not in a web address, no Google pass goes to the AI, logging is off');
  click(w, $(w, '[data-act=aiRemove]')); await sleep(20); ok(!inAll(w, ai.GOOD) && $(w, '#aiKey'), 'Remove deletes the key');
  await setKey(w, ai.GOOD, true); ok(w.localStorage.getItem('pp-ai-key') === ai.GOOD && !w.sessionStorage.getItem('pp-ai-key'), 'Keep on this phone: the key stays after the tab closes');
  click(w, $(w, '[data-act=setTab][data-v=data]')); click(w, $(w, '[data-act=exportJson]')); ok(!$(w, '#fileTxt').value.includes(ai.GOOD), 'the key is not in a backup'); click(w, $(w, '[data-act=close]'));
  click(w, $(w, '[data-act=settings]')); $(w, '#prName').value = 'New name'; $(w, '#prForm').dispatchEvent(new w.Event('submit', { cancelable: true })); await sleep(450);
  ok(!JSON.stringify(g.sheets).includes(ai.GOOD) && !g.calls.some(c => c.includes('AQ.')), 'the key is not in the Google Sheet or in a Google request');
  click(w, $(w, '[data-act=setTab][data-v=data]')); click(w, $(w, '[data-act=signOut]')); await sleep(20); ok(!inAll(w, ai.GOOD), 'Sign out deletes the key from the phone'); w.close();
 },
 async receipts() {
  const g = makeGoogle(), ai = makeGemini(); const w = page({ g, ai, session: { 'pp-ai-key': ai.GOOD } }); await sleep(60);
  click(w, $(w, '[data-act=signIn]')); await sleep(120); click(w, $(w, '[data-act=makeSheet]')); await sleep(250); tab(w, 'import');
  ok(/Google AI reads it/.test($(w, '#phBadge').textContent), 'the photo card says that Google AI reads it');
  const good = { is_receipt: true, store: 'Costco', items: [{ name: 'Organic spinach', quantity: 1, unit: 'lb', category: 'Produce', is_food: true }, { name: 'Paper towels', quantity: 12, unit: 'pack', category: 'Costco Bulk', is_food: false },
   { name: '<img src=x onerror=alert(1)>Milk', quantity: 'many', unit: 'bucket', category: 'Drinks', is_food: true }, { name: 'Member 1234567890', quantity: 1, unit: 'ea', category: 'Produce', is_food: true }, null, { name: '', quantity: 1 }] };
  ai.next.push(json(good)); await photo(w);
  const names = $$(w, '#review .rn').map(i => i.value), ticks = $$(w, '#review .rk').map(i => i.checked);
  ok(names.length === 3 && names[0] === 'Organic spinach' && ticks[0] && !ticks[1], 'clean list: food is ticked, paper towels are not; a line with a long number is left out');
  ok(!$(w, '#review img') && !/[<>]/.test(names[2]) && $$(w, '#review .ru')[2].value !== 'bucket', 'strange text, units and amounts from the AI are made safe');
  ok(/Read by Google AI/.test($(w, '#revNote').textContent) && g.rows(Object.keys(g.sheets)[0], 'Pantry').length === 0, 'the list says that AI read it, and nothing is saved before the check');
  const c = ai.calls.slice(-1)[0]; ok(c.body.contents[0].parts[0].inlineData.mimeType === 'image/jpeg' && !JSON.stringify(c.body).includes('a@example.com') && c.body.generationConfig.responseFormat.text.schema.properties.items, 'the request holds the photo and the rules, not the email address'); ok(!g.ocrMade, 'the photo did not also go to Google Drive');
  click(w, $(w, '[data-act=revAdd]')); await sleep(450); ok(g.rows(Object.keys(g.sheets)[0], 'Pantry').length === 2, 'after the check, the 2 ticked items are in the sheet');
  g.ocrText = 'E 1234567 KS ORG SPINACH 4.99\nE 987654 AVOCADOS 6CT 6.49';
  const cases = [['day', [ERR.day], /all free AI requests for today/], ['minute', [ERR.minute], /Wait 32 seconds/], ['wrong key', [ERR.wrong], /did not accept your AI key/], ['refused key (401)', [ERR.auth401], /did not accept your AI key/], ['leaked key', [ERR.leaked], /seen in public/], ['key locked to another site', [ERR.site], /locked to a different web address/], ['API off', [ERR.off], /is off/], ['no credit', [ERR.credit], /no prepaid credit/], ['region', [ERR.region], /in your location/],
   ['busy two times', [ERR.busy, ERR.busy], /busy now/], ['no connection', ['offline'], /could not connect to Google AI/], ['no answer in time', ['hang'], /did not answer in time/], ['answer is not JSON', [text('Sure! Here is your list')], /could not use|did not work/], ['answer is cut', [text('{"items":[', 'MAX_TOKENS')], /too long/], ['answer is blocked', [text('', 'SAFETY')], /did not want/], ['request is blocked', [{ status: 200, body: { promptFeedback: { blockReason: 'OTHER' } } }], /did not want/], ['web page in place of an answer', [{ status: 200, raw: '<html>' }], /did not work|could not use/], ['wrong form', [json({ hello: 1 })], /could not use/], ['not a receipt', [json({ is_receipt: false, items: [] })], /did not find a receipt/], ['empty list', [json({ is_receipt: true, items: [] })], /found no items/]];
  for (const [n, next, re] of cases) { ai.next = next.slice(); const before = g.ocrMade || 0; await photo(w); const out = $(w, '#phOut').textContent;
   ok(re.test(out) && /standard reader/.test(out) && g.ocrMade === before + 1 && $$(w, '#review .rn').length === 2 && /not AI/.test($(w, '#revNote').textContent) && !out.includes(ai.GOOD), 'fallback: ' + n); }
  ai.next = [ERR.busy, json(good)]; await photo(w); ok($$(w, '#review .rn').length === 3 && !$(w, '#phOut').textContent, 'busy one time: the app tries again and it works');
  ai.next = [ERR.day]; let n0 = ai.calls.length; await photo(w, 3); ok(ai.calls.length === n0 + 1, '3 photos after the daily limit: the app asks the AI only one time');
  ai.next = [json(good), text('x'), json(good)]; await photo(w, 3); ok(/read 2 photos. The standard reader read the rest/.test($(w, '#revNote').textContent), '3 photos, one bad answer: the list says who read what'); w.close();
 },
 async recipes() {
  const g = makeGoogle(), ai = makeGemini(); const w = page({ g, ai, session: { 'pp-ai-key': ai.GOOD } }); await sleep(60);
  click(w, $(w, '[data-act=signIn]')); await sleep(120); $(w, '#suA').value = 'Zebulon'; $(w, '#suS').checked = true; click(w, $(w, '[data-act=makeSheet]')); await sleep(250); const SID = Object.keys(g.sheets)[0];
  await profile(w, 'A', { diets: ['vegetarian'], avoid: 'peanuts, mustard' }); await sleep(400); tab(w, 'meals');
  const set = { recipes: [
   rec('Spinach rice', [ing('spinach', 'Baby spinach', 5, 'oz'), ing('rice', 'Kirkland basmati rice', 0.5, 'lb')]),
   rec('Chicken bowl', [ing('chicken', 'Chicken breast', 1, 'lb'), ing('rice')]), rec('Satay noodles', [ing('tofu'), ing('satay sauce')]), rec('Potato salad', [ing('potatoes', 'Potatoes', 1, 'lb'), ing('mustard')]),
   rec('Hidden broth soup', [ing('carrots', 'Carrots', 1, 'lb'), ing('onion')], { steps: ['Add the chicken stock.'] }),
   rec('Macro star', [ing('greek yogurt', 'Greek yogurt', 8, 'oz'), ing('strawberries', 'Strawberries', 4, 'oz')], { protein_g: 47, carbs_g: 80, fat_g: 24, calories: 760, name: 'Yogurt bowl; =HYPERLINK("x")' }),
   rec('Broken', [ing('x', '', -4)]), rec('No steps', [ing('rice'), ing('beans')], { steps: [] })] };
  ai.next.push(json(set)); ai.slow = 30; click(w, $(w, 'button[data-act=aiIdeas]')); ok($(w, 'button[data-act=aiIdeas]').disabled, 'the button is off while the app waits'); click(w, $(w, 'button[data-act=aiIdeas]')); await sleep(120); ai.slow = 0;
  ok(ai.calls.length === 1, 'two taps send one request');
  ok(ideas(w).length === 2 && ideas(w).includes('Spinach rice') && !ideas(w).some(n => /Chicken|Satay|Potato|broth|Broken|steps/.test(n)), 'only safe and complete ideas show: ' + ideas(w).join(' | '));
  ok(/left out 4 ideas/.test($(w, '#aiNote').textContent) && /"mustard"/.test($(w, '#aiNote').textContent), 'the app says that it left out 4, and that it knows "mustard" only as a word');
  ok($$(w, '#aiIdeas .flag').length === 2 && /AI estimate/.test($(w, '#aiIdeas').textContent) && /Read the labels/.test($(w, '#aiIdeas').textContent), 'each idea has the AI-made mark, and a warning to read the labels');
  const p = ai.calls[0].body.contents[0].parts[0].text;
  ok(/Never use these foods[^\n]*peanuts, mustard/.test(p) && /all these diets: vegetarian/.test(p) && /Put taste first/.test(p) && /"Baby spinach"/.test(p), 'the request has the foods to avoid, the diet, the taste choice and the pantry');
  ok(!/Zebulon|a@example|Chicken breast/.test(p), 'the request has no person name or email, and no pantry food that breaks the diet');
  click(w, $(w, '[data-act=mode][data-v=macros]')); ok(ideas(w)[0].startsWith('Yogurt bowl') && /You changed/.test($(w, '#aiNote').textContent), 'the macros switch changes the order of the ideas');
  click(w, $(w, '[data-act=mode][data-v=taste]')); await profile(w, 'A', { diets: ['vegetarian', 'dairy-free'], avoid: 'peanuts, mustard' }); ok(ideas(w).length === 1 && /does not fit/.test($(w, '#aiNote').textContent), 'a new diet hides an old idea at once');
  await profile(w, 'A', { diets: ['vegetarian'], avoid: '' }); const id = w.PANTRY_AI && $$(w, '#aiIdeas [data-act=keepRecipe]').find(b => /Yogurt/.test(b.closest('article').textContent)).dataset.id;
  click(w, $(w, `[data-act=keepRecipe][data-id="${id}"]`)); await sleep(450); let row = g.rows(SID, 'Recipes').find(r => r.Id === id);
  ok(row && !/;/.test(row.Name) && row.Name.startsWith('Yogurt bowl') && row.PartyDish === 'no' && /dairy/.test(row.Allergens) && !/vegan|df/.test(row.Diets), 'Keep recipe saves one row; the app finds "dairy" itself');
  ok($(w, `#recipeList [data-act=dropRecipe][data-id="${id}"]`).closest('article').querySelector('.flag') && !$(w, `#aiIdeas [data-id="${id}"]`), 'the kept recipe is in the normal list, still marked AI-made');
  await profile(w, 'A', { avoid: 'milk' }); ok(!$(w, `#recipeList [data-id="${id}"]`), 'a kept AI recipe is checked again when a person adds an allergy'); await profile(w, 'A', {});
  click(w, $(w, `#recipeList [data-act=dropRecipe][data-id="${id}"]`)); await sleep(400); ok(!g.rows(SID, 'Recipes').some(r => r.Id === id) && g.rows(SID, 'Recipes').length === 18, 'Remove recipe deletes only that row');
  const sid2 = $(w, '#aiIdeas [data-act=planIt]').dataset.id; click(w, $(w, '#aiIdeas [data-act=planIt]')); click(w, $(w, '#sheetIn [data-act=close]')); await sleep(350); ok(!g.rows(SID, 'Recipes').some(r => /^ai-/.test(r.Id)), 'Cancel in Add to plan saves nothing');
  click(w, $(w, `#aiIdeas [data-act=planIt][data-id="${sid2}"]`)); $(w, '#ppForm').dispatchEvent(new w.Event('submit', { cancelable: true })); await sleep(450); ok(g.rows(SID, 'Plan').some(r => r.RecipeId === sid2) && g.rows(SID, 'Recipes').some(r => r.Id === sid2), 'Add to plan also saves the recipe, so the partner sees it');
  tab(w, 'meals'); const sp = g.rows(SID, 'Pantry').find(r => r.Name === 'Baby spinach').Qty; click(w, $$(w, '#recipeList [data-act=cooked]').find(b => /^ai-/.test(b.dataset.id))); await sleep(450); ok(sp === 10 && g.rows(SID, 'Pantry').find(r => r.Name === 'Baby spinach').Qty === 5, 'Cooked this takes the right pantry item (10 oz to 5 oz of spinach)');
  ai.next = [ERR.day]; click(w, $(w, 'button[data-act=aiIdeas]')); await sleep(60); ok(/for today/.test($(w, '#aiMsg').textContent) && /list below still works/.test($(w, '#aiMsg').textContent) && $$(w, '#recipeList .rc').length > 5, 'daily limit: clear message, and the recipe list still works');
  await profile(w, 'A', { avoid: 'rice' }); ai.next = [json({ recipes: [rec('Rice bowl', [ing('rice'), ing('beans')])] })]; click(w, $(w, 'button[data-act=aiIdeas]')); await sleep(60); ok(/shows none of them/.test($(w, '#aiMsg').textContent), 'all ideas are unsafe: the app shows none and says why');
  await profile(w, 'B', { avoid: 'shellfish' }); click(w, $(w, '[data-act=prof][data-v=F]')); ai.next = [json({ recipes: [rec('Prawn pasta', [ing('prawns'), ing('pasta')]), rec('Bean chili', [ing('beans'), ing('tomatoes', 'Tomatoes', 2)])] })]; click(w, $(w, 'button[data-act=aiIdeas]')); await sleep(60);
  ok(ideas(w).join() === 'Bean chili' && /rice, shellfish/.test(ai.calls.slice(-1)[0].body.contents[0].parts[0].text), 'Family view uses the foods to avoid of both partners'); w.close();
 },
 async demo() {
  for (const [name, html] of [['web page', RAW], ['sample page for claude.ai', SAMPLE]]) {
   const w = page({ html, url: BASE + '?demo' }); await sleep(100); tab(w, 'import');
   ok(/Sample, not real AI/.test($(w, '#phBadge').textContent), name + ': the photo card says that it is a sample'); await photo(w); ok(/cannot read your own photo/.test($(w, '#phOut').textContent), name + ': a real photo is refused with a clear message');
   click(w, $(w, '[data-act=aiSample]')); ok($$(w, '#review .rn').length === 6 && $$(w, '#review .rk').filter(c => c.checked).length === 5 && /No AI read this/.test($(w, '#revNote').textContent), name + ': sample receipt gives 5 foods and 1 other item');
   tab(w, 'meals'); click(w, $(w, 'button[data-act=aiIdeas]')); await sleep(20); ok(ideas(w).length === 5 && /written in advance/.test($(w, '#aiCard').textContent) && $$(w, '#aiIdeas .flag').every(f => f.textContent === 'Sample idea'), name + ': 5 sample ideas, marked as samples, not as AI');
   await profile(w, 'A', { avoid: 'nuts, dairy' }); ok(ideas(w).length === 2 && !ideas(w).some(n => /almond|oats/i.test(n)), name + ': the allergy check hides sample ideas too (' + ideas(w).join(' | ') + ')'); ok(!w.__net, name + ': no network request'); w.close();
  }
  const s = page({ html: SAMPLE, url: 'https://x.claudeusercontent.com/?demo', local: { 'pp-ai-key': 'AQ.should-not-be-used-0000000' } }); await sleep(80); click(s, $(s, '[data-act=settings]')); click(s, $(s, '[data-act=setTab][data-v=ai]')); ok(!$(s, '#aiKey') && /do not type a key here/.test($(s, '#setBody').textContent), 'sample page: no box for a real key'); s.close();
  const ai = makeGemini(); const w = page({ html: RAW, url: BASE + '?demo', ai }); await sleep(80); await setKey(w, ai.GOOD); click(w, $(w, '[data-act=close]')); tab(w, 'meals'); ok(/Google AI/.test($(w, '#aiCard .live').textContent), 'web page demo: a real key gives real AI, without Google sign-in'); ok(/Only your AI requests go to Google/.test($(w, '#modeBar').textContent), 'the demo bar then says that AI requests go to Google'); w.close();
 }
};
(async () => {
  const only = process.argv[2]; const names = only ? [only] : Object.keys(T);
  for (const n of names) { console.log(n); await T[n](); }
  console.log('\nScript errors:', errors.length ? errors : 'none'); assert.strictEqual(errors.length, 0); console.log(`All ${pass} checks passed.`); process.exit(0);
})().catch(e => { console.error('FAILED:', e && e.stack || e, errors); process.exit(1); });
