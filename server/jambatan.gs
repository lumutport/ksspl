/**
 * KSSPL bridge between this script and the new server (Cloud Run).
 * Switch: script property JBT_SUIS = '' (this script works as before) | 'BEKU' (paused while moving) | 'SERVER' (everything goes to the new server).
 * From the server: email, PDF and venue search. To the server: daily jobs. From the server to here: a copy of the data into the Sheet and of new files into Drive.
 * Every message is signed with JBT_KUNCI, which only the two sides hold.
 */
const JBT_SERVER = '__SERVER__';
const JBT_BEKU = 'KSSPL is moving to a faster server. Please try again in a few minutes.';

function jbtProp_() { return PropertiesService.getScriptProperties(); }
function jbtSuis_() { return jbtProp_().getProperty('JBT_SUIS') || ''; }
function jbtTanda_(t) { return Utilities.computeHmacSha256Signature(t, jbtProp_().getProperty('JBT_KUNCI'), Utilities.Charset.UTF_8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function jbtJson_(o) { return ContentService.createTextOutput(typeof o === 'string' ? o : JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Called first by api(): null = carry on here. */
function jbtApi_(a, t, p) { const s = jbtSuis_(); if (!s) return null; return s === 'BEKU' ? JSON.stringify({ ok: false, error: JBT_BEKU }) : jbtTerus_(JSON.stringify({ app: 1, a: a, t: t, p: p || {} })); }
/** Called first by doPost(): null = carry on here. */
function jbtPost_(b, mentah) {
  if (b && b.jbt === 1) return jbtJson_(jbtTerima_(b));
  const s = jbtSuis_(); if (!s) return null;
  if (s === 'BEKU') return jbtJson_(b && Array.isArray(b.batch) ? { ok: true, batch: b.batch.map(() => ({ ok: false, error: JBT_BEKU })) } : { ok: false, error: JBT_BEKU, sebab: 'BEKU' });
  return jbtJson_(jbtTerus_(mentah));
}
function jbtTerus_(teks) {
  try { const r = UrlFetchApp.fetch(JBT_SERVER, { method: 'post', contentType: 'text/plain', payload: teks, muteHttpExceptions: true }); if (r.getResponseCode() === 200) return r.getContentText(); throw new Error('HTTP ' + r.getResponseCode()); }
  catch (e) { console.warn('Server: ' + e.message); return JSON.stringify({ ok: false, error: 'Connection error. Please try again.' }); }
}

/* ---------- to the server ---------- */
function jbtKerja_(k, data) {
  const d = JSON.stringify(data || {}), t = Date.now(), n = Utilities.getUuid();
  const r = UrlFetchApp.fetch(JBT_SERVER, { method: 'post', contentType: 'text/plain', payload: JSON.stringify({ jbt: 1, t: t, n: n, k: k, d: d, h: jbtTanda_([t, n, k, d].join('|')) }), muteHttpExceptions: true });
  let j; try { j = JSON.parse(r.getContentText()); } catch (e) { throw new Error('Server ' + r.getResponseCode()); }
  if (!j.ok) throw new Error('Server: ' + j.error); return j.data;
}

/* ---------- from the server ---------- */
function jbtTerima_(b) {
  try {
    const C = CacheService.getScriptCache(), k = 'jn_' + String(b.n).slice(0, 60);
    if (!jbtProp_().getProperty('JBT_KUNCI') || !(Math.abs(Date.now() - Number(b.t)) < 300000) || C.get(k) || jbtTanda_([b.t, b.n, b.k, b.d].join('|')) !== b.h) throw new Error('Not allowed');
    C.put(k, '1', 600);
    const d = JSON.parse(b.d);
    if (b.k === 'emel') return { ok: true, data: jbtEmel_(d) };
    if (b.k === 'pdf') return { ok: true, data: Utilities.base64Encode(HtmlService.createHtmlOutput(d.html).getAs('application/pdf').getBytes()) };
    if (b.k === 'geo') { const g = Maps.newGeocoder(); if (d.r) g.setRegion(d.r); if (d.l) g.setLanguage(d.l); const r = d.q === undefined ? g.reverseGeocode(d.lat, d.lng) : g.geocode(d.q); return { ok: true, data: { status: r.status, results: (r.results || []).slice(0, 4) } }; }
    throw new Error('Unknown job');
  } catch (e) { return { ok: false, error: e.message }; }
}
function jbtEmel_(a) {
  const L = LockService.getScriptLock(); L.waitLock(25000);
  try {
    const C = CacheService.getScriptCache(), o = {};
    a.forEach(e => {
      if (C.get('je_' + e.id)) { o[e.id] = true; return; }
      try {
        if (MailApp.getRemainingDailyQuota() < 1) throw new Error('Daily email limit reached');
        const opt = { to: e.to, subject: e.subject, htmlBody: e.htmlBody, name: e.name || 'Portal KSSPL' }; if (e.replyTo) opt.replyTo = e.replyTo;
        if (e.lampiran && e.lampiran.length) opt.attachments = e.lampiran.map(x => Utilities.newBlob(Utilities.base64Decode(x.b64), x.mime, x.nama));
        MailApp.sendEmail(opt); C.put('je_' + e.id, '1', 21600); o[e.id] = true;
      } catch (x) { o[e.id] = x.message; }
    });
    return o;
  } finally { L.releaseLock(); }
}

/* ---------- copy of the server data into the Sheet and Drive ---------- */
function jbtSel_(v) {
  if (v && typeof v === 'object') return new Date(v.d);
  if (typeof v === 'string' && v !== '' && (/^[=+\-@']/.test(v) || /^[\d.]/.test(v) || /^(true|false)$/i.test(v))) return "'" + v;   // stays text, exactly as on the server
  return v === null || v === undefined ? '' : v;
}
function jbtSama_(a, b) { const x = v => v instanceof Date ? v.getTime() : v && typeof v === 'object' ? v.d : v === null || v === undefined ? '' : v; return x(a) === x(b); }
function jbtSalin_() {
  const P = jbtProp_(), L = LockService.getScriptLock(); if (!L.tryLock(5000)) return 'sibuk';
  const mula = Date.now(); let fail = 0, tab = [];
  try {
    for (let i = 0; i < 60 && Date.now() - mula < 240000; i++) {
      const ack = JSON.parse(P.getProperty('JBT_ACK') || '{}'), bAck = JSON.parse(P.getProperty('JBT_BUANG') || '[]');
      const r = jbtKerja_('salin', { versi: P.getProperty('JBT_VERSI') || '', drive: ack, buang: bAck });
      const a2 = {}; P.setProperty('JBT_ACK', '{}'); P.setProperty('JBT_BUANG', '[]');
      r.fail.forEach(f => { a2[f.id] = folder_(f.laluan.join('/')).createFile(Utilities.newBlob(Utilities.base64Decode(f.b64), f.mime, f.nama)).getId(); P.setProperty('JBT_ACK', JSON.stringify(a2)); fail++; });
      const b2 = []; (r.buang || []).forEach(f => { try { const x = DriveApp.getFileById(f.drive); if (jbtDalam_(x)) x.setTrashed(true); } catch (e) { } b2.push(f.id); P.setProperty('JBT_BUANG', JSON.stringify(b2)); });
      if (r.tab) { tab = jbtTulis_(r.tab); P.setProperty('JBT_VERSI', String(r.versi)); }
      if (!r.fail.length && !b2.length) break;
    }
    P.setProperty('JBT_SALIN', String(Date.now()));
    return 'fail ' + fail + ' tab ' + tab.join(',');
  } finally { L.releaseLock(); }
}
/** Only files inside the portal folder may be put in the trash. */
function jbtDalam_(f) { const root = jbtProp_().getProperty('ROOT_FOLDER'); let it = f.getParents(); for (let n = 0; n < 6 && it.hasNext(); n++) { const d = it.next(); if (d.getId() === root) return true; it = d.getParents(); } return false; }
function jbtTulis_(T) {
  const ss = ss_(), o = [];
  Object.keys(T).forEach(n => {
    const baru = T[n], s = ss.getSheetByName(n) || ss.insertSheet(n), w = Math.max.apply(null, baru.map(r => r.length)), ada = s.getLastRow() ? s.getDataRange().getValues() : [];
    if (!w) return;
    const penuh = baru.map(r => { const x = r.slice(); while (x.length < w) x.push(''); return x; });
    if (ada.length === penuh.length && ada.every((r, i) => r.every((v, j) => jbtSama_(v, penuh[i][j] === undefined ? '' : penuh[i][j])))) return;
    // rows that did not change at the top are left alone
    let a = 0; while (a < Math.min(ada.length, penuh.length) && penuh[a].every((v, j) => jbtSama_(ada[a][j] === undefined ? '' : ada[a][j], v))) a++;
    if (penuh.length > a) s.getRange(a + 1, 1, penuh.length - a, w).setValues(penuh.slice(a).map(r => r.map(jbtSel_)));
    if (ada.length > penuh.length) s.deleteRows(penuh.length + 1, ada.length - penuh.length);
    o.push(n);
  });
  SpreadsheetApp.flush(); return o;
}

/* ---------- time-driven ---------- */
function jbtDariTrigger_(e) { return !!(e && e.triggerUid) && ScriptApp.getProjectTriggers().some(t => t.getUniqueId() === String(e.triggerUid)); }
/** Every 15 minutes: unsent email, rain alerts, copy to the Sheet. Also keeps the server awake. */
function jbtDetik(e) {
  if (!jbtDariTrigger_(e) && !pemilikSkrip_()) return;
  if (jbtSuis_() !== 'SERVER') return;
  ['emel', 'hujan'].forEach(k => { try { jbtKerja_(k); } catch (x) { console.error(k + ': ' + x.message); } });
  try { console.log(jbtSalin_()); } catch (x) { console.error('Salin: ' + x.message); }
}
/** Called first by harian() and semakHujan(): true = handled here. */
function jbtJadual_(k) {
  const s = jbtSuis_(); if (!s) return false; if (s === 'BEKU') return true;
  if (k === 'harian') { try { jbtSalin_(); backupMingguan_(); } catch (x) { console.error('Backup: ' + x.message); } jbtKerja_('harian'); }
  return true;   // rain alerts run in jbtDetik
}

/* ---------- run by the owner from the editor ---------- */
function jbtSedia() { wajibPemilik_(); const P = jbtProp_(); if (!P.getProperty('JBT_KUNCI')) P.setProperty('JBT_KUNCI', [1, 2, 3, 4].map(() => Utilities.getUuid().replace(/-/g, '')).join('')); if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'jbtDetik')) ScriptApp.newTrigger('jbtDetik').timeBased().everyMinutes(15).create(); console.log('JBT SEDIA suis "' + jbtSuis_() + '" trigger ' + ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction()).join(',')); }
function jbtBeku() { wajibPemilik_(); jbtProp_().setProperty('JBT_SUIS', 'BEKU'); console.log('JBT BEKU'); }
function jbtEkspor_(url) {
  const ss = ss_(), P = jbtProp_().getProperties(), d = { tab: {}, prop: {}, fail: [] };
  ss.getSheets().forEach(s => { if (!s.getLastRow() || !HEADERS[s.getName()]) return; const v = s.getDataRange().getValues(); d.tab[s.getName()] = v.filter((r, i) => i === 0 || r.some(x => x !== '' && x !== null)).map(r => r.map(x => x instanceof Date ? { d: x.getTime() } : x)); });
  Object.keys(P).forEach(k => { if (!/^(ROOT_ASAL|JBT_(?!KUNCI))/.test(k)) d.prop[k] = P[k]; });
  const jalan = (f, l) => { let it = f.getFiles(); while (it.hasNext()) { const x = it.next(); if (x.isTrashed() || /google-apps/.test(x.getMimeType())) continue; d.fail.push({ id: x.getId(), nama: x.getName(), mime: x.getMimeType(), laluan: l, dicipta: x.getDateCreated().getTime(), b64: Utilities.base64Encode(x.getBlob().getBytes()) }); } it = f.getFolders(); while (it.hasNext()) { const x = it.next(); if (x.getName() !== 'Backup') jalan(x, l.concat([x.getName()])); } };
  jalan(DriveApp.getFolderById(P.ROOT_FOLDER), []);
  const t = JSON.stringify(d), r = UrlFetchApp.fetch(url, { method: 'put', contentType: 'application/json', payload: t, muteHttpExceptions: true });
  console.log('JBT EKSPOR ' + r.getResponseCode() + ' ' + Math.round(t.length / 1024) + 'KB ' + Object.keys(d.tab).map(k => k + '=' + (d.tab[k].length - 1)).join(' ') + ' prop ' + Object.keys(d.prop).length + ' fail ' + d.fail.length);
}
function jbtHidup() { wajibPemilik_(); jbtKerja_('suis', { tutup: false }); const r = jbtKerja_('ringkas'); jbtProp_().deleteProperty('JBT_VERSI'); jbtProp_().setProperty('JBT_SUIS', 'SERVER'); console.log('JBT HIDUP ' + JSON.stringify(r)); }
/** Back to this script: brings the latest data here first. */
function jbtUndur() { wajibPemilik_(); if (jbtSuis_() === 'SERVER') { jbtKerja_('suis', { tutup: true }); const s = jbtSalin_(); if (s === 'sibuk') { jbtKerja_('suis', { tutup: false }); throw new Error('Salinan sedang berjalan. Cuba lagi seminit.'); } console.log(s); } jbtProp_().setProperty('JBT_SUIS', ''); console.log('JBT MATI: Apps Script digunakan semula'); }
function jbtUji() {
  wajibPemilik_(); const o = [], cuba = (n, f) => { try { o.push(n + ' ' + f()); } catch (e) { o.push(n + ' GAGAL ' + e.message); } };
  cuba('ringkas', () => JSON.stringify(jbtKerja_('ringkas'))); cuba('emel', () => jbtKerja_('emel')); cuba('hujan', () => jbtKerja_('hujan')); cuba('salin', () => jbtSalin_());
  console.log('JBT UJI ' + o.join(' | '));
}
