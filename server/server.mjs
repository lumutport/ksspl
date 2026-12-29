/* KSSPL server: runs the existing Apps Script code (Code.gs, Sso.gs, App.gs) unchanged on Cloud Run.
   Data lives in Firestore, files in a private Cloud Storage bucket. No secrets in this file. */
import http from 'node:http';
import zlib from 'node:zlib';
import fs from 'node:fs';
import crypto from 'node:crypto';
process.env.TZ = 'Asia/Kuala_Lumpur';
const E = process.env, PROJ = E.PROJEK, RUANG = E.RUANG || 'ujian', BALDI = E.BALDI, UJIAN = RUANG !== 'live';
const FS = (E.FS_URL || 'https://firestore.googleapis.com') + '/v1/projects/' + PROJ + '/databases/(default)/documents';
const DOK = 'projects/' + PROJ + '/databases/(default)/documents/ruang/' + RUANG;
const GCS = E.GCS_URL || 'https://storage.googleapis.com';
const ASAL = (E.ASAL || 'https://ksspl.web.app,https://lumutport.github.io').split(',');

/* ---------- Google access ---------- */
let TOK = { t: '', exp: 0 };
async function token() {
  if (E.TOKEN_UJI) return E.TOKEN_UJI;
  if (TOK.exp - Date.now() > 120000) return TOK.t;
  const r = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', { headers: { 'Metadata-Flavor': 'Google' } });
  if (!r.ok) throw new Error('metadata ' + r.status);
  const j = await r.json(); TOK = { t: j.access_token, exp: Date.now() + j.expires_in * 1000 }; return TOK.t;
}
async function g(url, opt = {}, cuba = 4) {
  for (let i = 0; ; i++) {
    let r; try { r = await fetch(url, { ...opt, headers: { ...(opt.headers || {}), Authorization: 'Bearer ' + await token() } }); }
    catch (e) { if (opt.sekali || i >= cuba) throw e; await new Promise(z => setTimeout(z, 150 * 2 ** i)); continue; }
    if ((r.status === 429 || r.status >= 500) && !opt.sekali && i < cuba) { await r.arrayBuffer(); await new Promise(z => setTimeout(z, 150 * 2 ** i)); continue; }
    return r;
  }
}
const S = v => ({ stringValue: v }), N = v => ({ integerValue: String(v) });
const idDok = k => encodeURIComponent(k).replace(/\./g, '%2E') || '%20';

/* ---------- bridge to Apps Script: email, PDF, venue search. Signed with a key both sides hold ---------- */
const JBT = E.JAMBATAN || '';
const tandatangan = t => crypto.createHmac('sha256', M.prop.get('JBT_KUNCI') || '').update(t).digest('hex');
const samaTeks = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
async function jambatan(jenis, data, had = 55000) {
  if (!JBT || !M.prop.get('JBT_KUNCI')) throw new Error('This is not available on this server yet.');
  const d = JSON.stringify(data), t = Date.now(), n = crypto.randomUUID();
  const r = await fetch(JBT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ jbt: 1, t, n, k: jenis, d, h: tandatangan([t, n, jenis, d].join('|')) }), signal: AbortSignal.timeout(had) });
  const x = await r.text(); let j; try { j = JSON.parse(x); } catch (e) { throw new Error('Bridge ' + r.status); }
  if (!j.ok) throw new Error(j.error || 'Bridge error'); return j.data;
}
const dilihat = new Map();                      // used request numbers, against replay
function semakTandatangan(b) {
  if (!M.prop.get('JBT_KUNCI') || !(Math.abs(Date.now() - Number(b.t)) < 300000) || dilihat.has(b.n) || !samaTeks(b.h, tandatangan([b.t, b.n, b.k, b.d].join('|')))) throw new Error('Not allowed');
  dilihat.set(b.n, Date.now()); for (const [k, v] of dilihat) { if (Date.now() - v < 600000) break; dilihat.delete(k); }
}

