// Fake Google services for the local tests: Sheets API, Drive API, Calendar API, sign-in (GIS) and Picker.
// It copies the parts of the real behaviour that the app uses. It is not the real Google.
// drive.file rule: a user can open a file only if this app made it for them or they picked it.
function makeGoogle() {
  const g = { files: {}, sheets: {}, cals: {}, access: {}, perms: [], clock: 1000, calls: [], badTokens: new Set(), tokenN: 0, tokens: {} };
  const tick = () => new Date(Date.UTC(2026, 11, 24, 12, 0, 0) + (++g.clock) * 1000).toISOString();
  const grant = (user, id) => { (g.access[user] = g.access[user] || new Set()).add(id); };
  const can = (user, id) => g.access[user] && g.access[user].has(id) && g.files[id] && (g.files[id].owner === user || g.files[id].editors.includes(user));
  g.grant = grant;
  // Values as the API returns them: trailing empty cells and rows are left out.
  const trimmed = grid => { const rows = grid.map(r => { const x = r.slice(); while (x.length && (x[x.length - 1] === '' || x[x.length - 1] === undefined)) x.pop(); return x; });
    while (rows.length && !rows[rows.length - 1].length) rows.pop(); return rows; };
  const cellVal = c => { const u = c.userEnteredValue || {}; return 'numberValue' in u ? u.numberValue : 'boolValue' in u ? u.boolValue : 'stringValue' in u ? u.stringValue : ''; };
  g.touch = id => { g.files[id].modifiedTime = tick(); };
  g.newSheet = (user, name) => { const id = 'sheet' + Math.random().toString(36).slice(2, 12) + 'abcdefghijkl';
    g.files[id] = { id, name, owner: user, editors: [], modifiedTime: tick(), mime: 'application/vnd.google-apps.spreadsheet' };
    g.sheets[id] = { title: name, tabs: [{ sheetId: 0, title: 'Sheet1', grid: [] }] }; grant(user, id); return id; };
  g.tab = (id, title) => g.sheets[id].tabs.find(t => t.title === title);
  g.rows = (id, title) => { const t = g.tab(id, title); const head = t.grid[0]; return trimmed(t.grid).slice(1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] === undefined ? '' : r[i]]))); };

  function res(status, body) {
    const text = body === undefined ? '' : typeof body === 'string' ? body : JSON.stringify(body);
    return { ok: status < 300, status, json: async () => JSON.parse(text), text: async () => text };
  }
  const err = (s, m) => res(s, { error: { code: s, message: m } });

  g.fetchFor = (win) => async (url, opt = {}) => {
    const method = (opt.method || 'GET').toUpperCase();
    const auth = (opt.headers || {}).Authorization || '';
    const tok = auth.replace('Bearer ', '');
    g.calls.push(method + ' ' + url.replace(/\?.*/, ''));
    const t = g.tokens[tok];
    if (!t || g.badTokens.has(tok)) return err(401, 'Invalid Credentials');
    const user = t.user;
    const u = new URL(url);
    const body = typeof opt.body === 'string' ? JSON.parse(opt.body) : opt.body;
    let m;
    // ---- Drive ----
    if (u.pathname === '/drive/v3/about') return res(200, { user: { emailAddress: user, displayName: user.split('@')[0] + ' Test' } });
    if (u.pathname === '/drive/v3/files' && method === 'GET') {
      const list = Object.values(g.files).filter(f => can(user, f.id) && !f.trashed && f.mime === 'application/vnd.google-apps.spreadsheet')
        .map(f => ({ id: f.id, name: f.name, modifiedTime: f.modifiedTime, owners: [{ displayName: f.owner, emailAddress: f.owner }] }));
      return res(200, { files: list });
    }
    if (u.pathname === '/drive/v3/files' && method === 'POST') { const id = g.newSheet(user, body.name); g.files[id].appProperties = body.appProperties; return res(200, { id }); }
    if (u.pathname === '/upload/drive/v3/files') { const id = 'doc' + (++g.clock); g.files[id] = { id, owner: user, editors: [], mime: 'doc', ocr: true }; grant(user, id); g.ocrMade = (g.ocrMade || 0) + 1; return res(200, { id }); }
    if ((m = u.pathname.match(/^\/drive\/v3\/files\/([\w-]+)\/export$/))) { if (!can(user, m[1])) return err(404, 'File not found'); return res(200, g.ocrText || ''); }
    if ((m = u.pathname.match(/^\/drive\/v3\/files\/([\w-]+)\/permissions$/))) { if (!can(user, m[1])) return err(404, 'File not found');
      g.perms.push({ id: m[1], email: body.emailAddress, role: body.role, msg: u.searchParams.get('emailMessage') }); g.files[m[1]].editors.push(body.emailAddress); return res(200, { id: 'p1' }); }
    if ((m = u.pathname.match(/^\/drive\/v3\/files\/([\w-]+)$/))) {
      if (!can(user, m[1])) return err(404, 'File not found: ' + m[1]);
      if (method === 'DELETE') { delete g.files[m[1]]; g.ocrDeleted = (g.ocrDeleted || 0) + 1; return res(204); }
      const f = g.files[m[1]]; return res(200, { modifiedTime: f.modifiedTime, name: f.name, webViewLink: 'https://docs.google.com/spreadsheets/d/' + f.id + '/edit', owners: [{ displayName: f.owner, emailAddress: f.owner }] });
    }
    // ---- Sheets ----
    if ((m = u.pathname.match(/^\/v4\/spreadsheets\/([\w-]+)(.*)$/))) {
      const id = m[1], rest = m[2]; if (!can(user, id)) return err(403, 'The caller does not have permission');
      const ss = g.sheets[id];
      if (rest === '' && method === 'GET') return res(200, { properties: { title: ss.title }, sheets: ss.tabs.map(t => ({ properties: { sheetId: t.sheetId, title: t.title } })) });
      if (rest === '/values:batchGet') {
        if (u.searchParams.get('valueRenderOption') !== 'UNFORMATTED_VALUE') return err(400, 'test expects UNFORMATTED_VALUE');
        const ranges = u.searchParams.getAll('ranges').map(r => r.replace(/^'|'$/g, ''));
        for (const r of ranges) if (!g.tab(id, r)) return err(400, 'Unable to parse range: ' + r);
        return res(200, { valueRanges: ranges.map(r => ({ range: r, values: trimmed(g.tab(id, r).grid) })) });
      }
      if (rest === ':batchUpdate') {
        // all or nothing: work on a copy
        const copy = JSON.parse(JSON.stringify(ss));
        const byId = sid => copy.tabs.find(t => t.sheetId === sid);
        for (const rq of body.requests) {
          const k = Object.keys(rq)[0], a = rq[k];
          if (k === 'addSheet') { if (copy.tabs.some(t => t.title === a.properties.title)) return err(400, 'A sheet with the name already exists'); copy.tabs.push({ sheetId: a.properties.sheetId, title: a.properties.title, grid: [] }); }
          else if (k === 'deleteSheet') copy.tabs = copy.tabs.filter(t => t.sheetId !== a.sheetId);
          else if (k === 'updateCells') { const t = byId(a.start.sheetId); if (!t) return err(400, 'No grid with id'); a.rows.forEach((r, j) => { const ri = a.start.rowIndex + j; t.grid[ri] = t.grid[ri] || []; r.values.forEach((c, ci) => { t.grid[ri][a.start.columnIndex + ci] = cellVal(c); }); }); }
          else if (k === 'appendCells') { const t = byId(a.sheetId); const last = trimmed(t.grid).length; t.grid.length = last; a.rows.forEach(r => t.grid.push(r.values.map(cellVal))); }
          else if (k === 'deleteDimension') { const t = byId(a.range.sheetId); t.grid.splice(a.range.startIndex, a.range.endIndex - a.range.startIndex); }
          else if (k === 'repeatCell' || k === 'updateDimensionProperties') { /* format only */ }
          else return err(400, 'unknown request ' + k);
        }
        g.sheets[id] = copy; g.touch(id); g.lastBatch = body.requests; return res(200, { replies: [] });
      }
    }
    // ---- Calendar ----
    if (u.pathname.startsWith('/calendar/v3/')) {
      if (!t.scope.includes('calendar.app.created')) return err(403, 'Insufficient Permission');
      if (u.pathname === '/calendar/v3/calendars' && method === 'POST') { const cid = 'cal' + (++g.clock) + '@group.calendar.google.com'; g.cals[cid] = { owner: user, summary: body.summary, tz: body.timeZone, events: {} }; return res(200, { id: cid, summary: body.summary }); }
      if ((m = u.pathname.match(/^\/calendar\/v3\/calendars\/([^/]+)\/events(?:\/([^/]+))?$/))) {
        const cal = g.cals[decodeURIComponent(m[1])]; if (!cal || cal.owner !== user) return err(404, 'Not Found');
        if (!m[2] && method === 'GET') { const want = u.searchParams.get('privateExtendedProperty'); return res(200, { items: Object.values(cal.events).filter(e => !want || (e.extendedProperties.private.pantryApp === '1')) }); }
        if (!m[2] && method === 'POST') { const eid = 'e' + (++g.clock); cal.events[eid] = Object.assign({ id: eid }, body); return res(200, cal.events[eid]); }
        if (m[2] && method === 'PATCH') { Object.assign(cal.events[m[2]], body); return res(200, cal.events[m[2]]); }
        if (m[2] && method === 'DELETE') { delete cal.events[m[2]]; return res(204); }
      }
    }
    return err(404, 'fake: no route ' + method + ' ' + url);
  };

  // Google Identity Services (sign-in) and the Picker, for one user in one window.
  g.install = (win, user, opts = {}) => {
    win.fetch = g.fetchFor(win);
    win.google = {
      accounts: { oauth2: {
        initTokenClient(cfg) { return { requestAccessToken() {
          if (opts.decline) { setTimeout(() => cfg.error_callback({ type: 'popup_closed' }), 0); return; }
          const tok = 'tok' + (++g.tokenN); g.tokens[tok] = { user, scope: cfg.scope };
          g.lastScope = cfg.scope;
          setTimeout(() => cfg.callback({ access_token: tok, expires_in: 3599, scope: cfg.scope }), 0);
        } }; },
        hasGrantedAllScopes(r, ...s) { return s.every(x => r.scope.includes(x)); },
        revoke(t, cb) { g.badTokens.add(t); cb && cb(); }
      } },
      picker: {
        ViewId: { SPREADSHEETS: 'sp' }, DocsViewMode: { LIST: 'list' }, Response: { ACTION: 'action', DOCUMENTS: 'docs' }, Action: { PICKED: 'picked', CANCEL: 'cancel' },
        Document: { ID: 'id', NAME: 'name' },
        DocsView: class { constructor() { this.ids = ''; } setMode() { return this; } setIncludeFolders() { return this; } setFileIds(x) { this.ids = x; g.pickerFileIds = x; return this; } },
        PickerBuilder: class { constructor() { this.v = null; } addView(v) { this.v = v; return this; } setOAuthToken(t) { this.t = t; return this; } setDeveloperKey(k) { this.k = k; return this; }
          setAppId(a) { this.a = a; g.pickerAppId = a; return this; } setTitle() { return this; } setCallback(cb) { this.cb = cb; return this; }
          build() { const self = this; return { setVisible() { const id = opts.pick || self.v.ids; setTimeout(() => {
            if (!id) { self.cb({ action: 'cancel' }); return; }
            if (g.files[id] && (g.files[id].owner === user || g.files[id].editors.includes(user))) { grant(user, id); self.cb({ action: 'picked', docs: [{ id, name: g.files[id].name }] }); }
            else self.cb({ action: 'cancel' }); }, 0); } }; } }
      }
    };
    win.gapi = { load: (name, o) => setTimeout(o.callback, 0) };
  };
  return g;
}
module.exports = { makeGoogle };
