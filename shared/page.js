// The page parts (header, tabs, sections) of all versions. Change them here one time.
document.body.insertAdjacentHTML('afterbegin',`
<header>
 <div class="hrow hrow1">
  <div class="brand">
   <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect x="5" y="9" width="24" height="21" rx="4" fill="#fff0d3"/><rect x="8" y="4" width="18" height="7" rx="2" fill="#fac290"/><circle cx="13" cy="19" r="3" fill="#95c2e2"/><circle cx="21" cy="22" r="3" fill="#226484"/></svg>
   <h1>Pantry &amp; Plate</h1>
  </div>
  <span class="sync" id="syncBadge">Loading…</span>
  <button class="iconbtn" id="setBtn" aria-label="Profiles, data and connections" data-act="settings"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
 </div>
</header>
<div id="modeBar" class="modebar hide" role="status"></div>

<nav class="tabs" aria-label="Sections">
 <button data-tab="pantry"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 12h16M9 7h1M9 16h1"/></svg>Pantry</button>
 <button data-tab="import"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>Receipts</button>
 <button data-tab="meals"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/></svg>Meals</button>
 <button data-tab="party"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2 20c1-4 4-5 6-5s5 1 6 5M12 20c1-4 2-5 4-5s5 1 6 5"/></svg>Party</button>
 <button data-tab="plan"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Plan</button>
</nav>

<main>
 <div class="ctx hide" id="ctxBar">
  <div class="prof" id="profBar" role="group" aria-label="Whose view"></div>
  <div class="seg" role="group" aria-label="Ranking">
   <button data-act="mode" data-v="taste" id="mTaste">Prioritize taste</button>
   <button data-act="mode" data-v="macros" id="mMacros">Optimize macros</button>
  </div>
 </div>
 <div class="card boot" id="boot"><h2>Loading…</h2></div>
 <!-- PANTRY -->
 <section class="tab" id="t-pantry">
  <form class="qa card" id="qaForm" autocomplete="off">
   <input type="text" id="qaName" placeholder="Add an item, e.g. spinach" aria-label="Item name" list="qaList">
   <input type="number" id="qaQty" min="0" step="any" aria-label="Quantity" placeholder="Qty">
   <select id="qaUnit" aria-label="Unit"></select>
   <select id="qaCat" aria-label="Category" class="full"></select>
   <button class="btn hot full" type="submit">Add</button>
   <div class="hint" id="qaHint"></div>
  </form>
  <datalist id="qaList"></datalist>
  <div class="secthead"><h2 id="pantryTitle">Pantry</h2>
   <input type="search" id="pSearch" placeholder="Search pantry" aria-label="Search pantry" style="max-width:260px">
  </div>
  <div class="ptools">
   <div class="vseg" role="group" aria-label="Pantry view">
    <button data-act="pview" data-v="list">List</button><button data-act="pview" data-v="grid">Grid</button><button data-act="pview" data-v="pics">Pictures</button>
   </div>
   <label class="qtog"><input type="checkbox" id="showQty"> Show amounts</label>
  </div>
  <div class="chips catrow" id="catChips"></div>
  <div id="pantryList"></div>
 </section>

 <!-- IMPORT -->
 <section class="tab" id="t-import">
  <h2>Bring groceries in</h2>
  <p class="muted" style="margin:6px 0 14px">Every import ends in a review list, so nothing lands in the pantry until you tick it.</p>
  <div class="grid g2">
   <div class="card">
    <div class="row between"><h3>Order emails</h3><span class="prev">Paste or upload</span></div>
    <p class="small muted">The app does not read your Gmail. Google requires a paid yearly security review before an app can read other people's Gmail. Two easy routes:</p>
    <ol class="small" style="padding-left:18px">
     <li>Open the order email (Whole Foods, Instacart, Amazon Fresh, Costco.com). Select the item lines, copy them, and paste them in "Paste receipt text".</li>
     <li>On a computer, save the email as a file (Gmail: More > Download message), then upload it here.</li>
    </ol>
    <label class="btn alt" for="fileIn">Upload a receipt file</label><input id="fileIn" type="file" accept=".txt,.eml,.html,.htm,text/plain,text/html,message/rfc822" multiple class="hide">
    <p class="small muted">The file is read on this phone. It does not go to Google.</p>
   </div>
   <div class="card">
    <div class="row between"><h3>Receipt photo</h3><span class="live" id="phBadge">Google reads it (signed in)</span></div>
    <p class="small muted" id="phText">Take a photo of a paper receipt, or pick a screenshot of a Costco app receipt. Google reads the text, the app finds the items, and you check them.</p>
    <div class="row">
     <label class="btn alt" for="camIn">Take photo</label><input id="camIn" type="file" accept="image/*" capture="environment" class="hide">
     <label class="btn alt" for="picIn">Choose photos</label><input id="picIn" type="file" accept="image/*" multiple class="hide">
    </div>
    <p class="small" id="phOut" role="status"></p>
    <div id="aiReceipt"></div>
   </div>
   <div class="card">
    <h3>Paste receipt text</h3>
    <textarea id="pasteBox" placeholder="Paste a receipt or order email here, for example:
E 1234567 KS ORG SPINACH 4.99
E 987654 AVOCADOS 6CT 6.49
2 @ 3.99 GREEK YOGURT"></textarea>
    <label class="row small" style="margin:8px 0"><input type="checkbox" id="pasteCostco" style="width:22px;height:22px"> This is a Costco receipt</label>
    <div class="row">
     <button class="btn" data-act="parseLocal">Read the items</button>
    </div>
    <p class="small muted">This runs on your phone. After a photo or a file, its text also shows here, so you can fix a line and read it again.</p>
   </div>
   <div class="card">
    <div class="row between"><h3>Costco warehouse receipts</h3><span class="prev">No Costco connection</span></div>
    <p class="small">Costco has no public receipt API and doesn't email warehouse receipts, so there is no honest one-tap sync. Two low-effort routes:</p>
    <ol class="small" style="padding-left:18px">
     <li><b>Phone:</b> Costco app → Account → Orders &amp; Purchases → Warehouse → open the receipt → screenshot → "Choose photos" above.</li>
     <li><b>Computer:</b> on costco.com open the same receipt, then use the copy helper below and paste into "Paste receipt text".</li>
    </ol>
    <details><summary>Copy helper for a computer browser</summary>
     <p class="small">Save this as a bookmark. On the receipt page, click it: it copies the selected text, or the whole page if nothing is selected. It only copies; it sends nothing anywhere. I haven't been able to test it on Costco's own page.</p>
     <pre class="small" id="bmCode">javascript:(()=>{const t=String(getSelection())||document.body.innerText;navigator.clipboard.writeText(t).then(()=>alert('Receipt text copied. Paste it into Pantry & Plate.'))})()</pre>
     <button class="btn alt sm" data-act="copyBm">Copy helper</button>
    </details>
    <p class="small muted">Costco.com online orders arrive by email. Paste or upload that email.</p>
   </div>
   <div class="card mock">
    <div class="row between"><h3>Google Photos receipt album</h3><span class="prev">Preview, not connected</span></div>
    <p class="small">Google closed general photo-library access to outside apps in 2025. Until that changes, use "Take photo" or "Choose photos" above; on Android the picker can open your Google Photos receipts album directly.</p>
    <button class="btn alt sm" disabled>Sync album (not available)</button>
   </div>
  </div>
  <div id="review" class="card" style="margin-top:16px;display:none"></div>
 </section>

 <!-- MEALS -->
 <section class="tab" id="t-meals">
  <div class="card" id="todayCard"></div>
  <div id="aiMeals"></div>
  <div class="secthead"><h2 id="mealsTitle">Suggested for you</h2>
   <input type="search" id="rSearch" placeholder="Search recipes" aria-label="Search recipes" style="max-width:240px">
  </div>
  <div class="chips" id="mealChips"></div>
  <p class="note" id="hiddenNote"></p>
  <div class="grid g2" id="recipeList"></div>
 </section>

 <!-- PARTY -->
 <section class="tab" id="t-party">
  <h2>Party mode</h2>
  <div class="card" style="margin-top:12px">
   <div class="row between"><label for="guestN"><b>Guests</b></label><b id="guestOut" style="font:700 28px Rubik,sans-serif">12</b></div>
   <input type="range" id="guestN" min="2" max="40" value="12" aria-label="Number of guests">
   <p class="small" style="margin:8px 0 4px"><b>Guest dietary needs</b> (every dish must fit all ticked)</p>
   <div class="chips" id="partyDiets"></div>
   <p class="note" style="margin-top:8px">The taste or macros switch at the top re-ranks these dishes too. Quantities scale so each dish serves every guest.</p>
  </div>
  <div class="secthead"><h2>Make now from your pantry</h2><span class="note" id="nowCount"></span></div>
  <div class="grid g2" id="partyNow"></div>
  <div class="secthead"><h2>Needs a shop</h2><span class="note">Tick dishes to put them on the menu</span></div>
  <div class="grid g2" id="partyShopDishes"></div>
  <div class="secthead"><h2>Party shopping list</h2><button class="btn alt sm" data-act="copyShop">Copy list</button></div>
  <div class="card"><ul class="shop" id="shopList"></ul></div>
 </section>

 <!-- PLAN -->
 <section class="tab" id="t-plan">
  <div class="row between"><h2>This week's meals &amp; prep</h2>
   <div class="row">
    <button class="btn" data-act="calSync" id="calSyncBtn">Sync to Google Calendar</button>
    <button class="btn alt" data-act="ics">Export .ics</button>
   </div>
  </div>
  <p class="small muted" id="calStatus" style="margin:8px 0 14px"></p>
  <div class="week" id="week"></div>
 </section>
</main>

<div id="sheet" class="sheet hide" role="dialog" aria-modal="true"><div class="in" id="sheetIn"></div></div>
<div id="toast" class="toast hide" role="status"></div>
`);