/* ---------- memory copy of the data ---------- */
let M = null;                                   // { versi, masa, tab, prop, cache, fail }
const kodSel = v => v instanceof Date ? { d: v.getTime() } : v, bukaSel = v => v && typeof v === 'object' && 'd' in v ? new Date(v.d) : v;
async function senarai(kol) {
  const o = []; let t = '';
  do {
    const r = await g(FS + '/ruang/' + RUANG + '/' + kol + '?pageSize=1000' + (t ? '&pageToken=' + encodeURIComponent(t) : ''));
    if (!r.ok) throw new Error('Firestore ' + kol + ' ' + r.status + ' ' + (await r.text()).slice(0, 200));
    const j = await r.json(); (j.documents || []).forEach(d => o.push({ k: decodeURIComponent(d.name.split('/').pop()), f: d.fields || {} })); t = j.nextPageToken || '';
  } while (t);
  return o;
}
async function versiKini() {
  const r = await g(FS + '/ruang/' + RUANG + '/meta/versi');
  if (r.status === 404) return null; if (!r.ok) throw new Error('Firestore versi ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json(); return { masa: j.updateTime, versi: Number(j.fields.v.integerValue), kepala: JSON.parse(j.fields.kepala.stringValue) };
}
async function muat() {
  for (let i = 0; i < 40; i++) {
    if (i) await new Promise(z => setTimeout(z, 10 + Math.random() * 40 * Math.min(i, 8)));
    const v = await versiKini(); if (!v) throw new Error('BELUM_IMPOR');
    const [br, pr, ca, fa, em] = await Promise.all(['baris', 'prop', 'cache', 'fail', 'emel'].map(senarai)), akhir = await versiKini();
    if (akhir.masa !== v.masa) continue;       // changed while loading: read again
    const m = { ...v, tab: {}, prop: new Map(), cache: new Map(), fail: new Map(), emel: new Map() };
    Object.keys(v.kepala).forEach(n => { m.tab[n] = { nama: n, kepala: v.kepala[n], baris: [] }; });
    br.forEach(d => m.tab[d.f.t.stringValue].baris.push({ k: d.k, n: Number(d.f.n.integerValue), c: JSON.parse(d.f.j.stringValue).map(bukaSel) }));
    Object.values(m.tab).forEach(t => t.baris.sort((a, b) => a.n - b.n));
    pr.forEach(d => m.prop.set(d.k, d.f.v.stringValue)); ca.forEach(d => m.cache.set(d.k, { v: d.f.v.stringValue, exp: Number(d.f.exp.integerValue) })); fa.forEach(d => m.fail.set(d.k, JSON.parse(d.f.j.stringValue))); em.forEach(d => m.emel.set(d.k, JSON.parse(d.f.j.stringValue)));
    M = m; return;
  }
  throw new Error('Data busy');
}

/* ---------- one request = one transaction ---------- */
let X = null;                                   // current transaction
const baru = () => ({ undo: [], kotor: new Set(), kepala: false, muatNaik: [], perlu: [], ambil: new Map() });
const tanda = (jenis, k) => X.kotor.add(jenis + '\u0000' + k);
function batal() { while (X.undo.length) X.undo.pop()(); X.kotor.clear(); X.kepala = false; X.muatNaik = []; X.perlu = []; }
/* A request that ends in an error leaves nothing half-saved. Only the cache (wrong-PIN counter, sessions) is kept. */
function apiSelamat(asal, segar) {
  return (a, t, p) => {
    const u = X.undo.length, f = X.muatNaik.length, h = asal(a, t, p);
    if (!h.startsWith('{"ok":false')) return h;
    const c = new Map(M.cache); while (X.undo.length > u) X.undo.pop()();
    c.forEach((v, k) => { if (M.cache.get(k) !== v) ubahPeta('cache', k, v); }); [...M.cache.keys()].forEach(k => { if (!c.has(k)) ubahPeta('cache', k); });
    X.muatNaik.length = f; segar(); return h;
  };
}
function perlu(kunci, buat) {                   // async result needed by synchronous code: fetch it, then run the request again
  if (X.ambil.has(kunci)) { const a = X.ambil.get(kunci); if (a.e) throw new Error(a.e); return a.v; }
  X.perlu.push([kunci, buat]); throw new Error('PERLU_AMBIL');
}
async function simpan() {
  if (!X.kotor.size && !X.kepala) return;
  await Promise.all(X.muatNaik.map(async f => { const r = await g(GCS + '/upload/storage/v1/b/' + BALDI + '/o?uploadType=media&name=' + encodeURIComponent(f.obj), { method: 'POST', headers: { 'Content-Type': f.mime }, body: f.bait }); if (!r.ok) throw new Error('Storage ' + r.status); await r.arrayBuffer(); }));
  const w = [], baris = new Map(); Object.values(M.tab).forEach(t => t.baris.forEach(b => baris.set(b.k, [t.nama, b])));
  const tulis = (kol, k, fields) => w.push(fields ? { update: { name: DOK + '/' + kol + '/' + idDok(k), fields } } : { delete: DOK + '/' + kol + '/' + idDok(k) });
  X.kotor.forEach(x => {
    const i = x.indexOf('\u0000'), j = x.slice(0, i), k = x.slice(i + 1);
    if (j === 'baris') { const b = baris.get(k); tulis('baris', k, b && { t: S(b[0]), n: N(b[1].n), j: S(JSON.stringify(b[1].c.map(kodSel))) }); }
    else if (j === 'prop') tulis('prop', k, M.prop.has(k) && { v: S(M.prop.get(k)) });
    else if (j === 'cache') { const c = M.cache.get(k); tulis('cache', k, c && { v: S(c.v), exp: N(c.exp) }); }
    else if (j === 'fail' || j === 'emel') tulis(j, k, M[j].has(k) && { j: S(JSON.stringify(M[j].get(k))) });
  });
  const kepala = {}; Object.values(M.tab).forEach(t => { kepala[t.nama] = t.kepala; });
  w.push({ update: { name: DOK + '/meta/versi', fields: { v: N(M.versi + 1), kepala: S(JSON.stringify(kepala)) } }, currentDocument: { updateTime: M.masa } });
  const r = await g(FS + ':commit', { method: 'POST', sekali: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: w }) });
  const j = await r.json(); if (!r.ok) { const e = new Error('COMMIT ' + r.status + ' ' + JSON.stringify(j).slice(0, 200)); e.konflik = r.status === 409 || r.status === 400 && /FAILED_PRECONDITION/.test(JSON.stringify(j)); throw e; }
  M.versi++; M.masa = j.writeResults[j.writeResults.length - 1].updateTime || j.commitTime;
  X.muatNaik.forEach(f => simpanBait(f.id, f.bait));
}

