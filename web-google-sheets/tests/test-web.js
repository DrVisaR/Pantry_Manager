// Local test: runs the real index.html in jsdom (a simulated browser) against fake Google services.
// Run: NODE_PATH=<folder with jsdom> node tests/test-web.js index.html
const { JSDOM, VirtualConsole } = require('jsdom');
const { makeGoogle } = require('./fake-google');
const assert = require('assert');
const fs = require('fs');
const file = process.argv[2] || 'index.html';
const RAW = fs.readFileSync(file, 'utf8');
const CONFIGURED = RAW.replace("clientId: ''", "clientId: '123-test.apps.googleusercontent.com'").replace("apiKey: ''", "apiKey: 'AIzaTEST'").replace("projectNumber: ''", "projectNumber: '123456'");
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0;
const ok = (c, m) => { assert.ok(c, m); pass++; console.log('  ok -', m); };
const BASE = 'https://drvisar.github.io/Pantry_Manager/';

function page({ html = CONFIGURED, url = BASE, g, user, errors, opts = {}, prefs = { pview: 'list', showQty: true } }) {
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errors.push((user || 'page') + ': ' + (e.stack || e.message)));
  vc.on('error', e => errors.push((user || 'page') + ': console.error ' + e));
  const dom = new JSDOM(html, { url, runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      if (g) g.install(w, user, opts);
      if (prefs) try { w.localStorage.setItem('pp-prefs', JSON.stringify(prefs)); } catch (e) {}
      w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
      w.navigator.clipboard = { writeText: async t => { w.__copied = t; } };
      w.addEventListener('error', e => errors.push((user || 'page') + ': ' + e.message));
    } });
  return dom.window;
}
const $ = (w, s) => w.document.querySelector(s);
const $$ = (w, s) => [...w.document.querySelectorAll(s)];
const click = (w, el) => { assert.ok(el, 'element to click'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const wake = async w => { w.document.dispatchEvent(new w.Event('visibilitychange')); await sleep(150); };
const itemText = (w, id) => { const b = $(w, `[data-act=inc][data-id="${id}"]`); return b ? b.parentElement.textContent : ''; };

(async () => {
  const errors = [];

  console.log('1. Engine: row changes and dates');
  {
    const W = page({ html: RAW, url: BASE + '?demo', errors });
    await sleep(100);
    const { Engine, E } = W.__pantry;
    ok(E.serialYmd(46392) === '2027-01-05', 'a sheet day number becomes 2027-01-05');
    ok(E.textYmd('1/5/2027') === '2027-01-05', 'a typed US date becomes 2027-01-05');
    const snap = E.snapFromValues('v1', { Pantry: [W.__pantry.E.headRow('Pantry'), ['a', 'Milk', 'Dairy & Eggs', 1, 'gal', '2026-12-20', 46392, '', '', ''], ['b', 'Eggs', 'Dairy & Eggs', 12, 'ea', '', '', '', '', ''], ['c', 'Rice', 'Pantry Staples', 5, 'lb', '', '', '', '', '']],
      Plan: [E.headRow('Plan')], Prep: [E.headRow('Prep')], Recipes: [E.headRow('Recipes')], Profiles: [E.headRow('Profiles')], MealLog: [E.headRow('MealLog')], Settings: [E.headRow('Settings')] });
    const all = Engine.getAll(snap, { me: 'x' });
    ok(all.pantry[0].exp === '2027-01-05', 'getAll gives use-by dates as text');
    const ch = Engine.apply(snap, [{ t: 'item.adjust', id: 'a', delta: 1 }, { t: 'item.del', id: 'b' }, { t: 'item.del', id: 'c' },
      { t: 'item.put', item: { id: 'n', name: 'Okra', cat: 'Produce', qty: 1, unit: 'lb', added: '2026-12-24', exp: '2026-12-28' } }], 'x', 't');
    ok(ch.Pantry.updates.length === 1 && ch.Pantry.updates[0].i === 1 && ch.Pantry.updates[0].v[3] === 2, 'one update on row 1, qty 2');
    ok(JSON.stringify(ch.Pantry.deletes) === '[3,2]', 'deletes go from the bottom up');
    ok(ch.Pantry.appends.length === 1 && ch.Pantry.appends[0][1] === 'Okra', 'new item is an append');
    ok(Engine.apply(snap, [{ t: 'item.del', id: 'zzz' }], 'x', 't') === null, 'no change gives no write');
    W.close();
  }

  console.log('2. Demo mode, no Google');
  {
    const W = page({ html: RAW, url: BASE, errors, prefs: null });
    await sleep(100);
    ok(/Welcome to Pantry/.test($(W, '#boot').textContent), 'welcome card shows');
    ok($(W, '[data-act=signIn]').disabled, 'sign-in is off when no client ID is set');
    ok(W.document.body.classList.contains('pre'), 'tabs hidden before a pantry opens');
    click(W, $(W, '[data-act=demo]')); await sleep(200);
    ok($$(W, '#pantryList .pitem').length === 52, 'demo shows 52 sample items');
    ok($$(W, '#pantryList .tile').length === 52 && !$(W, '#pantryList [data-act=inc]'), 'default view is the grid, with no amounts');
    ok(!/\d+ (oz|lb|ea|cup)\b/.test($(W, '#pantryList').textContent), 'no quantities show by default');
    ok($$(W, '#pantryList .tile .pic').every(e => e.textContent.trim().length > 0), 'each tile has a picture');
    ok($$(W, '#pantryList .cboxes > .cbox').length === 5 && $$(W, '#pantryList .cbox').every(bx => bx.querySelector('h3') && bx.querySelector('.tiles')), 'grid: one box for each of the 5 categories, side by side');
    ok($$(W, '#pantryList .cbox').map(bx => bx.style.getPropertyValue('--cols')).join(',') === '5,3,2,5,3', 'box widths follow the item counts (17, 7, 4, 17, 7 items), to keep the boxes near square');
    ok(!/main\{max-width/.test(W.document.querySelector('style').textContent), 'the page uses the full screen width');
    ok($(W, '#pantryList .tile[title="Strawberries"] .pic').textContent === '🍓' && $(W, '#pantryList .tile[title="Kirkland eggs"] .pic').textContent === '🥚', 'pictures match the item names');
    click(W, $(W, '[data-act=pview][data-v=pics]'));
    ok($$(W, '#pantryList .ptile').length === 52 && !$(W, '#pantryList .ptile .tn') && $(W, '#pantryList .ptile').getAttribute('aria-label').length > 3, 'picture view: pictures only, names for screen readers');
    const t0 = new W.Date(); t0.setHours(0, 0, 0, 0);
    const soonN = W.__pantry.S.pantry.filter(x => { const [y, m, d] = x.exp.split('-').map(Number); return Math.round((new W.Date(y, m - 1, d) - t0) / 864e5) <= 3; }).length;
    ok(soonN > 0 && $$(W, '#pantryList .ptile .dot').length === soonN, 'a dot on each item to use in the next 3 days');
    ok(!$(W, '#soon') && !$(W, '.soon'), 'no Use soon panel');
    ok(!$(W, '#qaWrap') && $$(W, '#t-pantry button[type=submit]').length === 1, 'one Add button only');
    ok($(W, '#ctxBar').classList.contains('hide'), 'no profile or ranking bar on the Pantry page');
    click(W, $(W, '[data-tab=meals]'));
    ok(!$(W, '#ctxBar').classList.contains('hide') && !$(W, '#ctxBar').classList.contains('noprof'), 'profile and ranking bar on Meals');
    click(W, $(W, '[data-tab=party]'));
    ok(!$(W, '#ctxBar').classList.contains('hide') && $(W, '#ctxBar').classList.contains('noprof'), 'Party shows only the ranking switch');
    click(W, $(W, '[data-tab=pantry]'));
    ok(/--bg:light-dark\(#ffffff/.test(W.document.querySelector('style').textContent), 'page background is white');
    click(W, $(W, '[data-act=pview][data-v=list]'));
    ok($$(W, '#pantryList .lrow').length === 52 && !$(W, '#pantryList [data-act=inc]'), 'list view, still no amounts');
    const sq = $(W, '#showQty'); sq.checked = true; sq.dispatchEvent(new W.Event('change'));
    ok($(W, '#pantryList [data-act=inc]') && /\d+ (oz|lb|ea|cup)/.test($(W, '#pantryList').textContent), 'Show amounts adds the + and - controls');
    ok(JSON.parse(W.localStorage.getItem('pp-prefs')).pview === 'list', 'the view choice is remembered');
    sq.checked = false; sq.dispatchEvent(new W.Event('change')); click(W, $(W, '[data-act=pview][data-v=grid]'));
    click(W, $(W, '#pantryList .tile')); ok(/left/.test($(W, '#sheetIn').textContent) && $(W, '#sheetIn #edQty'), 'tap a tile: the amount shows in the item card');
    click(W, $(W, '#sheetIn [data-act=cookWith]')); ok(W.__pantry.S && $(W, '#t-meals').classList.contains('on') && W.document.getElementById('sheet').classList.contains('hide'), 'Find a recipe in the item card opens Meals');
    click(W, $(W, '[data-tab=pantry]'));
    ok(/Demo\./.test($(W, '#modeBar').textContent), 'demo banner shows');
    ok($(W, '#syncBadge').textContent === 'Demo', 'badge says Demo');
    $(W, '#qaName').value = 'okra'; $(W, '#qaName').dispatchEvent(new W.Event('input'));
    $(W, '#qaForm').dispatchEvent(new W.Event('submit', { cancelable: true })); await sleep(500);
    const saved = JSON.parse(W.localStorage.getItem('pp-demo-v1'));
    ok(saved.tabs.Pantry.some(r => r[1] === 'Okra'), 'demo change saved in this browser');
    click(W, $(W, '[data-tab=import]'));
    $(W, '#pasteBox').value = 'COSTCO WHOLESALE\nE 1234567 KS ORG SPINACH 4.99\nE 987654 AVOCADOS 6CT 6.49\nSUBTOTAL 11.48\nTAX 0.00';
    click(W, $(W, '[data-act=parseLocal]')); await sleep(20);
    const n2 = $$(W, '#review .rn').map(i => i.value);
    ok(n2.some(n => /spinach/i.test(n)) && n2.some(n => /avocado/i.test(n)) && !n2.some(n => /tax|subtotal/i.test(n)), 'pasted receipt parsed: ' + n2.join(', '));
    ok(/paste the receipt text/.test((await (async () => { W.__pantry; const out = $(W, '#phOut'); const f = new W.File(['x'], 'r.jpg', { type: 'image/jpeg' });
      const inp = $(W, '#picIn'); Object.defineProperty(inp, 'files', { value: [f], configurable: true }); inp.dispatchEvent(new W.Event('change')); await sleep(50); return out.textContent; })())), 'photo reading asks for sign-in in the demo');
    const html = '<html><body><table><tr><td>Organic strawberries 16 oz</td><td>$4.99</td></tr><tr><td>Greek yogurt 32 oz</td><td>$5.49</td></tr><tr><td>Subtotal</td><td>$10.48</td></tr></table></body></html>';
    const fin = $(W, '#fileIn'); Object.defineProperty(fin, 'files', { value: [new W.File([html], 'order.html', { type: 'text/html' })], configurable: true });
    fin.dispatchEvent(new W.Event('change')); await sleep(100);
    const n3 = $$(W, '#review .rn').map(i => i.value);
    ok(n3.some(n => /strawberr/i.test(n)) && n3.some(n => /yogurt/i.test(n)) && !n3.some(n => /subtotal/i.test(n)), 'uploaded order email (.html) parsed: ' + n3.join(', '));
    click(W, $(W, '[data-tab=plan]'));
    ok($(W, '#calSyncBtn').disabled && /Export \.ics/.test($(W, '#calStatus').textContent), 'calendar sync is off in the demo, .ics offered');
    click(W, $(W, '[data-act=settings]')); click(W, $(W, '[data-act=setTab][data-v=data]'));
    ok(/only in this browser/.test($(W, '#setBody').textContent), 'demo data tab explains where data is');
    click(W, $(W, '[data-act=demoReset]')); await sleep(200); click(W, $(W, '[data-tab=pantry]'));
    ok($$(W, '#pantryList .pitem').length === 52, 'demo reset gives 52 items again');
    click(W, $(W, '[data-act=leaveDemo]')); await sleep(50);
    ok(/Welcome/.test($(W, '#boot').textContent) && W.localStorage.getItem('pp-mode') === null, 'leave demo goes back to welcome');
    W.close();
  }

  const g = makeGoogle();
  console.log('3. First sign-in: make the pantry sheet');
  const A = page({ g, user: 'a@example.com', errors });
  await sleep(100);
  ok(!$(A, '[data-act=signIn]').disabled, 'sign-in is on when a client ID is set');
  click(A, $(A, '[data-act=signIn]')); await sleep(200);
  ok(g.lastScope === 'https://www.googleapis.com/auth/drive.file', 'sign-in asks only for drive.file');
  ok(/Make your pantry/.test($(A, '#boot').textContent), 'no sheet yet, so the app offers to make one');
  $(A, '#suA').value = 'Alex'; $(A, '#suB').value = 'Sam'; $(A, '#suS').checked = true;
  click(A, $(A, '[data-act=makeSheet]')); await sleep(400);
  const SID = Object.keys(g.sheets)[0];
  ok(SID && g.files[SID].owner === 'a@example.com', 'sheet made in A\'s Drive');
  ok(g.tab(SID, 'Pantry') && g.tab(SID, 'Read me') && !g.tab(SID, 'Sheet1'), 'tabs made, empty Sheet1 removed');
  ok(g.rows(SID, 'Pantry').length === 52 && g.rows(SID, 'Recipes').length === 18, '52 sample items and 18 recipes');
  ok(g.rows(SID, 'Profiles')[0].Name === 'Alex', 'names from setup');
  ok($$(A, '#pantryList .pitem').length === 52 && $(A, '#syncBadge').textContent === 'Saved to sheet', 'app shows the pantry');
  ok(A.localStorage.getItem('pp-sheet:a@example.com') === SID, 'app remembers the sheet');

  console.log('4. Quick add, then the partner joins with the link');
  $(A, '#qaName').value = 'okra'; $(A, '#qaName').dispatchEvent(new A.Event('input'));
  $(A, '#qaForm').dispatchEvent(new A.Event('submit', { cancelable: true })); await sleep(500);
  const okra = g.rows(SID, 'Pantry').find(r => r.Name === 'Okra');
  ok(okra && okra.UpdatedBy === 'a@example.com' && okra.Category === 'Produce', 'okra row written by A');
  click(A, $(A, '[data-act=settings]')); click(A, $(A, '[data-act=setTab][data-v=data]'));
  ok($(A, '#setBody input[readonly]').value === BASE + '?join=' + SID, 'join link shows');
  $(A, '#shareEmail').value = 'b@example.com'; $(A, '#shareForm').dispatchEvent(new A.Event('submit', { cancelable: true })); await sleep(200);
  ok(g.perms.length === 1 && g.perms[0].role === 'writer' && /join=/.test(g.perms[0].msg), 'sheet shared with B as Editor, email has the link');
  click(A, $(A, '[data-act=close]'));

  const B0 = page({ g, user: 'b@example.com', errors, url: BASE });
  await sleep(100); click(B0, $(B0, '[data-act=signIn]')); await sleep(200);
  ok(/Make your pantry/.test($(B0, '#boot').textContent), 'without picking, B cannot see A\'s sheet (drive.file)');
  B0.close();
  const B = page({ g, user: 'b@example.com', errors, url: BASE + '?join=' + SID });
  await sleep(100);
  ok(/invited to a shared pantry/.test($(B, '#boot').textContent), 'join link shows the invite text');
  click(B, $(B, '[data-act=signIn]')); await sleep(200);
  ok(/Open the shared pantry/.test($(B, '#boot').textContent), 'B sees the join card');
  click(B, $(B, '[data-act=joinPick]')); await sleep(300);
  ok(g.pickerFileIds === SID && g.pickerAppId === '123456', 'picker opened on the shared sheet with the project number');
  ok($$(B, '#pantryList .pitem').length === 53, 'B sees the 53 items');
  ok(B.location.search === '', 'join part removed from the address');

  console.log('5. Both press + on the same item at once');
  const y = g.rows(SID, 'Pantry').find(r => r.Name === 'Greek yogurt');
  click(A, $(A, `[data-act=inc][data-id="${y.Id}"]`));
  click(B, $(B, `[data-act=inc][data-id="${y.Id}"]`));
  await sleep(700);
  ok(Number(g.rows(SID, 'Pantry').find(r => r.Id === y.Id).Qty) === 36, 'both changes count (32 + 2 + 2 oz)');
  await wake(A); await wake(B);
  ok(/36 oz/.test(itemText(A, y.Id)) && /36 oz/.test(itemText(B, y.Id)), 'both phones show 36 oz');

  console.log('6. A change by hand in the sheet');
  const pt = g.tab(SID, 'Pantry');
  const ri = pt.grid.findIndex(r => r[1] === 'Bananas');
  pt.grid[ri][6] = 46392; g.touch(SID); // a date typed in the sheet comes back as a day number
  await wake(B);
  ok(/Bananas/.test($$(B, '#pantryList .pitem').map(e => e.textContent).join('|')), 'B reloads after the hand edit');
  const bananaId = pt.grid[ri][0];
  click(B, $(B, `[data-act=edit][data-id="${bananaId}"]`)); await sleep(20);
  ok(/2027-01-05/.test($(B, '#sheetIn').innerHTML), 'typed date shows as 2027-01-05');
  click(B, $(B, '[data-act=close]'));

  console.log('7. Use up an item, cook, plan, prep');
  click(B, $(B, `[data-act=edit][data-id="${okra.Id}"]`)); click(B, $(B, '#sheetIn [data-act=consume]')); await sleep(500);
  ok(!g.rows(SID, 'Pantry').some(r => r.Id === okra.Id), 'okra row deleted');
  click(B, $(B, '[data-tab=meals]'));
  ok($$(B, '#recipeList .rc').length >= 10, 'recipes show on Meals');
  const firstRecipe = $(B, '#recipeList [data-act=cooked]').dataset.id;
  click(B, $(B, '#recipeList [data-act=cooked]')); await sleep(600);
  ok(g.rows(SID, 'MealLog').some(r => r.RecipeId === firstRecipe && r.LoggedBy === 'b@example.com'), 'meal log row written by B');
  click(A, $(A, '[data-tab=plan]'));
  ok($$(A, '#week .day').length === 7, '7 days show');
  click(A, $$(A, '[data-act=planPick]')[5]);
  click(A, $$(A, '#sheetIn [data-act=assign]').find(x => x.dataset.id === 'tikka')); await sleep(600);
  ok(g.rows(SID, 'Plan').some(r => r.RecipeId === 'tikka' && r.Meal === 'Dinner'), 'plan row for tikka dinner');
  const prep = g.rows(SID, 'Prep').find(r => /Marinate the chicken/.test(r.Task));
  ok(prep && prep.Done === 'no', 'prep task row added');
  click(A, $(A, `[data-act=prepChk][data-id="${prep.Id}"]`)); await sleep(600);
  ok(g.rows(SID, 'Prep').find(r => r.Id === prep.Id).Done === 'yes', 'prep task marked done');

  console.log('8. Sign-in ends: changes wait, then save after Reconnect');
  for (const t in g.tokens) if (g.tokens[t].user === 'a@example.com') g.badTokens.add(t);
  click(A, $(A, '[data-tab=pantry]'));
  const sp = g.rows(SID, 'Pantry').find(r => r.Name === 'Baby spinach'); const sq = Number(sp.Qty);
  click(A, $(A, `[data-act=inc][data-id="${sp.Id}"]`)); await sleep(500);
  ok(/Reconnect/.test($(A, '#modeBar').textContent) && /1 change waits/.test($(A, '#modeBar').textContent), 'Reconnect bar shows, 1 change waits');
  ok(Number(g.rows(SID, 'Pantry').find(r => r.Id === sp.Id).Qty) === sq, 'not saved yet');
  click(A, $(A, '[data-act=reconnect]')); await sleep(700);
  ok(Number(g.rows(SID, 'Pantry').find(r => r.Id === sp.Id).Qty) === sq + 2, 'saved after Reconnect');
  ok(/hide/.test($(A, '#modeBar').className), 'bar gone');

  console.log('9. Calendar sync asks for its own permission');
  click(A, $(A, '[data-tab=plan]'));
  ok(!$(A, '#calSyncBtn').disabled, 'sync button on when signed in');
  click(A, $(A, '[data-act=calSync]')); await sleep(800);
  ok(/calendar\.app\.created/.test(g.lastScope), 'second sign-in adds calendar.app.created');
  const cid = Object.keys(g.cals)[0]; const cal = g.cals[cid];
  ok(cal && cal.summary === 'Meal Plan & Prep' && cal.owner === 'a@example.com', 'app made the meal calendar');
  const evs = Object.values(cal.events);
  ok(evs.length === 1 && /^Dinner: Chicken tikka masala/.test(evs[0].summary) && /T18:30:00$/.test(evs[0].start.dateTime), 'one dinner event at 18:30 (prep is done)');
  ok(g.rows(SID, 'Settings').some(r => r.Key === 'calendar_id:a@example.com' && r.Value === cid), 'calendar id saved for A only');
  click(A, $(A, '[data-act=calSync]')); await sleep(400);
  ok(Object.keys(cal.events).length === 1, 'second sync changes nothing');
  click(A, $$(A, '[data-act=planDel]')[0]); await sleep(600);
  click(A, $(A, '[data-act=calSync]')); await sleep(400);
  ok(Object.keys(cal.events).length === 0, 'removed meal: event deleted');

  console.log('10. Receipt photo text (Drive OCR)');
  g.ocrText = 'COSTCO WHOLESALE\nE 1234567 KS ORG SPINACH 4.99\nSUBTOTAL 4.99';
  const txt = await A.__pantry.G.ocr(Buffer.from('fakejpeg').toString('base64'), 'image/jpeg');
  ok(/SPINACH/.test(txt) && g.ocrMade === 1 && g.ocrDeleted >= 1 && !Object.values(g.files).some(f => f.ocr), 'OCR text read, temporary file deleted');

  console.log('11. Party, profiles, log prune, sample reset');
  click(A, $(A, '[data-tab=party]'));
  const gn = $(A, '#guestN'); gn.value = '20'; gn.dispatchEvent(new A.Event('input', { bubbles: true })); await sleep(800);
  ok(g.rows(SID, 'Settings').find(r => r.Key === 'party_guests').Value === '20', 'party guests saved');
  click(A, $(A, '[data-act=settings]'));
  $(A, '#prA').value = 'peanuts'; $(A, '#prForm').dispatchEvent(new A.Event('submit', { cancelable: true })); await sleep(600);
  ok(g.rows(SID, 'Profiles').find(r => r.Key === 'A').Allergies === 'peanuts', 'profile allergies saved');
  click(A, $(A, '[data-act=setTab][data-v=arch]'));
  ok(/does not read Gmail/.test($(A, '#setBody').textContent), 'connections text says no Gmail');
  click(A, $(A, '[data-act=setTab][data-v=data]'));
  g.tab(SID, 'MealLog').grid.push(['old1', '2025-01-01', 'A', 'dal', 'Dal', 400, 10, 60, 8, 'x']); g.touch(SID);
  click(A, $(A, '[data-act=clearOldLog]')); await sleep(600);
  ok(!g.rows(SID, 'MealLog').some(r => r.Id === 'old1'), 'old log row removed');
  click(A, $(A, '[data-act=resetAsk]')); click(A, $(A, '[data-act=resetSample]')); await sleep(600);
  ok(g.rows(SID, 'Pantry').length === 52, 'pantry replaced with 52 sample items');

  console.log('12. A missing tab, and a stranger');
  const ss = g.sheets[SID]; const prepTab = ss.tabs.find(t => t.title === 'Prep'); ss.tabs = ss.tabs.filter(t => t !== prepTab); g.touch(SID);
  const A2 = page({ g, user: 'a@example.com', errors }); await sleep(100);
  A2.sessionStorage.clear();
  click(A2, $(A2, '[data-act=signIn]')); await sleep(400);
  ok(/Repair the sheet/.test($(A2, '#boot').textContent), 'missing tab: app offers a repair');
  click(A2, $(A2, '[data-act=doSetup]')); await sleep(500);
  ok(g.tab(SID, 'Prep') && $$(A2, '#pantryList .pitem').length === 52, 'repair added the Prep tab, pantry opens');
  ok(g.rows(SID, 'Profiles')[0].Name === 'Alex', 'repair kept the names');
  const C = page({ g, user: 'c@example.com', errors, url: BASE + '?join=' + SID }); await sleep(100);
  click(C, $(C, '[data-act=signIn]')); await sleep(200);
  click(C, $(C, '[data-act=joinPick]')); await sleep(300);
  ok(/Open the shared pantry/.test($(C, '#boot').textContent) && g.rows(SID, 'Pantry').length === 52, 'a person without sharing cannot open the sheet');

  console.log('13. Sign out');
  click(A2, $(A2, '[data-act=settings]')); click(A2, $(A2, '[data-act=setTab][data-v=data]')); click(A2, $(A2, '[data-act=signOut]')); await sleep(50);
  ok(/Welcome/.test($(A2, '#boot').textContent) && !A2.sessionStorage.getItem('pp-tok'), 'signed out, pass removed');

  console.log('\nJS errors:', errors.length ? errors : 'none');
  assert.strictEqual(errors.length, 0);
  console.log(`\nAll ${pass} checks passed.`);
  process.exit(0);
})().catch(e => { console.error('FAILED:', e && e.stack || e); process.exit(1); });
