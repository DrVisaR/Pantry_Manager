// The parts that all local tests use: a simulated browser (jsdom) with fake services.
const path = require('path'), assert = require('assert'); const { JSDOM, VirtualConsole } = require('jsdom'); const { oneFile } = require('../../tools/one-file');
const SRC = path.join(__dirname, '..', 'index.html'), BASE = 'https://example.github.io/app/web-google-ai-key/', FILE = 'file:///C:/Users/x/Desktop/pantry.html';
const cfg = h => h.replace("clientId: ''", "clientId: '123-test.apps.googleusercontent.com'").replace("apiKey: ''", "apiKey: 'AIzaTEST'").replace("projectNumber: ''", "projectNumber: '123456'");
const RAW = oneFile(SRC), HTML = cfg(RAW), NOAI = oneFile(SRC, { ai: false }); const sleep = ms => new Promise(r => setTimeout(r, ms)); const errors = [];
let pass = 0; const ok = (c, m) => { assert.ok(c, m); pass++; console.log('  ok -', m); };
function page({ html = RAW, url = BASE, g, ai, user = 'a@example.com', local, session, prefs } = {}) {
  const vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/navigation|createObjectURL/.test(e.message)) errors.push(e.stack || e.message); }); vc.on('error', e => errors.push('console.error ' + e));
  return new JSDOM(html, { url, runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, beforeParse(w) {
    w.innerWidth = 1200; if (g) { g.install(w, user); const f = w.fetch; w.fetch = (u, o) => { if (o && typeof o.body === 'string' && o.body.includes('appendDimension')) { const b = JSON.parse(o.body); g.widened = b.requests.filter(r => r.appendDimension).length; b.requests = b.requests.filter(r => !r.appendDimension); o = { ...o, body: JSON.stringify(b) }; } return f(u, o); }; }
    else w.fetch = async u => { (w.__net = w.__net || []).push(String(u)); throw new TypeError('Failed to fetch'); };
    if (ai) w.fetch = ai.wrap(w.fetch); w.AbortController = AbortController; w.PANTRY_AI_WAIT = 0; w.PANTRY_AI_TIMEOUT = 150;
    if (prefs) w.localStorage.setItem('pp-prefs', JSON.stringify(prefs)); for (const k in local || {}) w.localStorage.setItem(k, local[k]); for (const k in session || {}) w.sessionStorage.setItem(k, session[k]);
    w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {}; w.navigator.clipboard = { writeText: async t => { w.__copied = t; } };
    // The simulated browser cannot draw. These lines stand in for the code that makes a photo smaller.
    w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {}; w.Image = class { set src(v) { this.width = 100; this.height = 200; setTimeout(() => this.onload(), 0); } };
    w.HTMLCanvasElement.prototype.getContext = () => ({ fillRect() {}, drawImage() {} }); w.HTMLCanvasElement.prototype.toDataURL = () => 'data:image/jpeg;base64,UEhPVE8=';
  } }).window;
}
const $ = (w, s) => w.document.querySelector(s), $$ = (w, s) => [...w.document.querySelectorAll(s)];
const click = (w, el) => { if (typeof el === 'string') el = $(w, el); assert.ok(el, 'element to click'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); };
const tab = (w, t) => click(w, `nav [data-tab=${t}]`), submit = (w, s) => $(w, s).dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
const type = (w, s, v) => { const e = $(w, s); assert.ok(e, s); e.value = v; e.dispatchEvent(new w.Event('input', { bubbles: true })); };
const start = async o => { const w = page(o); await sleep(40); click(w, '[data-act=local]'); await sleep(30); return w; };
const add = (w, name, qty, unit) => { tab(w, 'pantry'); type(w, '#qaName', name); if (qty !== undefined) $(w, '#qaQty').value = qty; if (unit) { $(w, '#qaUnit').value = unit; } submit(w, '#qaForm'); };
const person = (w, name, age, { avoid = '', goals = [], text = '', diets = [], t = {} } = {}) => { tab(w, 'family'); click(w, '[data-act=memAdd]'); $(w, '#mName').value = name; type(w, '#mAge', String(age)); $(w, '#mAvoid').value = avoid; type(w, '#mGoalText', text);
  for (const x of goals) { const e = $(w, `.mG[value=${x}]`); if (e) e.checked = true; } for (const d of diets) $(w, `.mD[value="${d}"]`).checked = true; for (const k in t) $(w, '#mT_' + k).value = t[k]; submit(w, '#memForm'); };
const photo = async (w, n = 1) => { const i = $(w, '#picIn'); Object.defineProperty(i, 'files', { value: Array.from({ length: n }, () => new w.File(['x'], 'r.jpg', { type: 'image/jpeg' })), configurable: true }); i.dispatchEvent(new w.Event('change')); await sleep(60 + 60 * n); };
const openAI = (w, id) => { click(w, '#setBtn'); click(w, '[data-act=setTab][data-v=ai]'); if (id) click(w, `[data-act=aiPick][data-v=${id}]`); };
const setKey = async (w, id, k, keep) => { openAI(w, id); $(w, '#aiKey').value = k; $(w, '#aiKeep').checked = !!keep; submit(w, '#aiForm'); await sleep(50); };
const saved = w => JSON.parse(w.localStorage.getItem('pp-local-v1')); const rows = (w, t) => { const [h, ...r] = saved(w).tabs[t]; return r.map(x => Object.fromEntries(h.map((k, i) => [k, x[i]]))); };
// Runs one group or all groups. Each group is an async function.
async function run(T) { const want = process.argv[2]; for (const k in T) if (!want || want === k) { console.log(k); await T[k](); } console.log('Script errors:', errors.length ? errors : 'none'); assert.strictEqual(errors.length, 0); console.log(`All ${pass} checks passed.`); process.exit(0); }
module.exports = { page, start, add, person, photo, openAI, setKey, saved, rows, run, ok, $, $$, click, tab, submit, type, sleep, errors, RAW, HTML, NOAI, BASE, FILE, assert };