/* ---------- Sheets ---------- */
const nilai = v => v === undefined || v === null ? '' : typeof v === 'string' && v[0] === "'" ? v.slice(1) : v;
class Julat {
  constructor(t, r, c, nr = 1, nc = 1) { Object.assign(this, { t, r, c, nr, nc }); }
  getValues() { const o = []; for (let i = 0; i < this.nr; i++) { const s = this.r + i === 1 ? this.t.kepala : (this.t.baris[this.r + i - 2] || { c: [] }).c; o.push(Array.from({ length: this.nc }, (_, j) => { const v = s[this.c - 1 + j]; return v === undefined ? '' : v; })); } return o; }
  getValue() { return this.getValues()[0][0]; }
  setValue(v) {
    v = nilai(v); const t = this.t, j = this.c - 1;
    if (this.r === 1) { const lama = t.kepala.slice(); X.undo.push(() => { t.kepala = lama; }); t.kepala = lama.slice(); t.kepala[j] = v; X.kepala = true; return this; }
    const b = t.baris[this.r - 2]; if (!b) throw new Error('Row ' + this.r + ' not found');
    const lama = b.c; X.undo.push(() => { b.c = lama; }); b.c = lama.slice(); while (b.c.length <= j) b.c.push(''); b.c[j] = v; tanda('baris', b.k); return this;
  }
  setValues(a) { a.forEach((r, i) => r.forEach((v, j) => new Julat(this.t, this.r + i, this.c + j).setValue(v))); return this; }
  setFontWeight() { return this; } setBackground() { return this; } setFontColor() { return this; } setNumberFormat() { return this; }
}
class Helaian {
  constructor(t) { this.t = t; }
  getName() { return this.t.nama; } getLastRow() { return this.t.kepala.length ? this.t.baris.length + 1 : 0; }
  getLastColumn() { return Math.max(this.t.kepala.length, ...this.t.baris.map(b => b.c.length)); }
  getRange(r, c, nr, nc) { return new Julat(this.t, r, c, nr, nc); } getDataRange() { return new Julat(this.t, 1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); }
  setFrozenRows() { return this; }
  appendRow(a) { const t = this.t, b = { k: crypto.randomUUID(), n: (t.baris.length ? t.baris[t.baris.length - 1].n : 0) + 1, c: a.map(nilai) }; t.baris.push(b); X.undo.push(() => { t.baris.splice(t.baris.indexOf(b), 1); }); tanda('baris', b.k); return this; }
  deleteRow(r) { const t = this.t, i = r - 2, b = t.baris[i]; if (!b) throw new Error('Row ' + r + ' not found'); t.baris.splice(i, 1); X.undo.push(() => { t.baris.splice(i, 0, b); }); tanda('baris', b.k); return this; }
}
const Buku = { getSheetByName: n => M.tab[n] ? new Helaian(M.tab[n]) : null, getSheets: () => Object.values(M.tab).map(t => new Helaian(t)), getId: () => M.prop.get('SS_ID'), getName: () => 'KSSPL ' + RUANG,
  insertSheet: n => { M.tab[n] = { nama: n, kepala: [], baris: [] }; X.undo.push(() => { delete M.tab[n]; }); X.kepala = true; return new Helaian(M.tab[n]); } };
const SpreadsheetApp = { openById: () => Buku, getActiveSpreadsheet: () => Buku, getUi: () => { throw new Error('No UI'); }, flush() { } };

/* ---------- properties, cache ---------- */
function ubahPeta(jenis, k, v) { const m = M[jenis], ada = m.has(k), lama = m.get(k); X.undo.push(() => { ada ? m.set(k, lama) : m.delete(k); }); v === undefined ? m.delete(k) : m.set(k, v); if (ada || v !== undefined) tanda(jenis, k); }
const Prop = { getProperty: k => M.prop.has(k) ? M.prop.get(k) : null, setProperty(k, v) { if (M.prop.get(k) !== String(v)) ubahPeta('prop', k, String(v)); return Prop; }, setProperties(o) { Object.keys(o).forEach(k => Prop.setProperty(k, o[k])); return Prop; }, deleteProperty(k) { if (M.prop.has(k)) ubahPeta('prop', k); return Prop; }, getProperties: () => Object.fromEntries(M.prop) };
const Cache = {
  get(k) { const c = M.cache.get(k); return c && c.exp > Date.now() ? c.v : null; },
  put(k, v, s = 600) { const c = M.cache.get(k), exp = Date.now() + s * 1000; if (c && c.v === String(v) && c.exp - Date.now() > s * 500) return; ubahPeta('cache', k, { v: String(v), exp }); }, // rewritten only past half its life
  remove(k) { if (M.cache.has(k)) ubahPeta('cache', k); }
};

/* ---------- files ---------- */
const BAIT = new Map(); let jumBait = 0;
function simpanBait(id, b) { if (BAIT.has(id)) return; BAIT.set(id, b); jumBait += b.length; for (const [k, v] of BAIT) { if (jumBait <= 80e6) break; BAIT.delete(k); jumBait -= v.length; } }
class Blob_ { constructor(b, mime, nama) { this.b = Buffer.isBuffer(b) ? b : typeof b === 'string' ? Buffer.from(b) : Buffer.from(Uint8Array.from(b, x => x & 255)); this.mime = mime || 'application/octet-stream'; this.nama = nama || ''; }
  getBytes() { return this.b; } getContentType() { return this.mime; } getName() { return this.nama; } setName(n) { this.nama = n; return this; } getDataAsString() { return this.b.toString('utf8'); } getAs() { return this; } }
const senaraiIt = a => { let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; };
const akar = () => M.prop.get('ROOT_FOLDER');
class Fail_ {
  constructor(id) { this.id = id; } get f() { return M.fail.get(this.id); }
  getId() { return this.id; } getName() { return this.f.nama; } getMimeType() { return this.f.mime; } getSize() { return this.f.saiz; } isTrashed() { return !!this.f.trash; } getDateCreated() { return new Date(this.f.dicipta); }
  getUrl() { return 'https://drive.google.com/file/d/' + this.id + '/view'; } getParents() { return senaraiIt([new Folder_(this.f.laluan)]); }
  setTrashed(v) { ubahPeta('fail', this.id, { ...this.f, trash: !!v }); return this; } setSharing() { return this; } getSharingAccess() { return 'PRIVATE'; }
  getBlob() {
    const f = this.f, segera = X.muatNaik.find(x => x.id === this.id); if (segera) return new Blob_(segera.bait, f.mime, f.nama);
    if (BAIT.has(this.id)) return new Blob_(BAIT.get(this.id), f.mime, f.nama);
    return new Blob_(perlu('fail:' + this.id, async () => { const r = await g(GCS + '/storage/v1/b/' + BALDI + '/o/' + encodeURIComponent(f.obj) + '?alt=media'); if (!r.ok) throw new Error('File not found.'); const b = Buffer.from(await r.arrayBuffer()); simpanBait(this.id, b); return b; }), f.mime, f.nama);
  }
}
class Folder_ {
  constructor(l) { this.l = l; } getId() { return this.l.length ? 'folder:' + this.l.join('/') : akar(); } getName() { return this.l.length ? this.l[this.l.length - 1] : 'Portal KSSPL'; } getUrl() { return ''; }
  getParents() { return senaraiIt(this.l.length ? [new Folder_(this.l.slice(0, -1))] : []); } getFoldersByName(n) { return senaraiIt([new Folder_([...this.l, n])]); } createFolder(n) { return new Folder_([...this.l, n]); }
  getFiles() { const p = this.l.join('/'); return senaraiIt([...M.fail].filter(([, f]) => !f.trash && f.laluan.join('/') === p).map(([id]) => new Fail_(id))); } getFolders() { return senaraiIt([]); }
  createFile(b) { const id = '1S' + crypto.randomBytes(24).toString('base64url').replace(/-/g, 'x'), bait = b.getBytes(), obj = 'fail/' + id; ubahPeta('fail', id, { nama: b.getName(), mime: b.getContentType(), laluan: this.l, saiz: bait.length, dicipta: Date.now(), obj }); X.muatNaik.push({ id, obj, bait, mime: b.getContentType() }); return new Fail_(id); }
}
const DriveApp = { Access: { ANYONE_WITH_LINK: 'ANYONE_WITH_LINK', PRIVATE: 'PRIVATE' }, Permission: { VIEW: 'VIEW', NONE: 'NONE' }, getFileById(id) { const f = M.fail.get(id); if (!f) throw new Error('File not found: ' + id); return new Fail_(id); }, getFolderById(id) { if (id !== akar()) throw new Error('Folder not found'); return new Folder_([]); }, createFolder: () => new Folder_([]) };

/* ---------- utilities ---------- */
const dua = n => String(n).padStart(2, '0');
function formatDate(d, zon, p) {
  if (!(d instanceof Date) || isNaN(d)) throw new Error('Invalid argument: date'); if (zon !== 'Asia/Kuala_Lumpur') throw new Error('Zone ' + zon);
  return p.replace(/yyyy|MM|dd|HH|mm|h|a/g, t => ({ yyyy: String(d.getFullYear()).padStart(4, '0'), MM: dua(d.getMonth() + 1), dd: dua(d.getDate()), HH: dua(d.getHours()), mm: dua(d.getMinutes()), h: String(d.getHours() % 12 || 12), a: d.getHours() < 12 ? 'AM' : 'PM' }[t]));
}
const Utilities = { getUuid: () => crypto.randomUUID(), newBlob: (b, m, n) => new Blob_(b, m, n), base64Decode: s => Buffer.from(s, 'base64'), base64DecodeWebSafe: s => Buffer.from(s, 'base64url'), base64Encode: b => (Buffer.isBuffer(b) ? b : Buffer.from(b)).toString('base64'),
  DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' }, computeDigest: (a, s) => [...crypto.createHash(a).update(typeof s === 'string' ? Buffer.from(s, 'utf8') : s).digest()].map(x => x > 127 ? x - 256 : x), formatDate, sleep() { } };
const balas = v => ({ getResponseCode: () => v.s, getContentText: () => v.t });
const UrlFetchApp = { fetch(url, o = {}) { const v = perlu('url:' + url + JSON.stringify([o.method, o.payload]), async () => { const r = await fetch(url, { method: (o.method || 'get').toUpperCase(), headers: { ...(o.contentType ? { 'Content-Type': o.contentType } : {}), ...(o.headers || {}) }, body: o.payload === undefined ? undefined : typeof o.payload === 'string' ? o.payload : new URLSearchParams(o.payload), signal: AbortSignal.timeout(15000) }); return { s: r.status, t: await r.text() }; }); if (v.s >= 400 && !o.muteHttpExceptions) throw new Error('Request failed ' + v.s); return balas(v); },
  fetchAll(a) { const h = []; let tunggu = null; a.forEach(o => { try { h.push(UrlFetchApp.fetch(o.url, o)); } catch (e) { if (e.message !== 'PERLU_AMBIL') throw e; tunggu = e; } }); if (tunggu) throw tunggu; return h; } };   // all requests go out together
const cetus = n => ({ getHandlerFunction: () => n, getUniqueId: () => n });
const geo = d => perlu('geo:' + JSON.stringify(d), () => jambatan('geo', d));
const persekitaran = { SpreadsheetApp, DriveApp, Utilities, UrlFetchApp,
  PropertiesService: { getScriptProperties: () => Prop }, CacheService: { getScriptCache: () => Cache }, LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() { }, releaseLock() { }, hasLock: () => true }) },
  Session: { getActiveUser: () => ({ getEmail: () => '' }), getEffectiveUser: () => ({ getEmail: () => 'server' }) }, Logger: { log: (...a) => console.log(...a), getLog: () => '' },
  ScriptApp: { getService: () => ({ getUrl: () => E.URL_PORTAL || '' }), getProjectTriggers: () => [cetus('harian'), cetus('semakHujan')], getOAuthToken: () => TOK.t },
  MailApp: { getRemainingDailyQuota: () => 100, sendEmail(o) { const e = { to: o.to, subject: o.subject, htmlBody: o.htmlBody, name: o.name, replyTo: o.replyTo, masa: Date.now(), lampiran: (o.attachments || []).map(b => ({ nama: b.getName(), mime: b.getContentType(), b64: b.getBytes().toString('base64') })) }; if (JSON.stringify(e).length > 900000) throw new Error('Attachment too large'); ubahPeta('emel', crypto.randomUUID(), e); } },
  HtmlService: { createHtmlOutput: h => ({ getAs: () => new Blob_(perlu('pdf:' + crypto.createHash('sha256').update(h).digest('hex'), async () => Buffer.from(await jambatan('pdf', { html: h }), 'base64')), 'application/pdf', 'document.pdf') }) },
  Maps: { newGeocoder() { const o = { setRegion(v) { o.r = v; return o; }, setLanguage(v) { o.l = v; return o; }, geocode: q => geo({ q, r: o.r, l: o.l }), reverseGeocode: (lat, lng) => geo({ lat, lng, l: o.l }) }; return o; } },
  ContentService: { MimeType: { JSON: 'application/json', TEXT: 'text/plain' }, createTextOutput: t => ({ t, m: 'text/plain', setMimeType(m) { this.m = m; return this; } }) } };
const kod = (E.KOD || '/app/kod').split(',').flatMap(d => fs.statSync(d).isDirectory() ? fs.readdirSync(d).sort().map(f => d + '/' + f) : [d]).map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
persekitaran.__bungkus = apiSelamat;
const JALAN = new Function(...Object.keys(persekitaran), kod + '\n;const __segar = () => { _jawatanEmel = null; SS_BUKA_ = null; BACA_ = {}; LOCK_DEPTH_ = 0; }; api = __bungkus(api, __segar); return { doPost, harian, semakHujan, ssoMasuk_, segar: __segar };')(...Object.values(persekitaran));

/* ---------- request queue ---------- */
let ekor = Promise.resolve();
const giliran = f => { const p = ekor.then(f, f); ekor = p.catch(() => { }); return p; };
async function jalankan(fn) {
  const ambil = new Map(); await token();
  for (let i = 0; i < 60; i++) {
    const r = await giliran(async () => {
      if (!M) await muat(); else { const v = await versiKini(); if (!v || v.masa !== M.masa) await muat(); }
      X = baru(); X.ambil = ambil; JALAN.segar();
      let h; try { h = fn(); } catch (e) { const p = X.perlu; batal(); if (!p.length) throw e; return { perlu: p }; }
      if (X.perlu.length) { const p = X.perlu; batal(); return { perlu: p }; }
      try { await simpan(); } catch (e) { batal(); M = null; if (e.konflik) return { ulang: true }; throw e; }
      return { h };
    });
    if ('h' in r) return r.h;
    if (r.perlu) await Promise.all(r.perlu.map(async ([k, b]) => { if (ambil.has(k)) return; try { ambil.set(k, { v: await b() }); } catch (e) { ambil.set(k, { e: e.message }); } }));
  }
  throw new Error('Too many retries');
}

/* ---------- first start: import the exported copy once ---------- */
async function impor() {
  if (await versiKini()) return 'sudah ada';
  // only one instance may import; any other waits for it
  const kunci = await g(FS + ':commit', { method: 'POST', sekali: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{ update: { name: DOK + '/meta/impor', fields: { mula: N(Date.now()) } }, currentDocument: { exists: false } }] }) });
  if (!kunci.ok) { for (let i = 0; i < 180; i++) { if (await versiKini()) return 'diimpor oleh instance lain'; await new Promise(z => setTimeout(z, 1000)); } throw new Error('Impor instance lain tidak siap'); }
  const r = await g(GCS + '/storage/v1/b/' + BALDI + '/o/' + encodeURIComponent('impor/data.json') + '?alt=media'); if (!r.ok) throw new Error('Tiada fail impor: ' + r.status);
  const d = await r.json(), w = [], put = (kol, k, fields) => w.push({ update: { name: DOK + '/' + kol + '/' + idDok(k), fields } }), kepala = {};
  Object.keys(d.tab).forEach(t => { const [h, ...b] = d.tab[t]; kepala[t] = h; b.forEach((c, i) => put('baris', 'i-' + t + '-' + (i + 1), { t: S(t), n: N(i + 1), j: S(JSON.stringify(c)) })); });
  Object.keys(d.prop).forEach(k => put('prop', k, { v: S(String(d.prop[k])) }));
  const satu = async f => { const bait = Buffer.from(f.b64, 'base64'), obj = 'fail/' + f.id; const u = await g(GCS + '/upload/storage/v1/b/' + BALDI + '/o?uploadType=media&name=' + encodeURIComponent(obj), { method: 'POST', headers: { 'Content-Type': f.mime }, body: bait }); if (!u.ok) throw new Error('Impor fail ' + u.status); put('fail', f.id, { j: S(JSON.stringify({ nama: f.nama, mime: f.mime, laluan: f.laluan, saiz: bait.length, dicipta: f.dicipta, obj, drive: f.id })) }); };
  for (let i = 0; i < d.fail.length; i += 8) await Promise.all(d.fail.slice(i, i + 8).map(satu));
  for (let i = 0; i < w.length; i += 300) { const c = await g(FS + ':commit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: w.slice(i, i + 300) }) }); if (!c.ok) throw new Error('Impor ' + c.status + ' ' + (await c.text()).slice(0, 300)); }
  const c = await g(FS + ':commit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{ update: { name: DOK + '/meta/versi', fields: { v: N(1), kepala: S(JSON.stringify(kepala)) } }, currentDocument: { exists: false } }] }) }); if (!c.ok) throw new Error('Impor versi ' + c.status);
  await g(GCS + '/storage/v1/b/' + BALDI + '/o/' + encodeURIComponent('impor/data.json'), { method: 'DELETE' });
  return 'impor ' + w.length;
}

/* ---------- signed jobs called by the Apps Script bridge ---------- */
async function hantarEmel() {
  if (!M || !M.emel.size) return 0;
  const a = [...M.emel].filter(([, e]) => !e.gagal).slice(0, 10); if (!a.length) return 0;
  const siap = await jambatan('emel', a.map(([id, e]) => ({ id, ...e })));                // the bridge remembers ids, so a repeat is never sent twice
  await jalankan(() => { Object.keys(siap).forEach(id => { if (!M.emel.has(id)) return; if (siap[id] === true) ubahPeta('emel', id); else ubahPeta('emel', id, { ...M.emel.get(id), gagal: Date.now() - M.emel.get(id).masa > 864e5 ? String(siap[id]) : undefined }); }); return true; });
  return a.length;
}
const KERJA = {
  harian: () => jalankan(() => { JALAN.harian({ triggerUid: 'harian' }); return true; }),
  hujan: () => jalankan(() => { JALAN.semakHujan({ triggerUid: 'semakHujan' }); return true; }),
  emel: hantarEmel,
  /* closed = data is kept in Apps Script again, so nothing may be saved here */
  suis: d => jalankan(() => { d.tutup ? Prop.setProperty('SRV_TUTUP', '1') : Prop.deleteProperty('SRV_TUTUP'); return !!d.tutup; }),
  sso: d => jalankan(() => JALAN.ssoMasuk_({ parameter: { sso: d.tiket } })),
  ringkas: () => jalankan(() => ({ versi: M.versi, tab: Object.fromEntries(Object.values(M.tab).map(t => [t.nama, t.baris.length])), fail: M.fail.size, emel: M.emel.size })),
  /* copy for the Google Sheet and Drive. d.drive = { file id here: id in Drive } from the previous copy */
  salin: async d => {
    const o = await jalankan(() => {
      Object.keys(d.drive || {}).forEach(id => { const f = M.fail.get(id); if (f) ubahPeta('fail', id, { ...f, drive: String(d.drive[id]) }); });
      (d.buang || []).forEach(id => { const f = M.fail.get(id); if (f) ubahPeta('fail', id, { ...f, driveBuang: true }); });
      const tukar = [...M.fail].filter(([id, f]) => f.drive && f.drive !== id).map(([id, f]) => [id, f.drive]);
      const sel = v => { if (v instanceof Date) return { d: v.getTime() }; if (typeof v === 'string' && v.length > 24) tukar.forEach(([a, b]) => { if (v.includes(a)) v = v.split(a).join(b); }); return v; };
      const baru = [...M.fail].filter(([, f]) => !f.drive && !f.trash), h = { versi: M.versi + (X.kotor.size ? 1 : 0), lagi: baru.length > 5, fail: baru.slice(0, 5).map(([id, f]) => ({ id, nama: f.nama, mime: f.mime, laluan: f.laluan, b64: new Fail_(id).getBlob().getBytes().toString('base64') })), buang: [...M.fail].filter(([, f]) => f.trash && f.drive && !f.driveBuang).slice(0, 20).map(([id, f]) => ({ id, drive: f.drive })) };
      if (!h.fail.length && String(d.versi) !== String(M.versi)) h.tab = Object.fromEntries(Object.values(M.tab).map(t => [t.nama, [t.kepala, ...t.baris.map(b => b.c.map(sel))]]));
      return h;
    });
    return o;
  }
};

/* ---------- read the text on a receipt photo: Google Cloud Vision, signed-in members only, with a monthly limit below the free 1,000 ---------- */
const VISION = E.VISION_URL || 'https://vision.googleapis.com', HAD_BACA = Number(E.HAD_BACA || (UJIAN ? 50 : 900));
/* Words come with their corners. Turn the page straight, then words at the same height become one line. */
function barisTeks(kata) {
  const p = kata.map(k => { const v = (k.boundingPoly && k.boundingPoly.vertices || []).map(q => [q.x || 0, q.y || 0]); return v.length === 4 && k.description ? { s: k.description, v } : null; }).filter(Boolean); if (!p.length) return '';
  let cx = 0, cy = 0; p.forEach(k => { const w = [k.v[1][0] - k.v[0][0], k.v[1][1] - k.v[0][1]]; if (k.s.length > 2) { cx += w[0]; cy += w[1]; } });
  const a = Math.atan2(cy, cx || 1e-9), c = Math.cos(-a), d = Math.sin(-a), pus = (x, y) => [x * c - y * d, x * d + y * c];
  p.forEach(k => { const q = k.v.map(z => pus(...z)), ys = q.map(z => z[1]); k.x = Math.min(...q.map(z => z[0])); k.y = ys.reduce((m, n) => m + n, 0) / 4; k.t = Math.max(...ys) - Math.min(...ys); });
  p.sort((m, n) => m.y - n.y); const g = [];
  for (const k of p) { const l = g[g.length - 1]; if (l && k.y - l.y < Math.min(l.t, k.t) * 0.5) { l.k.push(k); l.y = l.k.reduce((m, n) => m + n.y, 0) / l.k.length; } else g.push({ y: k.y, t: k.t, k: [k] }); }
  return g.map(l => { let o = '', akhir = null; l.k.sort((m, n) => m.x - n.x).forEach(k => { const w = Math.max(...k.v.map(z => pus(...z)[0])); o += (akhir !== null && k.x - akhir > l.t * 0.12 ? ' ' : '') + k.s; akhir = w; }); return o; }).join('\n');
}
async function bacaGambar(b) {
  const gambar = b.p && b.p.data; if (typeof gambar !== 'string' || gambar.length < 100 || gambar.length > 6e6 || !/^[A-Za-z0-9+/=]+$/.test(gambar)) return { ok: false, error: 'No photo.' };
  const bulan = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }).slice(0, 7);          // Google counts its months in Pacific time
  const izin = await jalankan(() => {
    if (M.prop.get('SRV_TUTUP')) return { ok: false, error: 'Closed.' };
    const u = JSON.parse(JALAN.doPost({ postData: { contents: JSON.stringify({ app: 1, a: 'me', t: b.t, p: {} }) } }).t); if (!u.ok) return u;
    const [bl, n] = (M.prop.get('BACA_KIRA') || '').split(':'), kira = bl === bulan ? Number(n) : 0;
    if (kira >= HAD_BACA) return { ok: false, error: 'HAD_BACA' };
    Prop.setProperty('BACA_KIRA', bulan + ':' + (kira + 1)); return { ok: true };
  });
  if (!izin.ok) return { ok: false, error: izin.error };
  const r = await g(VISION + '/v1/images:annotate', { method: 'POST', sekali: true, signal: AbortSignal.timeout(10000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ requests: [{ image: { content: gambar }, features: [{ type: 'DOCUMENT_TEXT_DETECTION' }] }] }) });
  const j = await r.json().catch(() => ({})), h = j.responses && j.responses[0];
  if (!r.ok || !h || h.error) { console.error('BACA', r.status, JSON.stringify(j.error || h && h.error || '').slice(0, 300)); return { ok: false, error: 'Could not read the photo.' }; }
  return { ok: true, data: { teks: barisTeks((h.textAnnotations || []).slice(1)) } };
}

/* ---------- web ---------- */
const mula = (async () => { try { console.log('mula:', await impor()); await muat(); console.log('data', M.versi, Object.values(M.tab).map(t => t.nama + '=' + t.baris.length).join(' '), 'fail', M.fail.size); } catch (e) { console.error('MULA GAGAL', e.message); } })();
const hantar = (q, s, k, b, m = 'application/json; charset=utf-8') => { let o = Buffer.from(b); const h = { 'Content-Type': m, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', Vary: 'Origin, Accept-Encoding' }; const a = q.headers.origin; if (a && ASAL.includes(a)) h['Access-Control-Allow-Origin'] = a; if (o.length > 1000 && /gzip/.test(q.headers['accept-encoding'] || '')) { o = zlib.gzipSync(o, { level: 4 }); h['Content-Encoding'] = 'gzip'; } s.writeHead(k, h); s.end(o); };
http.createServer(async (q, s) => {
  const t0 = performance.now(); let nama = '';
  try {
    if (q.method === 'OPTIONS') { s.writeHead(204, { 'Access-Control-Allow-Origin': ASAL.includes(q.headers.origin) ? q.headers.origin : 'null', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }); return s.end(); }
    if (q.method === 'GET') { await Promise.race([mula, new Promise(z => setTimeout(z, 40000))]); return hantar(q, s, 200, JSON.stringify({ ok: true, ruang: RUANG, sedia: !!M })); }
    if (q.method !== 'POST') return hantar(q, s, 405, '{"ok":false}');
    const c = []; let n = 0; for await (const x of q) { n += x.length; if (n > 25e6) { hantar(q, s, 413, JSON.stringify({ ok: false, error: 'File too large.' })); return q.destroy(); } c.push(x); }
    const teks = Buffer.concat(c).toString('utf8'); await mula;
    try { const b = JSON.parse(teks); nama = Array.isArray(b.batch) ? b.batch.map(x => x && x.a).join('+') : String(b.a || 'sso'); } catch (e) { }
    let b = null; try { b = JSON.parse(teks); } catch (e) { }
    if (b && b.jbt === 1) {
      nama = 'kerja:' + b.k; let h;
      try { if (!M) await muat(); semakTandatangan(b); if (!Object.hasOwn(KERJA, b.k)) throw new Error('Unknown job'); h = { ok: true, data: await KERJA[b.k](JSON.parse(b.d)) }; } catch (e) { console.error('KERJA', b.k, e.message); h = { ok: false, error: e.message }; }
      return hantar(q, s, 200, JSON.stringify(h));
    }
    if (b && b.app && b.a === 'bacaGambar') return hantar(q, s, 200, JSON.stringify(await bacaGambar(b)));
    const o = await jalankan(() => M.prop.get('SRV_TUTUP') ? { t: JSON.stringify({ ok: false, tutup: true, error: 'Please close KSSPL and open it again.' }), m: 'application/json' } : JALAN.doPost({ postData: { contents: teks } }));
    if (M && M.emel.size && JBT) await Promise.race([hantarEmel().catch(e => console.error('EMEL', e.message)), new Promise(z => setTimeout(z, 400))]); // the request to send is on its way; anything left is sent by the 15-minute job
    hantar(q, s, 200, o.t, o.m + '; charset=utf-8');
  } catch (e) { console.error('RALAT', nama.slice(0, 80), e.message); if (!s.headersSent) hantar(q, s, 200, JSON.stringify({ ok: false, error: 'Server error. Please try again.' })); }
  finally { if (nama) console.log(JSON.stringify({ a: nama.slice(0, 80), ms: Math.round(performance.now() - t0) })); }
}).listen(Number(E.PORT || 8080));
