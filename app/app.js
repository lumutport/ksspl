
/* ==================== STATE & API ==================== */
const WORDMARK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaMAAABoBAMAAACu44IEAAAAMFBMVEX9bm0AAAD+cG/9bWz/AwP9bWz/////qamsWlr/qlX//wB/f3+/Pz//H3//AP9/AAAeaqjKAAAAEHRSTlP9AA2pAVoBAwMDAQIEAwECFLJN0gAADHZJREFUeNrdXM1v3MYV/5GjjT+UFcmVA6SI7ZVtuWkCS0vZ8aWCoih1CrRVu0ranu0W7bWnXoP2P2gOvfXQFgVaFEESLZKe4kZWgxRBFUncOECCJtauZLVWqw+SkiWvvOKyB0qyODOcGWqpoigvEslH7nvzfvO+5g01C/9nR9iB3OgtvHBr/4IXJyBd13b2bna8ANzcJSDm89HlR7f3j2s7t/aoCjvRczfjBNH5tZuAG115Ajt7v3ETAG5MOPRbtbFb2H9Z0UmWSfuf0FKuyfBl0oOrrqWTD8/GLtTDmJL6/QNngYMr+p0QAOnqum0nvTS4bX+cDwGQ/jUiYeCs4wHoLN2NXT0fzLqa5R68ZOpm9M80ruw9lqClgrZ68Fw3YyJp8bsA9B+9zr1OUb04rUAF4MuD4wDRlpkbV1c86yC8zNL4gbsDXqJIoS7+RWOIvlJ8FwBKQ+Lninf4TzOir4wDyHeyd6YWRtzqQSA4qsgjJ7QHMbUcj53tzNCo1x4AIMsz4rlxYgMAac7Ifn7MawDa9j3eaH/6bDhvL+2dHsdBvXyp0UgeJrGSBukro3kkDGuMKgcAfZ1SszDpASh38e/OLBq3D2EfhFrStmdpHu41kDSsDNW/7sl+vfS7PwBkyVji325t5sxGtloymOG7VAAAu0vMaURV6JKO5/yrAIifOE2a5/z0WhKJlNNM+pI/BAA1U/xSfwgA0U2pCznlAHhWYERmDDu1SCIjPlBlLLgZAtDIsniYIiq5BT8HD9CwJhrWfCnSoRnWMzDiNdaCGwBwfVBiwQ0A+JncgvseF90x6A3fzVBLrAPM5UPIhnWfSqJKAC97DkBa4rcRK+Bpaey1w2iJtdSjBqTDuk+lYMEdAP2SIDMYsjMzD8Sv01cmewCQkbp4WCc9Bap9u1jrk5C9U81MpH5GGf0FBwCpSHzNZQBoVaQW3D8DQPPHJXTNYTMrkVhLvREAwEnJtF8PAOC61DiEngMAmpTFyjnOxd8cIno4tj1HSx82uGEfTbUEQKvOyjjtOd4AYG9J0yLds5cyiR5ODPJts6FkwX8pzSxzvgcAdTmQgmE7E+CxGI94kGE/oiKtPqlxMJR5rHiZiMRa6sg2j8nCuxIA4CfSH96I/txQkikLkXJanWubIYm5yHyEFVMGKLLuyab5I8RkYvF2mAj4uQIAkKoYd6WCAwA2keWg+iV1HgPDBmC3KZJxhr6yegYAWmK/R9zouXpTGgzVUoy7XW9fS+Q+Pcr6mgMApbzY1+ylPjLvSDp7UjBZzwB4+QQLjrpY/eVdM3ZRiruKk4LJ6kYakTpULXjIH7DvTx88+yACnPYRrZSyQ4cOqQa+1bZIhR064B+NSoHEp6bAy/HKsBlxemyHkujsBC0jn5uBuwGgdXc6HOp6OyKRlslY8Ci3bFGsXP4gHiXs1ke3KbJSnQ4mhhMMZ94DSs6q7dBK0vxaW1ry6fCuf4MPfbfTVQAKWTBoMpEruG2F/+CMc1vmoW+IH4OzvPpKU0LvTzVzAtd/3KaZ1FvtzCXtEzrF1u9vJ9RN3ASu4qcO0h2h5tGv66uttqElNsUun0h4WnH01XO4F6I/m3Gr3amncU26QoKeez+B9eaYErMtL61TbZZiVzfbdLVsgj6aGDK4mq0Uo/0gZUlEr6WvSApEYhJ0MpEYvLwTVp/gxjvx08VfV7tTcRW042pZkZjwLnwuuWa9aCxbcm6bvcaqlU6ongy1VBrkL3/xyZsLIy6HW51Z/7LcdEI5hxeJMeLVNabMG4og8ubVVReWLjGxwdxVdxXWi2/g6A9GS4xxKB+wPnrAvmFqrtdyVy1TNBcATH3Ra7lvPDn23xeJ0MYh91eHzi+5QnnWI25DLuNTc73dS+OKTQm2PGxTFalJg/hSn8K0nZrrNd0//Xj/fIJvg6e+6DVdrTu9dWhltWQGAOSfgdK0nar1dv7KsmVhxVRtJFxVUFQ95u5LdpYihd+KCeEn55dTCyNudRe2zyS/8M31r7uWdEZRju1OliIVqeTtssj49Rp+xOyHghAm+OOIW5EMu3bWyTJ64JV5HyktEFFPLRoRs/q3RWRv9hqyBZbbbfhdiUgtejhrwtc3F4wcAAQTYxLRxTbiVGcbfrdDFnGacTX54tJnsOiZHoCt98UR0jz93jjumiaODHjM4o5eloRz57YAIJCQtZ4WNDQMGPE4k6Sr88tE0pw49IKaBNgzJ00AwYSE7EPD5JT5tXnLMrpn/ae4iWE2wEMw3BNHsnTldLEAAL6s/DFvcsr8oQsAVv94qmFPKRIqFKxDs0ucNDe/6nhA+PigeEGgNczpEvzYBoBpqkAVdDTRRt8D6/SKLr00sgaVvgcpWeEh086QMLc8j6Zro8UQCEq0mq5fkFgIwwQQXpfMpuZJ82jSQXr5mT3+Tpvtam7kM+ET690PAHx+/+klOdlxhSrTTnGJpjt8i2HUC0y52/DFv4jjGW0NADaNBRUy+ZHbcDL1S0BQotH+dknMbBA1X2xcl5AZasgL+pCxSKjQXjGoGgvCgKfyAQAEv5WIrpgNlu9kLpLGWewzJr8rmqADEVnVWBCROeeUZvukl7lIAdvEE/rd711M5raZH9sT/b2LtiAyUeEwvJwygFDxzBU2HgtXrRUBt8GtXbKNgZX5RDK1yZQWd0oitW5wmHIHzJWFJG73WQ1mRWT2UeBOwS8BaCxxvMBS4+V7a+unz/Kcz79J+IjMOra2PvoYj+zEk0tSv6Sd3gKAr9SV/ZJSOekTfp3/LWKFK6sXOx3xMqBLrOJN7UKeJasq9BEVmzgC4KFp2gnrdRuWscKxaoQiu20ZazzjJ2+l0X2v7QIy9zDqiYuQxArfO98lsV2BS6wiS6aw/lqEdyRaQtUXcLtpubRLbXHINJYMR6EkRZFapiBaaLoDxoL8HbMsWesxmfEqGshGJJ0J541bQm43DZUEYNY3UhaGv3MIJfFFKjOVxU/E2zmavtJyauinagbC5UkjowpRbvJxGvTNgplmpSHxeIXKhMRZRc3wMhJp1GDNTJ6keu0xtN+GRk4PeJmsAgJkMtSIordNKohuJ5XE4uOZeyjQ0Wl/FhmVJksFhCzyTomgRaj2Dz2JjBqY5MiAvHLaLwMZaWk9iDqu4kdnhJmBOn/en+Xn+GKyxDUDUp6d0AxB1UzjbHHuWE4SSV8LgcUk5PGxoD0/zuOVbvCiyR4LGd1EO5LDiZwl2rO9W8NU1VLZcwA9v8yUsuAB9vwVnie+Qw1o7pU3AGj+NTHZM3Q1Lry5t838FzdcYSDNcf3B+jRfpNz7AYAg7KERdvcMgFzrdRU4f/PPAGCUJMQ9jCK6W7sdiDckgfTrvJmakC+V3QYAtBp0GkU6AuDezpaKSNto8Law0sdDj6rPadpWo9FoNNg6IZUvccH41LEGt0lgsmc3ieZWR1lTyN+a5EFhE2rOO2TImXDk+e8IzQgMQchEbfMEwAUV7xfaAEhgSjvAkOmxmy/oSV2DbNRG1gDMqARz5RqA1n1ZAaicrUR7CWWipvU8t3yvgryoAiLb6HSIQolU66ZQpKDMIi8HYETOR/g9pU1+pZ9mrKXd2Dl5Pv6eSQS0FQDjcuQV31XYqgqsf561SJULYpHYyRsMKyFP9z2AaLKgW18bz1okMiMRibV5lQsANBnyyiUALeknAIpG1hKhWbDFjoBNQbUWAG9TZVOz9BsjuY1UxkEt0eqT+Dbd4JoUGfIulZSMw+irKUGlQvTWXbFIAdspWLkA4KJweMmWyj52kMmfI/sjtyaJQHyma0abAfCREHmlogNoUuPQXzgCiaKysJ7KvSvYPHcQgC0zDmRz6ChEQqkuFilk+7UqLwF4yRNZ8NcAhGdk3niFP9d22hTpbdkXbp75G51h6HMAPhVkGGNeAyDLc1DZoA66SSD+FaSDx5O+qxrnCYHnlNIiL/qwkOwzRWktOADnvHLkKhQprI1xm9m+lsjQpesANF9mHEbzqQMDtd6H4JQp+QBWc55BngfgsyTkkQaWgCsNCUjIo1VFVeDpLUmvy+5xttGQfaYsHfKi/dx3ZDro/2Em1bmENFAsEs/bnhPEee4ZAMdkuR/xp9PnQp3IxDzwvC1xkuM83XcAfEP26yXvMC3TPWpkhq1Z8ZIovS3Znmc0wb8MAGE0MWSNNO7BbbOxnxdtilZsz3HDQ35rknBrvyeVKmI48QA40i+C4mor/jnJ+MFUV6cBIOAUXXvquw8TSZIYm0kx4kCASMlbz2MOQE99Gv8BGKxiAGL7QnEAAAAASUVORK5CYII=';
const S = { token: null, user: null, brand: {}, settings: {}, view: 'dashboard', params: {}, navOpen: false, giliran: 0 };
const EXCO = ['Penolong Bendahari', 'Bendahari', 'Setiausaha', 'Penolong Setiausaha', 'Timbalan Presiden', 'Presiden'];
const ADMIN = EXCO, KEWANGAN = EXCO, DOKUMEN = EXCO, SEMAK = EXCO;
const PERANAN = ['AJK', 'Penolong Bendahari', 'Bendahari', 'Setiausaha', 'Penolong Setiausaha', 'Timbalan Presiden', 'Presiden', 'Juruaudit', 'Jawatankuasa Event', 'Pengurus Kanan'];
const EC = 'Jawatankuasa Event', SM = 'Pengurus Kanan', LP = 'Lumut Port';
const AKAUN = ['Bank', 'Petty Cash'];
const LABEL_BAYARAN = { 'Pendahuluan': 'Advance to member', 'Bayar Pembekal': 'Paid to supplier directly', 'Tuntutan': 'Member claim', 'Pulangan Baki': 'Refund from member' };
const ALIRAN = ['Bendahari', 'Presiden'];
const ALIRAN_B = ['Penolong Bendahari', 'Bendahari', 'Presiden'], PELULUS = ALIRAN_B;
function aliranB(b) { return b && b.akaun === LP ? [SM] : b && b.jenis === 'Barang' ? ALIRAN_B : ALIRAN; }
function lpTag(b) { return b && b.akaun === LP ? '<span class="chip lp">Lumut Port</span>' : ''; }
function lpKat() { return list(S.settings['Kategori Lumut Port']).map(x => { const m = x.split('='); return { nama: m[0].trim(), had: Number(m[1]) || 0 }; }).filter(k => k.nama); }

function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

/* Fail Drive tidak dikongsi dengan link: buka melalui pelayan (semakan akses di pelayan). */
document.addEventListener('click', e => {
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || !/^https:\/\/(drive|docs)\.google\.com\//.test(a.href)) return;
  e.preventDefault(); e.stopPropagation(); bukaFail(a.href);
}, true);

// Gambar yang gagal dimuat dibuang (ganti onerror inline, yang disekat CSP)
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.hasAttribute('data-buang')) t.remove(); }, true);

async function bukaFail(url) {
  const w = window.open('', '_blank');
  try { if (w) w.document.write('<p style="font-family:sans-serif;padding:24px;color:#004E50">Opening file…</p>'); } catch (e) { }
  try {
    const f = await run('Opening file…', () => call('lihatFail', { url }));
    const bin = atob(f.data), arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const u = URL.createObjectURL(new Blob([arr], { type: f.mime || 'application/octet-stream' }));
    if (w) w.location.href = u;
    else { const a = document.createElement('a'); a.href = u; a.download = f.name || 'file'; document.body.appendChild(a); a.click(); a.remove(); }
  } catch (e) { try { if (w) w.close(); } catch (x) { } }
}


/* ==================== APP BRIDGE (fetch to Apps Script) ==================== */
const API = "https://script.google.com/macros/s/AKfycbxCP25NSyU1iheLGYrCTrSPytUlZ1_qkwlIs4VHOeMjYsN0hBEv3s4LH3fuhTtMSyVApA/exec";
const FB_CONFIG = {"apiKey": "AIzaSyD9CNwVdqkGWPeLyossiB8s4mtaX02Y58o", "authDomain": "ksspl-app-667fc.firebaseapp.com", "projectId": "ksspl-app-667fc", "storageBucket": "ksspl-app-667fc.firebasestorage.app", "messagingSenderId": "395508441106", "appId": "1:395508441106:web:b21a27dc2b4926b60fb8cb"};
const VAPID = "BGJRNxPSe8QCSLf_sZJ8CPTMmur178KiDmSSTe2n04lervA6_8-WMrdMZ9WOaYirfMPh_gpoQ-TgeQlBYlxZDlM";
const CACHE_OK = new Set(['branding', 'me', 'settings', 'dashboard', 'rumahAjk', 'rumahEc', 'listTransaksi', 'listBudget', 'getBudget', 'kalendar', 'papan', 'belanja', 'listResit', 'resitBundle', 'listSemakan', 'laporan', 'listPelanggan', 'listDokumen', 'getDokumen', 'sebutBundle']);
const BACA_SAHAJA = new Set(['login', 'lihatFail', 'fotoData', 'cari', 'janaLaporanPdf', 'myTtd', 'appIngat', 'pushDaftar', 'pushBuang', 'logout']);
const BARU = {};
S.tulis = 0;
let Q = [], QT = null, SEGAR_N = 0, RENDER_T = null;

function kunciCache(a, p) { return 'kc:' + a + ':' + JSON.stringify(p || {}); }
function bacaCache(k) { try { const v = localStorage.getItem(k); return v === null ? undefined : JSON.parse(v); } catch (e) { return undefined; } }
function simpanCache(k, d) {
  const v = JSON.stringify(d);
  try { localStorage.setItem(k, v); } catch (e) {
    try { Object.keys(localStorage).filter(x => x.indexOf('kc:') === 0 && x !== 'kc:branding:{}').forEach(x => localStorage.removeItem(x)); localStorage.setItem(k, v); } catch (x) { }
  }
}
function padamCache() { try { Object.keys(localStorage).filter(x => x.indexOf('kc:') === 0 && x.indexOf('kc:branding:') !== 0).forEach(x => localStorage.removeItem(x)); } catch (e) { } }

function hantar(a, p) { return new Promise((res, rej) => { Q.push({ a, p: p || {}, res, rej }); if (!QT) QT = setTimeout(flush, 0); }); }
async function flush() {
  const q = Q; Q = []; QT = null;
  const body = q.length === 1 ? { app: 1, a: q[0].a, t: S.token, p: q[0].p } : { app: 1, t: S.token, batch: q.map(x => ({ a: x.a, p: x.p })) };
  let r;
  try {
    const resp = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', credentials: 'omit' });
    r = await resp.json();
  } catch (e) {
    const m = navigator.onLine === false ? 'No internet connection.' : 'Connection error. Please try again.';
    q.forEach(x => x.rej(new Error(m))); return;
  }
  const outs = q.length === 1 ? [r] : (r && r.ok && Array.isArray(r.batch) ? r.batch : q.map(() => ({ ok: false, error: (r && r.error) || 'Invalid server response.' })));
  q.forEach((x, i) => x.res(outs[i]));
}
function urus(o) {
  if (o && o.ok) return o.data;
  if (o && o.error === 'SESI_TAMAT') { keluarTempatan(); renderLogin('Session expired. Please sign in again.'); throw new Error('Session expired.'); }
  if (o && o.error === 'TUKAR_PIN') { renderTukarPin(); throw new Error('Please set a new PIN first.'); }
  throw new Error((o && o.error) || 'Invalid server response.');
}
function papSegar() { const el = document.getElementById('segar'); if (el) el.classList.toggle('hide', SEGAR_N <= 0); }
function segarLatar(k, a, p, lama) {
  SEGAR_N++; papSegar();
  hantar(a, p).then(o => {
    let d; try { d = urus(o); } catch (e) { return; }
    BARU[k] = Date.now();
    const beza = JSON.stringify(d) !== JSON.stringify(lama);
    simpanCache(k, d);
    if (beza) jadualRender();
  }).catch(() => { }).finally(() => { SEGAR_N--; papSegar(); });
}
function jadualRender() {
  clearTimeout(RENDER_T);
  const view = S.view, params = JSON.stringify(S.params || {});
  RENDER_T = setTimeout(() => {
    if (!S.user || S.view !== view || JSON.stringify(S.params || {}) !== params) return;
    if (document.getElementById('busy') || ($('#modal-root') && $('#modal-root').innerHTML.trim())) return;
    const ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    if (document.querySelector('.ev-sheet:not([hidden]), .ash')) return;
    S.senyap = true;
    const y = window.scrollY;
    Promise.resolve(go(S.view, S.params)).finally(() => { S.senyap = false; window.scrollTo(0, y); });
  }, 80);
}
async function call(action, payload) {
  payload = payload || {};
  const boleh = CACHE_OK.has(action) && (S.token || action === 'branding') && Date.now() - S.tulis > 20000;
  if (boleh) {
    const k = kunciCache(action, payload), lama = bacaCache(k);
    if (lama !== undefined) {
      if (!(Date.now() - (BARU[k] || 0) < 15000)) segarLatar(k, action, payload, lama);
      return lama;
    }
  }
  const d = urus(await hantar(action, payload));
  if (CACHE_OK.has(action)) { const k = kunciCache(action, payload); simpanCache(k, d); BARU[k] = Date.now(); }
  else if (!BACA_SAHAJA.has(action)) S.tulis = Date.now();
  return d;
}
function keluarTempatan() { padamCache(); S.token = null; S.user = null; store('ksspl_token', null); }

/* ---------- notifications ---------- */
function pushSokong() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
function standalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function iOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function pushAktif() { return pushSokong() && Notification.permission === 'granted' && !!store('ksspl_fcm'); }
function skrip(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load notifications. Check your internet.')); document.head.appendChild(s); }); }
let FB_MUAT = null;
function muatFirebase() {
  if (!FB_MUAT) FB_MUAT = (async () => {
    await skrip('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js'); await skrip('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    if (!firebase.apps.length) firebase.initializeApp(FB_CONFIG);
    const m = firebase.messaging();
    m.onMessage(p => { const d = (p && (p.data || p.notification)) || {}; if (d.title) toast(d.title + (d.body ? ': ' + d.body : '')); jadualRender(); });
    return m;
  })().catch(e => { FB_MUAT = null; throw e; });
  return FB_MUAT;
}
async function pushDaftarPeranti() {
  const reg = await navigator.serviceWorker.ready;
  const m = await muatFirebase();
  const tok = await m.getToken({ vapidKey: VAPID, serviceWorkerRegistration: reg });
  if (!tok) throw new Error('Notifications are blocked on this phone.');
  await call('pushDaftar', { fcm: tok });
  store('ksspl_fcm', tok);
}
async function mintaPush() {
  if (!pushSokong()) return toast('This phone or browser cannot show notifications. Email still works.', true);
  if (iOS() && !standalone()) return toast('On iPhone: tap Share, Add to Home Screen, then open KSSPL from the icon and turn on notifications there.', true);
  const p = await Notification.requestPermission();
  if (p !== 'granted') return toast('Notifications are off. You can turn them on later in your phone settings.', true);
  try { await run('Turning on notifications…', () => pushDaftarPeranti()); } catch (e) { return; }
  toast('Notifications are on.'); go(S.view, S.params);
}
function pushSenyap() { if (pushSokong() && Notification.permission === 'granted' && S.token) pushDaftarPeranti().catch(() => { }); }
function kadPush() {
  if (!pushSokong() || pushAktif() || store('ksspl_push_tolak') === '1' || Notification.permission === 'denied') return '';
  return '<section class="card pushcard"><div class="t"><h2 style="margin:0 0 4px">Get notified</h2><p class="small muted" style="margin:0">Requests waiting for you, event money sent to you and receipts to check. No amounts are shown.</p></div>' +
    '<div class="row"><button class="btn coral" data-act="push-on">Turn on</button><button class="btn ghost sm" data-act="push-tolak">Not now</button></div></section>';
}
if ('serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { }); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.user && S.token) jadualRenderSegar(); });
function jadualRenderSegar() { Object.keys(BARU).forEach(k => { BARU[k] = 0; }); jadualRender(); }

/* ==================== UTIL ==================== */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function money(n) { return (Number(n) || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function rm(n) { return 'RM ' + money(n); }
function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function fmtDate(s) {
  if (!s) return '-';
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/); if (!m) return esc(s);
  const b = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return Number(m[3]) + ' ' + b[Number(m[2]) - 1] + ' ' + m[1];
}
function initials(n) { return String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0].toUpperCase()).join(''); }
function can(roles) { return S.user && roles.indexOf(S.user.jawatan) >= 0; }
function audit() { return S.user && S.user.jawatan === 'Juruaudit'; }
function ajk() { return S.user && S.user.jawatan === 'AJK'; }
function ec() { return S.user && S.user.jawatan === EC; }
function sm() { return S.user && S.user.jawatan === SM; }
function lpOnly() { return ec() || sm(); }
function home() { return lpOnly() ? 'rumahEc' : ajk() ? 'rumah' : 'dashboard'; }
function prevMonth() { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return ymd(d).slice(0, 7); }
function namaBulan(ym) { const b = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; const m = String(ym).split('-'); return b[Number(m[1]) - 1] + ' ' + m[0]; }
function F(form) { return new Proxy(form, { get(t, k) { if (typeof k === 'string' && t.elements) { const el = t.elements.namedItem(k); if (el) return el; } const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); }
function list(s) { return String(s || '').split(',').map(x => x.trim()).filter(Boolean); }
function opts(arr, sel, lab) { return arr.map(x => '<option value="' + esc(x) + '"' + (x === sel ? ' selected' : '') + '>' + esc(lab ? lab(x) : x) + '</option>').join(''); }
const ROLE_EN = { 'AJK': 'Member', 'Penolong Bendahari': 'Asst. Treasurer', 'Bendahari': 'Treasurer', 'Setiausaha': 'Secretary', 'Penolong Setiausaha': 'Asst. Secretary', 'Timbalan Presiden': 'Vice President', 'Presiden': 'President', 'Juruaudit': 'Auditor', 'Pemohon': 'Applicant', 'Jawatankuasa Event': 'Event committee', 'Pengurus Kanan': 'Senior Manager' };
const STATUS_EN = { 'Diluluskan': 'Approved', 'Ditolak': 'Rejected', 'Perlu Pinda': 'Changes requested', 'Selesai': 'Closed', 'Draf': 'Draft', 'Dihantar': 'Sent', 'Diterima': 'Accepted', 'Dibayar': 'Paid', 'Batal': 'Cancelled', 'Dikeluarkan': 'Issued', 'Sepadan': 'Matched', 'Tidak Sepadan': 'Not matched', 'Tertunggak': 'Overdue', 'Menunggu': 'Waiting', 'Menunggu: lebihan belanja': 'Waiting: overspend', 'Masuk': 'Income', 'Keluar': 'Expense' };
const ACT_EN = { 'Hantar': 'Submitted', 'Hantar semula': 'Resubmitted', 'Lulus': 'Approved', 'Tolak': 'Rejected', 'Minta pinda': 'Changes requested', 'Mohon lebihan': 'Overspend requested', 'Lulus lebihan': 'Overspend approved', 'Tolak lebihan': 'Overspend rejected', 'Semak': 'Reviewed', 'Sokong': 'Recommended', 'Terima barang': 'Goods received', 'Pilih vendor': 'Vendor selected' };
function roleEn(r) { return ROLE_EN[r] || r || ''; }
function statusEn(s) { s = String(s == null ? '' : s); if (STATUS_EN[s]) return STATUS_EN[s]; const m = s.match(/^Menunggu (.+)$/); return m ? 'Waiting: ' + roleEn(m[1]) : s; }
function actEn(a) { return ACT_EN[a] || a || ''; }
const SET_EN = { 'Kategori Lumut Port': 'Corp Comm categories (Name=yearly RM, comma between)', 'Wakil Senior Manager': 'Senior Manager proxy (one email: records the Money trail for the Senior Manager)', 'Nama Kelab': 'Club name', 'Singkatan': 'Short name', 'Tagline': 'Tagline', 'Penggal': 'Term', 'No Pendaftaran': 'Registration no.', 'Alamat': 'Address', 'Emel Kelab': 'Club email', 'Telefon': 'Phone', 'Nama Bank': 'Bank name', 'No Akaun Bank': 'Bank account no.', 'Nama Pemegang Akaun': 'Account holder name', 'Terma Bayaran (hari)': 'Payment terms (days)', 'Baki Awal Bank': 'Opening balance: Bank', 'Baki Awal Petty Cash': 'Opening balance: Petty Cash', 'Tarikh Baki Awal': 'Opening balance date', 'Kategori Masuk': 'Income categories', 'Kategori Keluar': 'Expense categories', 'Unit Sukan': 'Sports units', 'Emel Notifikasi': 'Email notifications', 'Telegram Bot Token': 'Telegram bot token', 'Telegram Chat ID': 'Telegram chat ID', 'Kongsi Fail Dengan Link': 'Share files by link' };
function setEn(k) { return SET_EN[k] || k; }

function toast(msg, err) {
  const el = document.createElement('div'); el.className = 'toast' + (err ? ' err' : ''); el.textContent = msg;
  $('#toast-root').innerHTML = ''; $('#toast-root').appendChild(el);
  setTimeout(() => el.remove(), err ? 6000 : 3500);
}
function busy(msg) {
  const el = document.createElement('div'); el.className = 'busy'; el.id = 'busy';
  el.innerHTML = '<div class="spin" style="margin:0 0 10px"></div><div id="busy-msg">' + esc(msg || 'Working…') + '</div>';
  document.body.appendChild(el);
  return { set: t => { const m = $('#busy-msg'); if (m) m.textContent = t; }, done: () => el.remove() };
}
async function run(msg, fn) {
  const b = busy(msg);
  try { return await fn(b); } catch (e) { toast(e.message, true); throw e; } finally { b.done(); }
}

let MODAL_OK = null, MODAL_CANCEL = null;
function modal(title, body, opt) {
  opt = opt || {};
  if (MODAL_CANCEL) { const c = MODAL_CANCEL; MODAL_CANCEL = null; c(); }
  MODAL_OK = opt.onOk || null;
  MODAL_CANCEL = opt.onCancel || null;
  $('#modal-root').innerHTML = '<div class="modal-bg" data-act="modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
    '<div class="row between"><h2>' + esc(title) + '</h2><button class="btn ghost sm" data-act="modal-close" aria-label="Close">✕</button></div>' +
    '<div id="modal-body">' + body + '</div>' +
    (opt.onOk ? '<div class="row" style="justify-content:flex-end"><button class="btn out" data-act="modal-close">Cancel</button>' +
      '<button class="btn ' + (opt.danger ? 'danger' : '') + '" data-act="modal-ok">' + esc(opt.okText || 'OK') + '</button></div>' : '') +
    '</div></div>';
  const f = $('#modal-body input:not([type=hidden]), #modal-body select, #modal-body textarea'); if (f) f.focus();
}
/** Dialog Ya/Tidak; pulangkan Promise<boolean>. */
function confirmModal(title, html, okText) {
  return new Promise(res => modal(title, '<p style="margin:0 0 12px">' + html + '</p>', { okText: okText || 'OK', onOk: () => { MODAL_CANCEL = null; closeModal(); res(true); }, onCancel: () => res(false) }));
}
function closeModal() {
  $('#modal-root').innerHTML = ''; MODAL_OK = null;
  const c = MODAL_CANCEL; MODAL_CANCEL = null; if (c) c();
}
function promptBox(title, label, okText) {
  return new Promise(res => {
    modal(title, '<div class="form"><div class="f"><label for="pb-x">' + esc(label) + '</label><textarea id="pb-x" rows="2" maxlength="200"></textarea></div></div>', { okText: okText || 'OK', danger: true, onOk: () => { const v = ($('#pb-x') || {}).value || ''; if (!v.trim()) { toast('Please write a reason.', true); return false; } MODAL_CANCEL = null; closeModal(); res(v.trim()); }, onCancel: () => res('') });
    setTimeout(() => { const t = $('#pb-x'); if (t) t.focus(); }, 30);
  });
}
function confirmBox(title, text, okText, danger) {
  return new Promise(res => {
    modal(title, '<p style="margin:0;line-height:1.5">' + text + '</p>', {
      okText: okText || 'Yes', danger: danger,
      onOk: () => { MODAL_CANCEL = null; closeModal(); res(true); },
      onCancel: () => res(false)
    });
  });
}

/* ==================== FILES ==================== */
function readAsDataURL(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Could not read the file.')); r.readAsDataURL(file); }); }
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Could not read the image.')); i.src = src; }); }
async function prepFile(file, opt) {
  opt = opt || {};
  if (!file) return null;
  const isImg = /^image\//.test(file.type), isPdf = file.type === 'application/pdf';
  if (!isImg && !isPdf) throw new Error('File "' + file.name + '" is not a JPG, PNG or PDF.');
  if (isPdf) {
    if (file.size > 10 * 1024 * 1024) throw new Error('PDF "' + file.name + '" is over 10MB.');
    return { name: file.name, mime: 'application/pdf', data: (await readAsDataURL(file)).split(',')[1] };
  }
  const img = await loadImg(await readAsDataURL(file));
  const max = opt.max || 1600, sc = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
  const ctx = c.getContext('2d');
  const png = opt.keepPng && file.type === 'image/png';
  if (!png) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const url = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.82);
  return { name: file.name.replace(/\.\w+$/, '') + (png ? '.png' : '.jpg'), mime: png ? 'image/png' : 'image/jpeg', data: url.split(',')[1] };
}

/* ==================== ICONS ==================== */
const I = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="5" height="18" rx="1"/><rect x="10" y="3" width="5" height="12" rx="1"/><rect x="17" y="3" width="4" height="8" rx="1"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  dash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
  budget: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 18v-6M9 15h6"/></svg>',
  lulus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  resit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 1V2l-1 1-3-2-3 2-3-2-3 2-3-2z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  dok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6M15 16h2"/></svg>',
  akaun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
  set: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
  out: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  cam: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/></svg>',
  lapor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 17v-3M12 17v-6M16 17v-4"/></svg>'
};

/* ==================== BOOT & LOGIN ==================== */
async function boot() {
  try { if (store('ksspl_dark') === '1') document.body.classList.add('dark'); } catch (e) { }
  try { S.brand = await call('branding'); } catch (e) { S.brand = {}; }
  if (!document.getElementById('segar')) { const sg = document.createElement('div'); sg.id = 'segar'; sg.className = 'segar hide'; sg.setAttribute('role', 'status'); sg.textContent = 'Showing your last data · updating…'; document.body.appendChild(sg); }
  S.token = store('ksspl_token');
  if (S.token) {
    try { S.user = await call('me'); if (S.user.tukarPin) { renderTukarPin(); return; } S.settings = await call('settings'); renderShell(); go(home()); pushSenyap(); return; }
    catch (e) { S.token = null; store('ksspl_token', null); }
  }
  renderLogin();
}

function logoHtml(cls) {
  return S.brand.logo ? '<img class="' + cls + '" src="' + S.brand.logo + '" alt="Logo ' + esc(S.brand.namaKelab) + '">'
    : '<div class="' + cls + ' ph" style="display:flex;align-items:center;justify-content:center;color:#004E50;font-weight:800">' + esc(S.brand.singkatan || 'KSSPL') + '</div>';
}
function taglineHtml() {
  return S.brand.taglineImg ? '<img src="' + S.brand.taglineImg + '" alt="' + esc(S.brand.tagline) + '">'
    : '<div class="txt">' + esc(S.brand.tagline || 'More than Sports!') + '</div>';
}

function renderLogin(msg) {
  closeModal();
  $('#app').innerHTML = '<div class="login"><div class="box">' + logoHtml('logo') +
    '<div><img src="' + WORDMARK + '" alt="' + esc(S.brand.singkatan || 'KSSPL') + '" style="height:46px;width:auto;display:block;margin:0 auto">' +
    '<div style="color:#C9DADA;font-size:14px;margin-top:4px">' + esc(S.brand.namaKelab || 'Club Portal') + '</div></div>' +
    '<form class="card form" data-form="login">' +
    '<h2>Sign in to the portal</h2>' + (msg ? '<div class="note warn">' + esc(msg) + '</div>' : '') +
    '<div class="f"><label for="l-emel">Email</label><input id="l-emel" name="emel" type="email" autocomplete="username" required value="' + esc(store('ksspl_emel') || '') + '"></div>' +
    '<div class="f"><label for="l-pin">PIN</label><input id="l-pin" name="pin" type="password" inputmode="numeric" autocomplete="current-password" required></div>' +
    '<button class="btn coral block" type="submit">Sign in</button>' +
    '<button type="button" class="btn ghost sm" data-act="lupa-pin">Forgot PIN?</button></form>' +
    '<div class="hero" style="padding:0;background:none;justify-content:center"><div class="tag">' + taglineHtml() + '</div></div></div></div>';
}

async function doLogin(form) {
  const emel = form.emel.value.trim(), pin = form.pin.value.trim();
  await run('Signing in…', async () => {
    const r = await call('login', { emel, pin });
    S.token = r.token; S.user = r.user; store('ksspl_token', r.token); store('ksspl_emel', emel);
    try { await call('appIngat', { token: r.token }); } catch (e) { }
    if (!S.user.tukarPin) S.settings = await call('settings');
  });
  if (S.user.tukarPin) return renderTukarPin();
  renderShell(); go(home()); pushSenyap();
}

/* PIN baru wajib: PIN sementara, PIN direset admin, atau peraturan PIN baru (6–8 digit). */
const PIN_HINT = '6 to 8 digits. Not easy to guess (no 123456, 111111 or your old PIN).';
function renderTukarPin(msg) {
  closeModal();
  $('#app').innerHTML = '<div class="login"><div class="box">' + logoHtml('logo') +
    '<div><img src="' + WORDMARK + '" alt="' + esc(S.brand.singkatan || 'KSSPL') + '" style="height:46px;width:auto;display:block;margin:0 auto"></div>' +
    '<form class="card form" data-form="pin-wajib">' +
    '<h2>Set your own PIN</h2><p class="small muted" style="margin:0">' + esc(S.user && S.user.nama ? 'Hi ' + S.user.nama + '. ' : '') + 'Before you continue, choose a new PIN that only you know.</p>' +
    (msg ? '<div class="note warn">' + esc(msg) + '</div>' : '') +
    '<div class="f"><label for="tp-l">Current PIN</label><input id="tp-l" name="lama" type="password" inputmode="numeric" autocomplete="current-password" required></div>' +
    '<div class="f"><label for="tp-b">New PIN</label><input id="tp-b" name="baru" type="password" inputmode="numeric" autocomplete="new-password" pattern="\\d{6,8}" required><span class="xs muted">' + PIN_HINT + '</span></div>' +
    '<div class="f"><label for="tp-c">New PIN again</label><input id="tp-c" name="ulang" type="password" inputmode="numeric" autocomplete="new-password" pattern="\\d{6,8}" required></div>' +
    '<button class="btn coral block" type="submit">Save new PIN</button>' +
    '<button type="button" class="btn ghost sm" data-act="logout">Sign out</button></form></div></div>';
}

async function simpanPinWajib(f) {
  if (f.baru.value !== f.ulang.value) return renderTukarPin('The two new PINs do not match.');
  try {
    await run('Saving PIN…', () => call('changePin', { lama: f.lama.value, baru: f.baru.value }));
  } catch (e) { return renderTukarPin(e.message); }
  S.user.tukarPin = false;
  try { S.settings = await call('settings'); } catch (e) { }
  toast('PIN saved.'); renderShell(); go(home());
}

async function logout() {
  await run('Signing out…', async () => {
    const f = store('ksspl_fcm');
    if (f) { try { await call('pushBuang', { fcm: f }); } catch (e) { } }
    try { await call('logout', { token: S.token }); } catch (e) { }
  }).catch(() => { });
  keluarTempatan(); renderLogin('Signed out. Money and receipt data saved on this phone has been cleared.');
}

/* ==================== SHELL & NAV ==================== */
function navItems() {
  if (lpOnly()) return [['rumahEc', 'Lumut Port events', I.home]].concat(ec() ? [['budgetBaru', 'Request Budget', I.budget]] : []).concat([['kalendar', 'Event Calendar', I.cal], ['tetapan', 'Profile & PIN', I.set]]);
  if (ajk()) return [['rumah', 'Home', I.home], ['budgetBaru', 'Request Budget', I.budget], ['budget', 'My Requests', I.lulus], ['kalendar', 'Event Calendar', I.cal], ['resit', 'Event Receipts', I.resit], ['belanja', 'Club Spending', I.akaun], ['tetapan', 'Profile & PIN', I.set]];
  const n = [['dashboard', 'Dashboard', I.dash]];
  if (!audit()) n.push(['budgetBaru', 'Request Budget', I.budget]);
  n.push(['papan', 'Request Board', I.board], ['kalendar', 'Event Calendar', I.cal], ['resit', 'Receipts & Payments', I.resit], ['transaksi', 'Accounts & Transactions', I.akaun]);
  if (can(SEMAK) || audit()) n.push(['semakan', 'Bank Reconciliation', I.bank]);
  n.push(['laporan', 'Reports & AGM', I.lapor]);
  if (can(DOKUMEN) || S.user.jawatan === 'Presiden' || audit()) n.push(['dokumen', 'Quotations & Invoices', I.dok]);
  n.push(['tetapan', 'Settings', I.set]);
  return n;
}

function renderShell() {
  $('#app').innerHTML = '<div class="shell has-tab"><div class="scrim hide" data-act="nav-close"></div>' +
    '<aside class="side" id="side" aria-label="Menu utama">' +
    '<div class="brand">' + logoHtml('') + '<div><img class="wm" src="' + WORDMARK + '" alt="' + esc(S.brand.singkatan || 'KSSPL') + '"><small>Club Portal</small></div></div>' +
    '<nav class="nav" id="nav"></nav>' +
    '<div class="me"><div class="avatar">' + esc(initials(S.user.nama)) + '</div><div class="t"><b>' + esc(S.user.nama) + '</b><small>' + esc(roleEn(S.user.jawatan)) + '</small></div>' +
    '<button data-act="dark" aria-label="Dark mode" title="Dark mode">' + I.moon + '</button><button data-act="logout" aria-label="Sign out" title="Sign out">' + I.out + '</button></div></aside>' +
    '<main><div class="topbar"><button data-act="nav-open" aria-label="Open menu">' + I.menu + '</button><img class="wm" src="' + WORDMARK + '" alt="' + esc(S.brand.singkatan || 'KSSPL') + '">' +
    '<span class="row" style="gap:2px;flex-wrap:nowrap">' + (lpOnly() ? '' : '<button data-act="cari" aria-label="Search">' + I.search + '</button>') + '<button class="av-btn" data-act="nav-open" aria-label="Profile and menu">' + esc(initials(S.user.nama)) + '</button></span></div><div class="wrap" id="view"></div></main>' +
    '<nav class="tabbar" id="tabbar" aria-label="Main menu"></nav>' + '</div>';
  renderNav();
}

function renderNav() {
  const nav = $('#nav'); if (!nav) return;
  const active = lpOnly() ? ({ resitDetail: 'rumahEc', budgetDetail: 'rumahEc' }[S.view] || S.view) : { budgetDetail: ajk() ? 'budget' : 'papan', kelulusan: 'papan', budget: ajk() ? 'budget' : 'papan', resitDetail: 'resit', dokumenDetail: 'dokumen', dokumenForm: 'dokumen' }[S.view] || S.view;
  const badge = { papan: S.giliran, resit: S.badgeResit };
  nav.innerHTML = navItems().map(([k, label, ic]) => '<button data-act="go" data-v="' + k + '" class="' + (active === k ? 'on' : '') + '">' + ic + label +
    (badge[k] ? '<span class="badge">' + badge[k] + '</span>' : '') + '</button>').join('');
  const tb = $('#tabbar');
  const tabs = lpOnly() ? [['rumahEc', 'Home', I.home]].concat(ec() ? [['budgetBaru', 'Request', I.budget]] : []).concat([['kalendar', 'Calendar', I.cal], ['tetapan', 'Profile', I.user]])
    : ajk() ? [['rumah', 'Home', I.home], ['budget', 'Requests', I.lulus], ['resit', 'Receipts', I.resit]]
    : [['dashboard', 'Home', I.dash], ['papan', 'Requests', I.board], ['resit', 'Receipts', I.resit]];
  if (lpOnly()) tabs.splice(1, tabs.length - 1, ['kalendar', 'Calendar', I.cal]);
  if (plusPilihan().length) tabs.splice(lpOnly() ? 1 : 2, 0, ['__plus', 'New', '']);
  tabs.push(['__more', 'More', I.menu]);
  if (tb) tb.innerHTML = tabs.map(([k, l, ic]) => k === '__plus' ? '<button class="tb-plus" data-act="tb-plus" aria-label="New request or receipt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>' : k === '__more' ? '<button data-act="nav-open" aria-label="More">' + ic + '<span>' + l + '</span></button>'
    : '<button data-act="go" data-v="' + k + '" class="' + (active === k ? 'on' : '') + '"' + (active === k ? ' aria-current="page"' : '') + '>' + ic + (badge[k] ? '<i class="tb-badge">' + badge[k] + '</i>' : '') + '<span>' + l + '</span></button>').join('');
}

function plusPilihan() {
  const o = [];
  if ((lpOnly() && ec()) || (!lpOnly() && !audit())) o.push(['budgetBaru', 'Request a budget', 'Program or buying items', I.budget]);
  if (!lpOnly() || ec()) o.push(['resit', 'Add a receipt', 'Pick the event, then snap it', I.resit]);
  return o;
}
function bukaPlus() {
  tutupSheet();
  const w = document.createElement('div'); w.className = 'ash';
  w.innerHTML = '<div class="ash-bg" data-act="sheet-close"></div><div class="ash-p" role="dialog" aria-label="Create new"><i class="ash-g" aria-hidden="true"></i><h3>Create new</h3>' +
    plusPilihan().map(([v, t, d, ic]) => '<button class="ash-o" data-act="sheet-go" data-v="' + v + '"><span class="ic">' + ic + '</span><span><b>' + t + '</b><small>' + d + '</small></span></button>').join('') + '</div>';
  document.body.appendChild(w);
  requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on')));
}
function tutupSheet() {
  document.querySelectorAll('.ash').forEach(w => { w.classList.remove('on'); setTimeout(() => w.remove(), 260); });
}
function setNav(open) {
  S.navOpen = open;
  const side = $('#side'), scrim = $('.scrim');
  if (side) side.classList.toggle('open', open);
  if (scrim) scrim.classList.toggle('hide', !open);
}

async function go(view, params) {
  S.view = view; S.params = params || {}; setNav(false); renderNav();
  const v = $('#view'); if (!v) return;
  if (!S.senyap) { v.innerHTML = '<div class="spin"></div>'; window.scrollTo(0, 0); }
  try {
    if (S.senyap) { const t = document.createElement('div'); await VIEWS[view](t, S.params); v.innerHTML = ''; while (t.firstChild) v.appendChild(t.firstChild); }
    else { await VIEWS[view](v, S.params); v.classList.remove('fade'); void v.offsetWidth; v.classList.add('fade'); }
    if (view === home()) { const kp = kadPush(); if (kp) v.insertAdjacentHTML('afterbegin', kp); }
  }
  catch (e) { v.innerHTML = '<div class="card empty">' + esc(e.message) + '<br><br><button class="btn out" data-act="go" data-v="' + home() + '">Back</button></div>'; }
}

function head(title, sub, actions) {
  return '<div class="row between"><div>' + (sub ? '<p class="small muted" style="margin:0 0 4px">' + sub + '</p>' : '') + '<h1>' + esc(title) + '</h1></div>' +
    (actions ? '<div class="row">' + actions + '</div>' : '') + '</div>';
}

function statusPill(s) {
  const c = /^Menunggu/.test(s) ? 'wait' : /Tidak|Ditolak|Batal|Pinda|Tertunggak|Inactive/.test(s) ? 'no' : /Diluluskan|Selesai|Dibayar|Diterima|Dikeluarkan|Sepadan|Aktif|Active/.test(s) ? 'ok' : 'grey';
  return '<span class="pill ' + c + '">' + esc(statusEn(s)) + '</span>';
}

function stepBars(b) {
  return '<div class="steps">' + aliranB(b).map((r, i) => {
    let c = '';
    if (b.status === 'Diluluskan' || b.status === 'Selesai' || i < b.langkah) c = 'done';
    else if (i === b.langkah && /^Menunggu/.test(b.status)) c = 'cur';
    return '<span class="' + c + '"></span>';
  }).join('') + '</div>';
}

/* ==================== VIEWS ==================== */
const VIEWS = {};

VIEWS.dashboard = async (v) => {
  const d = await call('dashboard'); const x = d.v3;
  S.giliran = d.giliran; S.badgeResit = x.sahkan.length; renderNav();
  const sw = d.lp ? akaunSwitch(S.dashAkaun) : '';
  if (d.lp && S.dashAkaun === LP) { v.innerHTML = head('Dashboard', 'Lumut Port events · Corporate Comm &amp; CSR', sw) + lpPanel(d.lp); return; }
  const max = Math.max(1, ...d.siri.map(m => Math.max(m.masuk, m.keluar)));
  const now = new Date(); const jam = now.getHours();
  const salam = jam < 12 ? 'Good morning' : jam < 19 ? 'Good afternoon' : 'Good evening';
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const semOk = d.semakan.ada && d.semakan.status === 'Sepadan';
  const tile = (n, t, sub, act) => '<button class="tile' + (n ? '' : ' ok') + '" ' + act + '><span class="n">' + n + '</span><span><b style="font-size:14px">' + t + '</b><br><span class="xs muted">' + sub + '</span></span></button>';
  const katMax = Math.max(1, ...x.kategori.map(k => k.amaun));
  const hari = t => Math.round((new Date(t + 'T00:00:00') - new Date(ymd() + 'T00:00:00')) / 86400000);
  v.innerHTML = head(salam + ', ' + S.user.nama.split(' ')[0], esc(today), sw +
    '<button class="btn out" data-act="cari" title="Search ( / )">' + I.search + ' Search <kbd style="font-size:11px;border:1px solid var(--line);border-radius:4px;padding:0 5px">/</kbd></button>' + (audit() ? '' : '<button class="btn coral" data-act="go" data-v="budgetBaru">+ Request Budget</button>')) +
    '<section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row between"><h2>Needs your action</h2><span class="chip ' + ((x.lulus + x.sahkan.length + x.lewat.length + (semOk ? 0 : 1)) ? 'no' : 'ok') + '">' + (x.lulus + x.sahkan.length + x.lewat.length + (semOk ? 0 : 1)) + '</span></div><div class="tiles">' +
    tile(x.lulus, 'Budgets to approve', x.lulusLama ? x.lulusLama + ' waiting &gt; 3 days' : 'Your turn', 'data-act="go" data-v="kelulusan"') +
    tile(x.sahkan.length, 'Receipts to verify', x.sahkan.length ? esc(x.sahkan.slice(0, 2).join(', ')) : 'All clear', 'data-act="go" data-v="resit"') +
    tile(x.lewat.length, 'Receipts 14+ days late', x.lewat.length ? esc(x.lewat[0].pemohon + ' · ' + (x.lewat[0].unit || x.lewat[0].aktiviti)) : 'None', 'data-act="go" data-v="papan"') +
    tile(semOk ? 0 : 1, 'Bank reconciliation', semOk ? namaBulan(d.semakan.bulan) + ' matched' : namaBulan(d.semakan.bulan) + ' not yet reconciled', 'data-act="go" data-v="semakan"') + '</div></section>' +
    '<div class="cols"><section class="hero" style="flex:3 1 420px"><div><div class="lbl">Current account balance</div><div class="big">' + rm(d.baki) + '</div>' +
    '<div class="row small" style="color:#C9DADA;margin-top:10px;gap:18px"><span>Bank <b style="color:#fff">' + rm(d.bakiAkaun['Bank']) + '</b></span><span>Petty Cash <b style="color:#fff">' + rm(d.bakiAkaun['Petty Cash']) + '</b></span></div></div><div class="tag">' + taglineHtml() + '</div></section>' +
    '<section class="safe" style="flex:2 1 280px"><h2>Safe-to-spend balance</h2>' +
    '<div class="ln"><span>Current balance</span><b>' + rm(x.selamat.semasa) + '</b></div><div class="ln"><span>− Approved budgets not yet paid</span><b class="amt-out">' + rm(x.selamat.belumBayar) + '</b></div>' +
    '<div class="ln"><span>+ Invoices not yet collected</span><b class="amt-in">' + rm(x.selamat.invois) + '</b></div><div class="ln pj"><span>Projected</span><span class="display" style="font-size:24px">' + rm(x.selamat.unjuran) + '</span></div></section></div>' +
    '<div class="cols"><section class="card" style="flex:2 1 300px;display:flex;flex-direction:column;gap:6px"><div class="row between"><h2>Upcoming events</h2><button class="btn ghost sm" data-act="go" data-v="kalendar">Calendar</button></div>' +
    (x.akan.length ? x.akan.map(e => '<button class="upc" data-act="go" data-v="' + (e.kelab ? 'kalendar' : 'budgetDetail') + '"' + (e.kelab ? ' data-ym="' + e.tarikh.slice(0, 7) + '"' : ' data-id="' + esc(e.id) + '"') + '><span class="ic' + (e.kelab ? ' club' : '') + '" style="background:' + warnaUnit(e.unit) + ';--u:' + warnaUnit(e.unit) + '">' + esc((e.unit || '?').slice(0, 2).toUpperCase()) + '</span><div style="flex:1;display:flex;flex-direction:column"><b style="font-size:14px">' + esc(e.aktiviti) + '</b><span class="xs muted">' + new Date(e.tarikh + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + '</span></div><span class="xs" style="color:' + (hari(e.tarikh) <= 7 ? 'var(--red)' : 'var(--muted)') + ';font-weight:700">' + (hari(e.tarikh) < 0 ? 'on now' : hari(e.tarikh) === 0 ? 'today' : hari(e.tarikh) === 1 ? 'tomorrow' : 'in ' + hari(e.tarikh) + ' days') + '</span></button>').join('') : '<div class="small muted">No upcoming events.</div>') + '</section>' +
    '<section class="card" style="flex:3 1 420px;display:flex;flex-direction:column;gap:14px">' +
    '<div class="row between"><div><h2>Income vs Expenses</h2>' + (x.belanjaVsLepas !== null ? '<span class="xs muted">Spending ' + (x.belanjaVsLepas >= 0 ? '+' : '') + x.belanjaVsLepas + '% vs ' + (now.getFullYear() - 1) + '</span>' : '') + '</div><div class="legend"><span><i style="background:var(--teal)"></i>Income</span><span><i style="background:var(--coral)"></i>Expenses</span></div></div>' +
    '<div class="chart" role="img" aria-label="Income and expenses, six months">' + d.siri.map(m =>
      '<div class="m"><div class="b" style="height:' + (m.masuk / max * 100) + '%" title="Income ' + rm(m.masuk) + '"></div><div class="b k" style="height:' + (Math.max(0, m.keluar) / max * 100) + '%" title="Expenses ' + rm(m.keluar) + '"></div></div>').join('') + '</div>' +
    '<div class="chart-l">' + d.siri.map(m => '<span>' + m.label + '</span>').join('') + '</div></section></div>' +
    '<div class="cols"><section class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px"><h2>Spending by category</h2><div class="hbar">' +
    (x.kategori.length ? x.kategori.slice(0, 7).map(k => '<button data-act="go" data-v="transaksi" data-q="' + esc(k.nama) + '"><span class="row between small"><span>' + esc(k.nama === 'Lain-lain' ? 'Others' : k.nama) + '</span><b>' + rm(k.amaun) + '</b></span><span class="tr"><i style="width:' + (k.amaun / katMax * 100) + '%"></i></span></button>').join('') : '<span class="small muted">No spending this year yet.</span>') +
    '</div><span class="xs muted">Tap a category to see its transactions.</span></section>' +
    '<section class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:10px"><div class="row between"><h2>Request status</h2><button class="btn ghost sm" data-act="go" data-v="papan">Full board</button></div>' +
    (x.status.length ? x.status.map(b => '<button class="list-item" data-act="go" data-v="budgetDetail" data-id="' + esc(b.id) + '"><div class="row between" style="gap:8px"><b style="font-size:14px">' + esc(b.aktiviti) + '</b><b style="font-size:14px;color:var(--teal)">' + rm(b.jumlah) + '</b></div><span class="xs muted">' + esc(statusEn(b.status)) + ' · ' + (b.hari ? b.hari + (b.hari === 1 ? ' day' : ' days') : 'today') + '</span></button>').join('') : '<div class="small muted">Nothing waiting.</div>') + '</section>' +
    '<section class="card" style="flex:1 1 300px;display:flex;flex-direction:column"><h2 style="margin-bottom:6px">Recent activity</h2>' +
    (x.aktiviti.length ? x.aktiviti.map(a => '<div class="act"><div class="avatar">' + esc(initials(a.nama)) + '</div><div style="min-width:0"><b>' + esc(a.nama) + '</b> <span class="muted">' + esc(a.tindakan.replace(/^(Lulus lebihan|Tolak lebihan|Lulus|Tolak|Minta pinda)/, m => ({ 'Lulus lebihan': 'Approved overspend', 'Tolak lebihan': 'Rejected overspend', 'Lulus': 'Approved', 'Tolak': 'Rejected', 'Minta pinda': 'Requested changes' })[m]).toLowerCase()) + '</span><div class="xs muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(a.butiran) + '</div><div class="xs muted">' + esc(a.masa.slice(0, 16).replace('T', ' ')) + '</div></div></div>').join('') : '<div class="small muted">No activity yet.</div>') + '</section></div>' +
    '<section class="card"><div class="row between" style="margin-bottom:8px"><h2>Recent transactions</h2><button class="btn ghost sm" data-act="go" data-v="transaksi">View all</button></div>' +
    txTable(d.terbaru, false) + '</section>';
};

/* ---------- Request Board (kanban) ---------- */
VIEWS.papan = async (v) => {
  const rows = await call('papan');
  const COL = [['PenBendahari', 'Waiting: Asst. Treasurer'], ['Bendahari', 'Waiting: Treasurer'], ['Presiden', 'Waiting: President / Senior Manager'], ['Resit', 'Approved · receipts open'], ['Semak', 'Submitted · to verify'], ['Selesai', 'Closed']];
  const units = [...new Set(rows.map(r => r.unit).filter(Boolean))];
  const f = S.params.unit || '';
  const show = rows.filter(r => !f || r.unit === f);
  v.innerHTML = head('Request Board', 'Every budget request, from application to event closing', (audit() ? '' : '<button class="btn coral" data-act="go" data-v="budgetBaru">+ Request Budget</button>') + (can(PELULUS) ? '<button class="btn out" data-act="go" data-v="kelulusan">My approvals' + (S.giliran ? ' (' + S.giliran + ')' : '') + '</button>' : '')) +
    '<div class="tabs"><button class="' + (f ? '' : 'on') + '" data-act="go" data-v="papan">All units</button>' + units.map(u => '<button class="' + (f === u ? 'on' : '') + '" data-act="go" data-v="papan" data-unit="' + esc(u) + '">' + esc(u) + '</button>').join('') + '</div>' +
    '<div class="kanban">' + COL.map(([k, nm]) => { const c = show.filter(r => r.col === k); return '<section class="kcol"><h3>' + nm + '<span>' + c.length + '</span></h3>' +
      c.map(r => '<button class="kcard' + (r.merah ? ' red' : '') + '" data-act="go" data-v="' + (r.jenis !== 'Barang' && (k === 'Resit' || k === 'Semak' || k === 'Selesai') ? 'resitDetail' : 'budgetDetail') + '" data-id="' + esc(r.id) + '"><span class="u"><i style="background:' + warnaUnit(r.unit) + '">' + esc((r.unit || '?').slice(0, 2).toUpperCase()) + '</i>' + esc(r.unit || '-') + '</span>' +
        '<b style="font-size:14px">' + esc(r.aktiviti) + '</b>' + (r.akaun === LP ? '<span class="chip lp" style="align-self:flex-start">Lumut Port</span>' : '') + '<span class="row between xs"><span class="muted">' + esc(r.pemohon) + '</span><b>' + rm(r.jumlah) + '</b></span>' +
        '<span class="xs ' + (r.merah ? '' : 'muted') + '" style="' + (r.merah ? 'color:var(--red);font-weight:600' : '') + '">' + (r.jenis === 'Barang' && (k === 'Resit' || k === 'Selesai') ? 'Buy items · ' + (k === 'Selesai' ? 'paid & received' : r.terima ? 'received' : 'to pay / receive') : k === 'Resit' ? r.resit + ' receipts · due ' + fmtDate(r.akhir) : k === 'Selesai' ? fmtDate(r.tarikh) : (r.status === 'Perlu Pinda' ? 'Changes requested · ' : '') + (r.hari ? r.hari + (r.hari === 1 ? ' day' : ' days') : 'today')) + '</span>' +
        (k === 'Selesai' && !audit() && r.jenis !== 'Barang' ? '<span class="cp" data-act="salin" data-id="' + esc(r.id) + '">Copy for next year</span>' : '') + '</button>').join('') + '</section>'; }).join('') + '</div>' +
    '<p class="xs muted" style="margin:0">Red card = waiting over 3 days or receipts 14+ days late (Exco gets notified).</p>';
};

/* ---------- AJK home ---------- */
VIEWS.rumah = async (v) => {
  const d = await call('rumahAjk');
  const jam = new Date().getHours(); const salam = jam < 12 ? 'Good morning,' : jam < 19 ? 'Good afternoon,' : 'Good evening,';
  const g = d.ingat[0];
  v.innerHTML = '<div><p class="small muted" style="margin:0">' + salam + '</p><h1>' + esc(S.user.nama) + '</h1></div>' +
    agihanTunggu(d.agihan) + jagaCard(d.jaga) +
    ((d.pegangan || []).length ? '<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2>Event money I hold</h2>' + d.pegangan.map(x => '<button class="list-item" data-act="go" data-v="resitDetail" data-id="' + esc(x.id) + '"><div class="row between"><b style="font-size:14px">' + esc(x.aktiviti) + '</b><b style="color:#7A4A06">' + rm(x.pegang) + '</b></div><span class="xs muted">Received ' + rm(x.terima) + ' · spent ' + rm(x.resit) + (x.agih ? ' · passed on ' + rm(x.agih) : '') + ' · return balance by ' + fmtDate(x.akhir) + '</span></button>').join('') + '</section>' : '') +
    (g ? '<button class="countdown" style="border:0;text-align:left;font:inherit;cursor:pointer" data-act="go" data-v="resitDetail" data-id="' + esc(g.id) + '"><span class="d">' + Math.max(0, g.hari) + '<small>' + (Math.abs(g.hari) === 1 ? 'DAY' : 'DAYS') + '</small></span><span style="flex:1"><b>Send ' + esc(g.aktiviti) + ' receipts</b><br><span class="xs" style="color:#C9DADA">' + g.resit + ' receipts added · due ' + fmtDate(g.akhir) + (g.hari < 0 ? ' · LATE' : '') + '</span></span><span class="btn coral sm">Send</span></button>' : '') +
    '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row between"><h2>My requests</h2><button class="btn ghost sm" data-act="go" data-v="budget">All</button></div>' +
    (d.saya.length ? d.saya.map(b => '<button class="list-item" data-act="go" data-v="budgetDetail" data-id="' + esc(b.id) + '"><div class="row between"><b style="font-size:14px">' + esc(b.aktiviti) + '</b>' + statusPill(b.status) + '</div><span class="small muted">' + rm(b.jumlah) + '</span></button>').join('') : '<div class="small muted">No requests yet.</div>') + '</section>' +
    belanjaCard(d.belanja, 6);
};
function belanjaCard(B, n) {
  return '<section class="card" style="display:flex;flex-direction:column;gap:4px"><div class="row between"><h2>Club spending</h2><span class="xs muted">Year ' + B.tahun + '</span></div>' +
    '<div class="display" style="font-size:30px;font-weight:800;color:var(--teal)">' + rm(B.jumlah) + '</div>' +
    (B.rows.length ? B.rows.slice(0, n || 999).map(t => '<div class="act"><div style="flex:1;min-width:0"><b>' + esc(t.perkara) + '</b><div class="xs muted">' + fmtDate(t.tarikh) + ' · ' + esc(t.kategori || '-') + '</div></div><b class="amt-out" style="white-space:nowrap">' + rm(t.amaun) + '</b></div>').join('') : '<div class="small muted">No spending yet.</div>') +
    (n && B.rows.length > n ? '<button class="btn ghost sm" data-act="go" data-v="belanja">See all</button>' : '') +
    '<p class="xs muted" style="margin:6px 0 0">Committee members can see all expenses. Income &amp; account balances are for Exco only.</p></section>';
}
VIEWS.belanja = async (v, p) => {
  const B = await call('belanja', { tahun: p.tahun });
  v.innerHTML = head('Club Spending', 'All club expenses for the year') + belanjaCard(B);
};

/* ---------- Search ---------- */
function bukaCari() {
  if (lpOnly()) return toast('Search is not available for this account.');
  modal('Search', '<div class="form"><input id="q-in" placeholder="Event, receipt, shop, invoice, transaction…" autocomplete="off" style="height:48px;padding:0 14px;border-radius:10px;border:1.5px solid #D5CFC5;font:inherit;font-size:16px;width:100%"><div class="search-res" id="q-res"><p class="small muted">Type at least 2 letters.</p></div></div>');
  const inp = $('#q-in'); setTimeout(() => inp.focus(), 30); let t;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(async () => {
    const q = inp.value.trim(); const box = $('#q-res'); if (!box) return;
    if (q.length < 2) { box.innerHTML = '<p class="small muted">Type at least 2 letters.</p>'; return; }
    box.innerHTML = '<p class="small muted">Searching…</p>';
    try { const r = await call('cari', { q }); if (inp.value.trim() !== q) return;
      box.innerHTML = r.length ? r.map(x => '<button data-act="cari-go" data-v="' + x.v + '" data-id="' + esc(x.id) + '"><span class="chip grey">' + x.jenis + '</span> <b>' + esc(x.tajuk) + '</b><div class="xs muted">' + esc(x.sub) + '</div></button>').join('') : '<p class="small muted">Nothing found.</p>';
    } catch (e) { box.innerHTML = '<p class="small muted">' + esc(e.message) + '</p>'; }
  }, 250); });
}
document.addEventListener('keydown', e => { if (e.key === '/' && S.user && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); bukaCari(); } });

/* ---------- Signature pad ---------- */
function sigPad(cv) {
  let c = null; try { c = cv && cv.getContext('2d'); } catch (e) { }
  if (!c) return { clear() { }, png: () => '' };
  const r = () => cv.getBoundingClientRect(); let on = false, any = false;
  const fit = () => { const b = r(); cv.width = b.width * 2; cv.height = b.height * 2; c.scale(2, 2); c.lineWidth = 2.2; c.lineCap = 'round'; c.strokeStyle = '#0B2B2C'; };
  fit();
  const pt = e => { const b = r(); const t = e.touches ? e.touches[0] : e; return [t.clientX - b.left, t.clientY - b.top]; };
  const down = e => { on = true; any = true; const [x, y] = pt(e); c.beginPath(); c.moveTo(x, y); e.preventDefault(); };
  const move = e => { if (!on) return; const [x, y] = pt(e); c.lineTo(x, y); c.stroke(); e.preventDefault(); };
  const up = () => { on = false; };
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  return { clear: () => { c.clearRect(0, 0, cv.width, cv.height); any = false; }, png: () => any ? cv.toDataURL('image/png') : '' };
}

function txTable(rows, actions) {
  if (!rows.length) return '<div class="empty small">No transactions yet.</div>';
  return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Item</th><th>Account</th><th>Category</th><th>Reference</th><th class="r">Amount</th>' + (actions ? '<th></th>' : '') + '</tr></thead><tbody>' +
    rows.map(t => '<tr class="' + (t.batal ? 'batal' : '') + '"><td>' + fmtDate(t.tarikh) + '</td><td>' + esc(t.perkara) +
      (t.lampiran ? ' <a href="' + esc(t.lampiran) + '" target="_blank" rel="noopener" class="xs">attachment</a>' : '') + '</td>' +
      '<td class="small">' + esc(t.akaun || 'Bank') + '</td><td><span class="pill' + (t.kategori === 'Pindahan Dalaman' ? ' grey' : '') + '">' + esc(t.kategori === 'Pindahan Dalaman' ? 'Internal transfer' : (t.kategori || '-')) + '</span></td><td class="xs muted">' + esc(t.rujukan || '') + (t.budgetId ? '<br>' + esc(t.budgetId) : '') + '</td>' +
      '<td class="r ' + (t.jenis === 'Masuk' ? 'amt-in' : 'amt-out') + '">' + (t.jenis === 'Masuk' ? '+ ' : '- ') + rm(t.amaun) + '</td>' +
      (actions ? '<td class="r">' + (!t.batal && can(KEWANGAN) && !t.budgetId ? '<button class="btn ghost sm" data-act="tx-batal" data-id="' + esc(t.id) + '">Cancel</button>' : (t.batal ? '<span class="xs">Cancelled</span>' : '')) + '</td>' : '') +
      '</tr>').join('') + '</tbody></table></div>';
}

/* ---------- Item editor ---------- */
function itemRow(i) {
  i = i || {};
  return '<div class="it"><input class="p" placeholder="Item" aria-label="Item" value="' + esc(i.perkara || '') + '">' +
    '<input class="q" type="number" min="0" step="any" placeholder="Qty" aria-label="Qty" value="' + esc(i.kuantiti || 1) + '">' +
    '<input class="h" type="number" min="0" step="0.01" placeholder="Unit price (RM)" aria-label="Unit price" value="' + esc(i.harga !== undefined ? i.harga : '') + '">' +
    '<div class="tot">' + money((i.kuantiti || 1) * (i.harga || 0)) + '</div>' +
    '<button type="button" class="rm" data-act="item-rm" aria-label="Remove item">×</button></div>';
}
function itemsEditor(items) {
  return '<div class="items" id="items"><div class="ih"><span>Item</span><span>Qty</span><span>Price (RM)</span><span style="text-align:right">Total</span><span></span></div>' +
    '<div id="item-rows">' + (items && items.length ? items : [{}]).map(itemRow).join('') + '</div>' +
    '<div class="row between" style="padding-top:10px;border-top:2px solid var(--teal);margin-top:6px"><button type="button" class="btn out sm" data-act="item-add">+ Add item</button>' +
    '<div><span class="small muted">Total </span><span class="display" style="font-size:26px;font-weight:800" id="items-total">RM 0.00</span></div></div></div>';
}
function collectItems() {
  return $$('#item-rows .it').map(r => ({ perkara: $('.p', r).value.trim(), kuantiti: Number($('.q', r).value) || 0, harga: Number($('.h', r).value) || 0 }))
    .filter(i => i.perkara || i.harga);
}
function recalcItems(extra) {
  let t = 0;
  $$('#item-rows .it').forEach(r => { const s = (Number($('.q', r).value) || 0) * (Number($('.h', r).value) || 0); $('.tot', r).textContent = money(s); t += s; });
  const d = $('#f-diskaun'); if (d) t -= Number(d.value) || 0;
  const el = $('#items-total'); if (el) el.textContent = rm(t);
  return t;
}

/* ---------- Mohon budget: 5 kategori utama, dipilih oleh pemohon ---------- */
// Kod data kekal A–E. Huruf PAPARAN ikut kategori yang ada sahaja (A, B, C… tanpa lompat).
const KAT = [['A', 'Program Cost'], ['B', 'Goodies'], ['C', 'Meals'], ['D', 'Others'], ['E', 'Contingency']];
const KAT_NAMA = Object.fromEntries(KAT);
function hurufKat(kodAda) { const ada = KAT.map(k => k[0]).filter(k => kodAda.indexOf(k) >= 0); const o = {}; ada.forEach((k, i) => o[k] = 'ABCDE'[i]); return o; }
function budRow(i) {
  i = i || {};
  return '<div class="bi"><input class="p" placeholder="Item" aria-label="Item" value="' + esc(i.perkara || '') + '">' +
    '<input class="q" type="number" min="0" step="any" aria-label="Qty" value="' + esc(i.kuantiti || 1) + '">' +
    '<input class="h" type="number" min="0" step="0.01" placeholder="RM" aria-label="Unit price (RM)" value="' + esc(i.harga !== undefined ? i.harga : '') + '">' +
    '<b class="tot">RM 0.00</b><button type="button" class="rm" data-act="bud-rm" aria-label="Remove item">×</button></div>';
}
function budCat(k, rows) {
  return '<section class="cat" data-k="' + k + '"><div class="ch"><span class="lt">' + k + '</span><span class="nm">' + esc(KAT_NAMA[k]) + '</span><b class="sub" style="font-family:\'Barlow Condensed\',sans-serif;font-size:19px;color:#004E50">RM 0.00</b>' +
    '<button type="button" class="crm" data-act="bud-cat-rm" aria-label="Remove ' + esc(KAT_NAMA[k]) + '">✕</button></div>' +
    '<div class="rows">' + (rows && rows.length ? rows : [k === 'E' ? { perkara: 'Contingency' } : {}]).map(budRow).join('') + '</div>' +
    '<div class="cf"><button type="button" data-act="bud-add">+ Add item</button></div></section>';
}
function budSection(nama, items, on) {
  items = items || [];
  const ada = items.length ? KAT.map(k => k[0]).filter(k => items.some(i => (i.seksyen || 'D') === k)) : ['A'];
  return '<div class="bsec" data-nama="' + esc(nama) + '"' + (on ? '' : ' hidden') + '><div class="cats">' +
    ada.map(k => budCat(k, items.filter(i => (i.seksyen || 'D') === k))).join('') + '</div>' +
    '<div class="catadd"><label>+ Add category</label><select data-change="bud-cat-add" aria-label="Add category"></select><small>Choose from the 5 main categories. Only the ones you add appear; letters run A, B, C… with no gaps.</small></div></div>';
}
function budLetters() {
  $$('#bud .bsec').forEach(sec => {
    const cats = $$('.cat', sec); const kod = cats.map(c => c.dataset.k); const h = hurufKat(kod);
    cats.forEach(c => { $('.lt', c).textContent = h[c.dataset.k]; });
    const left = KAT.filter(([k]) => kod.indexOf(k) < 0);
    const sel = $('.catadd select', sec); if (sel) sel.innerHTML = '<option value="">' + (left.length ? 'Choose a category…' : 'All 5 categories added') + '</option>' + left.map(([k, n]) => '<option value="' + k + '">' + esc(n) + '</option>').join('');
    const box = $('.catadd', sec); if (box) box.hidden = !left.length;
  });
}
function budTabs() {
  const secs = $$('#bud .bsec'); const cur = secs.findIndex(x => !x.hidden);
  $('#btabs').innerHTML = secs.map((x, n) => '<button type="button" role="tab" aria-selected="' + (n === cur) + '" class="' + (n === cur ? 'on' : '') + '" data-act="bud-tab" data-i="' + n + '">' + esc(x.dataset.nama) + '</button>').join('') +
    '<button type="button" class="add" data-act="bud-sec-add" aria-label="Add section">+</button>';
}
function recalcBudget() {
  let g = 0; const per = [];
  $$('#bud .bsec').forEach(sec => {
    let st = 0;
    $$('.cat', sec).forEach(c => {
      let t = 0;
      $$('.bi', c).forEach(r => { const v = (Number($('.q', r).value) || 0) * (Number($('.h', r).value) || 0); $('.tot', r).textContent = rm(v); t += v; });
      $('.sub', c).textContent = rm(t);
      st += t;
    });
    per.push([sec.dataset.nama, st]); g += st;
  });
  budLetters();
  const box = $('#gtot');
  if (box) box.innerHTML = per.map(([n, v]) => '<div class="ln"><span>' + esc(n) + '</span><span>' + rm(v) + '</span></div>').join('') +
    '<div class="gt"><b>Grand total</b><span>' + rm(g) + '</span></div>';
  return g;
}
function collectBudget() {
  const out = [];
  $$('#bud .bsec').forEach(sec => $$('.cat', sec).forEach(c => {
    $$('.bi', c).forEach(r => {
      const i = { bahagian: sec.dataset.nama, seksyen: c.dataset.k, perkara: $('.p', r).value.trim(), kuantiti: Number($('.q', r).value) || 0, harga: Number($('.h', r).value) || 0 };
      if (i.perkara || i.harga) out.push(i);
    });
  }));
  return out;
}

VIEWS.budgetBaru = async (v, p) => {
  let b = null;
  if (p.id) { b = await call('getBudget', { id: p.id }); if (b.status !== 'Perlu Pinda') throw new Error('This request cannot be edited.'); }
  const salin = !b && S.salin ? S.salin : null; S.salin = null;
  if (salin) b = Object.assign({ tarikhEvent: '', kelulusan: [] }, salin, { _salin: true });
  const bolehLp = ['Presiden', EC].indexOf(S.user.jawatan) >= 0, bolehKelab = !lpOnly();
  let akaun = b && b.akaun ? b.akaun : (p.akaun || (bolehKelab ? 'Kelab' : LP));
  if (akaun === LP && !bolehLp) akaun = 'Kelab'; if (akaun !== LP && !bolehKelab) akaun = LP;
  S.budAkaun = akaun; const isLp = akaun === LP;
  const units = isLp ? lpKat().map(k => k.nama) : list(S.settings['Unit Sukan']);
  if (!isLp && ((b && b.jenis === 'Barang') || (!b && p.jenis === 'Barang'))) return barangForm(v, b && b.jenis === 'Barang' ? b : null, p);
  const lastNote = b && !b._salin ? (b.kelulusan.slice().reverse().find(k => k.tindakan === 'Minta pinda') || {}) : {};
  const unit0 = b ? b.unit : (p.unit && units.indexOf(p.unit) >= 0 ? p.unit : units[0] || 'Main');
  const groups = [];
  (b ? b.item : []).forEach(i => { const n = i.bahagian || unit0 || 'Main'; let g = groups.find(x => x.n === n); if (!g) groups.push(g = { n, items: [] }); g.items.push(i); });
  if (!groups.length) groups.push({ n: unit0, items: [] });
  v.innerHTML = '<div class="bform">' +
    '<header class="bhead"><div class="row between"><button type="button" class="btn ghost sm" style="color:#fff;padding:0" data-act="back">← Back</button>' + (b && b.id ? '<span class="xs" style="color:#C9DADA">' + esc(b.id) + '</span>' : '') + '</div>' +
    '<h1>' + (b && !b._salin ? 'Edit Request' : 'Request Budget') + '</h1>' + (b && b._salin ? '<span class="xs" style="color:#C9DADA">Copied from last year · check the date, items and prices</span>' : '') +
    '<div class="chips">' + (isLp ? '<span class="c">Lumut Port event</span><span aria-hidden="true">→</span><span class="c">Senior Manager approves</span><span aria-hidden="true">→</span><span class="c">Finance advance</span>' : '<span class="c">1 · Treasurer verifies</span><span aria-hidden="true">→</span><span class="c">2 · President approves</span>') + '</div></header>' +
    (b && lastNote.ulasan ? '<div class="note warn"><div><b>Comments from ' + esc(roleEn(lastNote.peranan)) + ':</b> ' + esc(lastNote.ulasan) + '</div></div>' : '') +
    (bolehLp && bolehKelab && (!b || b._salin) ? akaunPicker(isLp) : '') +
    ((!b || b._salin) && !isLp ? jenisSwitch('Program') : '') +
    '<form class="bform" data-form="budget" id="bud" style="max-width:none">' +
    '<section class="bcard">' +
    '<div class="f"><label for="f-akt">Event</label><input id="f-akt" name="aktiviti" required maxlength="150" value="' + esc(b ? b.aktiviti : p.aktiviti || '') + '"></div>' +
    '<div class="row" style="align-items:stretch"><div class="f"><label for="f-tkh">Date</label><input id="f-tkh" name="tarikhEvent" type="date" value="' + esc(b ? b.tarikhEvent : p.tarikh || '') + '"></div>' +
    '<div class="f"><label for="f-ven">Venue</label><input id="f-ven" name="tempat" maxlength="150" value="' + esc(b ? b.tempat || '' : p.tempat || '') + '"></div></div>' +
    '<div class="f"><label for="f-unit">' + (isLp ? 'Corp Comm budget category' : 'Sports unit') + '</label><select id="f-unit" name="unit" data-change="bud-unit">' + opts(units.length ? units : ['Others'], unit0) + '</select></div></section>' +
    '<div class="btabs" role="tablist" aria-label="Budget sections" id="btabs"></div>' +
    '<span class="bnote">One event can have several sections (e.g. Pickleball + Golf). Every section picks from the same 5 main categories. Tap the active tab to rename it.</span>' +
    '<div id="bsecs">' + groups.map((g, n) => budSection(g.n, g.items, n === 0)).join('') + '</div>' +
    '<section class="gtot" id="gtot"></section>' +
    '<div class="f"><label for="f-tuj">Purpose / justification</label><textarea id="f-tuj" name="tujuan" rows="2" maxlength="1000">' + esc(b ? b.tujuan : '') + '</textarea></div>' +
    (b && !b._salin ? '<div class="f"><label for="f-cat">What changed</label><input id="f-cat" name="catatan" maxlength="300" placeholder="What did you change?"></div>' : '') +
    '<label class="drop">' + I.up + '<span id="f-files-lbl">Upload quotations (PDF / photo)</span><input type="file" name="files" accept="image/*,application/pdf" multiple data-label="#f-files-lbl"></label>' +
    '<div class="note" id="f-baki">Checking account balance…</div>' +
    '<button type="button" class="bprev" data-act="bud-preview">Preview budget PDF</button>' +
    '<button class="bsub" type="submit">' + (b && !b._salin ? 'Resubmit' : 'Submit request') + '</button></form></div>';
  budTabs(); recalcBudget();
  if (ajk() || isLp || lpOnly()) { S.baki = undefined; const n = $('#f-baki'); if (n) n.remove(); }
  else call('dashboard').then(d => { S.baki = d.baki; updateBakiNote(); }).catch(() => { const n = $('#f-baki'); if (n) n.remove(); });
};
function updateBakiNote() {
  const n = $('#f-baki'); if (!n || S.baki === undefined) return;
  const t = recalcBudget();
  const cukup = t <= S.baki;
  n.className = 'note' + (cukup ? '' : ' warn');
  n.textContent = cukup ? 'Current balance ' + rm(S.baki) + ' covers this request.' : 'Warning: total is more than the current balance (' + rm(S.baki) + ').';
}
function budgetPrintHtml(d) {
  const secs = []; d.item.forEach(i => { const n = i.bahagian || d.unit || 'Main'; let g = secs.find(x => x.n === n); if (!g) secs.push(g = { n, items: [] }); g.items.push(i); });
  const tot = d.item.reduce((a, i) => a + i.kuantiti * i.harga, 0);
  const body = secs.map(g => {
    let st = 0;
    const hf = hurufKat(g.items.map(i => i.seksyen || 'D'));
    const rows = KAT.map(([k, n]) => {
      const it = g.items.filter(i => (i.seksyen || 'D') === k); if (!it.length) return '';
      const sub = it.reduce((a, i) => a + i.kuantiti * i.harga, 0); st += sub;
      return '<tr class="k"><td>' + hf[k] + '</td><td colspan="3">' + n + '</td><td class="r">' + money(sub) + '</td></tr>' +
        it.map(i => '<tr><td></td><td>' + esc(i.perkara) + '</td><td class="r">' + esc(i.kuantiti) + '</td><td class="r">' + money(i.harga) + '</td><td class="r">' + money(i.kuantiti * i.harga) + '</td></tr>').join('');
    }).join('');
    return '<h3>' + esc(g.n).toUpperCase() + '</h3><table><tr><th style="width:30px"></th><th>Item</th><th class="r">Qty</th><th class="r">Unit (RM)</th><th class="r">Total (RM)</th></tr>' + rows +
      '<tr class="st"><td></td><td colspan="3">Subtotal ' + esc(g.n) + '</td><td class="r">' + money(st) + '</td></tr></table>';
  }).join('');
  return '<!doctype html><html><head><meta charset="utf-8"><title>Budget ' + esc(d.aktiviti) + '</title><style>body{font-family:Arial,sans-serif;color:#0B2B2C;margin:28px;font-size:12px}h1{font-size:18px;margin:0;color:#004E50}h3{color:#004E50;margin:18px 0 6px}table{width:100%;border-collapse:collapse}th{background:#004E50;color:#fff;padding:6px;text-align:left}td{padding:5px 6px;border-bottom:1px solid #e5e1da}.r{text-align:right}.k td{font-weight:bold;background:#F1F6F5}.st td{font-weight:bold}.gt{margin-top:14px;text-align:right;font-size:16px;font-weight:bold;color:#B84A3F}.sig{display:flex;gap:24px;margin-top:40px}.sig>div{flex:1}.top{display:flex;gap:14px;align-items:center;border-bottom:4px solid #004E50;padding-bottom:12px;margin-bottom:12px}.top img{width:60px;height:60px;border-radius:50%}</style></head><body>' +
    '<div class="top">' + (S.brand.logo ? '<img src="' + S.brand.logo + '">' : '') + '<div><h1>' + esc(S.brand.namaKelab || 'KSSPL') + '</h1><div>' + (d.akaun === LP ? 'LUMUT PORT EVENT BUDGET: ' : 'BUDGET: ') + esc(d.aktiviti).toUpperCase() + '</div><div>Date: ' + fmtDate(d.tarikhEvent) + (d.tempat ? ' · Venue: ' + esc(d.tempat) : '') + '</div></div></div>' +
    body + '<div class="gt">GRAND TOTAL RM ' + money(tot) + '</div>' +
    (() => { const t = d.ttd || {}; const box = (lbl, per, o) => '<div><div style="height:60px">' + (o && o.img ? '<img src="' + o.img + '" style="max-height:58px">' : '') + '</div><div style="border-top:1px solid #0B2B2C;padding-top:6px"><b>' + lbl + '</b><br>' + per + '<br>' + esc(o && o.nama || '') + (o && o.masa ? '<br><span style="font-size:10px;color:#666">' + esc(o.masa) + '</span>' : '') + '</div></div>';
      return '<div class="sig">' + box('Prepared by', 'Requestor', t.pemohon || { nama: d.pemohon }) + (d.akaun === LP ? box('Approved by', 'Senior Manager, Corporate Comm &amp; CSR', t['Pengurus Kanan']) : box('Verified by', 'Treasurer', t['Bendahari']) + box('Approved by', 'President', t['Presiden'])) + '</div>'; })() +
    '</body></html>';
}
function budgetItemsTable(b) {
  const secs = []; b.item.forEach(i => { const n = i.bahagian || ''; let g = secs.find(x => x.n === n); if (!g) secs.push(g = { n, items: [] }); g.items.push(i); });
  return secs.map(g => '<div class="tbl-wrap">' + (g.n && secs.length > 1 || g.n ? '<h3 style="margin:4px 0 6px;text-transform:uppercase">' + esc(g.n) + '</h3>' : '') +
    '<table class="tbl" style="min-width:420px"><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Price</th><th class="r">Total</th></tr></thead><tbody>' +
    (g.items.some(i => i.seksyen) ? KAT.map(([k, n]) => {
      const it = g.items.filter(i => (i.seksyen || 'D') === k); if (!it.length) return '';
      const hf = hurufKat(g.items.map(i => i.seksyen || 'D'));
      return '<tr style="background:#F1F6F5"><td colspan="3"><b>' + hf[k] + ' · ' + n + '</b></td><td class="r"><b>' + money(it.reduce((a, i) => a + i.jumlah, 0)) + '</b></td></tr>' +
        it.map(i => '<tr><td>' + esc(i.perkara) + '</td><td class="r">' + esc(i.kuantiti) + '</td><td class="r">' + money(i.harga) + '</td><td class="r">' + money(i.jumlah) + '</td></tr>').join('');
    }).join('') : g.items.map(i => '<tr><td>' + esc(i.perkara) + '</td><td class="r">' + esc(i.kuantiti) + '</td><td class="r">' + money(i.harga) + '</td><td class="r"><b>' + money(i.jumlah) + '</b></td></tr>').join('')) +
    '</tbody></table></div>').join('');
}
/** Tulis HTML cetakan ke tetingkap baru dan buka dialog cetak dari sini (CSP tak benarkan skrip dalam tetingkap itu). */
function tulisCetak(w, html) {
  w.document.write(html); w.document.close();
  setTimeout(() => { try { w.focus(); w.print(); } catch (e) { } }, 400);
}
function openBudgetPrint(d) {
  const w = window.open('', '_blank'); if (!w) return toast('Allow pop-ups to preview the PDF.', true);
  tulisCetak(w, budgetPrintHtml(d));
}

async function submitBudget(form) {
  const items = collectBudget();
  if (!items.length) return toast('Please add at least one item.', true);
  if (items.some(i => !i.perkara)) return toast('Every item needs a description.', true);
  const files = Array.from(form.files.files).slice(0, 5);
  const id = await run('Submitting request…', async (b) => {
    const prepared = [];
    for (let i = 0; i < files.length; i++) { b.set('Preparing file ' + (i + 1) + '/' + files.length + '…'); prepared.push(await prepFile(files[i])); }
    b.set('Sending…');
    const payload = { akaun: S.budAkaun === LP ? LP : '', aktiviti: form.aktiviti.value, tarikhEvent: form.tarikhEvent.value, tempat: form.tempat.value, unit: form.unit.value, item: items, tujuan: form.tujuan.value, files: prepared };
    if (S.params.id) { payload.id = S.params.id; payload.catatan = form.catatan ? form.catatan.value : ''; return call('updateBudget', payload); }
    return call('submitBudget', payload);
  });
  toast('Request ' + id + ' submitted. The ' + (S.budAkaun === LP ? 'Senior Manager' : 'Treasurer') + ' has been notified.');
  go('budgetDetail', { id });
}

/* ---------- Beli barang (buy items): quotations + cost comparison ---------- */
const BB_UNIT = ['pcs', 'set', 'unit', 'box', 'pair', 'lot'];
function akaunPicker(isLp) {
  return '<section class="bcard" style="display:flex;flex-direction:column;gap:10px"><b style="font-size:15px">Which account?</b><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">' +
    '<button type="button" class="lpbtn k' + (isLp ? '' : ' on') + '" aria-pressed="' + !isLp + '" data-act="bud-akaun" data-a="Kelab"><b>Club (KSSPL)</b><span class="xs muted">Paid from the club bank. Event (Program) or Buy items.</span></button>' +
    '<button type="button" class="lpbtn' + (isLp ? ' on' : '') + '" aria-pressed="' + isLp + '" data-act="bud-akaun" data-a="Lumut Port"><b>Lumut Port event</b><span class="xs muted">Company money from Finance. Senior Manager approves. Not club money.</span></button></div></section>';
}
function jenisSwitch(j) {
  return '<div class="btabs" role="group" aria-label="Request type"><button type="button" class="' + (j === 'Program' ? 'on' : '') + '" data-act="bjenis" data-j="Program" aria-pressed="' + (j === 'Program') + '">Program</button>' +
    '<button type="button" class="' + (j === 'Barang' ? 'on' : '') + '" data-act="bjenis" data-j="Barang" aria-pressed="' + (j === 'Barang') + '">Buy items</button></div>';
}
function bbBlankVen() { return { nama: '', tarikh: '', harga: [], diskaun: '', lokasi: '', kredit: '', hantar: '', sah: '', file: null, lama: null, failNama: '' }; }
function barangForm(v, b, p) {
  const units = list(S.settings['Unit Sukan']);
  const lastNote = b ? (b.kelulusan.slice().reverse().find(k => k.tindakan === 'Minta pinda') || {}) : {};
  const sb = b && b.sebut ? b.sebut : null;
  S.bb = sb ? {
    items: b.item.map(i => ({ perkara: i.perkara, kuantiti: String(i.kuantiti), unit: i.unit || '' })),
    ven: sb.vendor.map((x, n) => ({ nama: x.nama, tarikh: x.tarikh || '', harga: x.harga.map(h => String(h)), diskaun: x.diskaun ? String(x.diskaun) : '', lokasi: x.lokasi || '', kredit: x.kredit || '', hantar: x.hantar || '', sah: x.sah || '', file: null, lama: n, failNama: (x.fail || {}).name || 'Quotation file' })),
    pilih: 0, catatan: ''
  } : { items: [{ perkara: '', kuantiti: '1', unit: 'pcs' }], ven: [bbBlankVen(), bbBlankVen()], pilih: 0, catatan: '' };
  const unit0 = b ? b.unit : (p.unit && units.indexOf(p.unit) >= 0 ? p.unit : units[0] || '');
  v.innerHTML = '<div class="bform">' +
    '<header class="bhead"><div class="row between"><button type="button" class="btn ghost sm" style="color:#fff;padding:0" data-act="back">← Back</button>' + (b ? '<span class="xs" style="color:#C9DADA">' + esc(b.id) + '</span>' : '') + '</div>' +
    '<h1>' + (b ? 'Edit Request' : 'Request Budget') + '</h1>' +
    '<div class="chips"><span class="c">1 · Asst. Treasurer selects vendor</span><span aria-hidden="true">→</span><span class="c">2 · Treasurer recommends</span><span aria-hidden="true">→</span><span class="c">3 · President approves</span></div></header>' +
    (lastNote.ulasan ? '<div class="note warn"><div><b>Comments from ' + esc(roleEn(lastNote.peranan)) + ':</b> ' + esc(lastNote.ulasan) + '</div></div>' : '') +
    (b ? '' : (['Presiden', EC].indexOf(S.user.jawatan) >= 0 && !lpOnly() ? akaunPicker(false) : '') + jenisSwitch('Barang')) +
    '<form class="bform" data-form="barang" id="bbf" style="max-width:none" novalidate>' +
    '<section class="bcard">' +
    '<div class="f"><label for="bb-akt">What are you buying?</label><input id="bb-akt" name="aktiviti" maxlength="150" placeholder="e.g. Futsal equipment 2027" value="' + esc(b ? b.aktiviti : '') + '"></div>' +
    '<div class="row" style="align-items:stretch"><div class="f"><label for="bb-unit">Sports unit</label><select id="bb-unit" name="unit">' + opts(units, unit0) + '</select></div>' +
    '<div class="f"><label for="bb-perlu">Needed by</label><input id="bb-perlu" name="perlu" type="date" value="' + esc(sb ? sb.perlu || '' : '') + '"></div></div>' +
    '<div class="f"><label for="bb-tuj">Purpose</label><textarea id="bb-tuj" name="tujuan" rows="2" maxlength="1000">' + esc(b ? b.tujuan || '' : '') + '</textarea></div></section>' +
    '<section class="bcard"><b style="font-size:15px">Items</b><div class="bbrow xs muted" aria-hidden="true"><span>Description</span><span>Qty</span><span>Unit</span><span></span></div><div id="bb-items"></div>' +
    '<button type="button" class="lnk" data-act="bb-item-add">+ Add item</button></section>' +
    '<div class="row between"><b style="font-size:16px">Quotations</b><span class="xs muted">Min. 2 quotations · 3rd is optional</span></div>' +
    '<div id="bb-vens" style="display:flex;flex-direction:column;gap:12px"></div>' +
    '<button type="button" class="lnk" data-act="bb-ven-add" id="bb-ven-add">+ Add another quotation (optional)</button>' +
    '<section class="bcard"><b style="font-size:15px">Cost comparison</b><div id="bb-stbl"></div>' +
    '<div class="note"><div>The Asst. Treasurer selects the vendor when reviewing. Just add the quotations and their details.</div></div></section>' +
    '<section class="gtot"><div class="gt"><b>Lowest quote</b><span id="bb-gt">RM 0.00</span></div></section>' +
    (b ? '<div class="f"><label for="bb-ch">What changed</label><input id="bb-ch" name="catatan" maxlength="300" placeholder="What did you change?"></div>' : '') +
    '<button type="button" class="bprev" data-act="bb-preview">Preview cost comparison PDF</button>' +
    '<button class="bsub" type="submit">' + (b ? 'Resubmit' : 'Submit request') + '</button></form></div>';
  bbRender();
}
function bbRender() { bbItems(); bbVens(); bbCalc(); }
function bbItems() {
  const el = $('#bb-items'); if (!el) return;
  const n = S.bb.items.length;
  el.innerHTML = S.bb.items.map((it, i) => '<div class="bbrow">' +
    '<input class="bbin" aria-label="Item ' + (i + 1) + ' description" data-bb="items.' + i + '.perkara" maxlength="120" placeholder="Item ' + (i + 1) + '" value="' + esc(it.perkara) + '">' +
    '<input class="bbin" aria-label="Item ' + (i + 1) + ' quantity" data-bb="items.' + i + '.kuantiti" type="number" min="0" step="any" inputmode="decimal" value="' + esc(it.kuantiti) + '">' +
    '<input class="bbin" aria-label="Item ' + (i + 1) + ' unit" data-bb="items.' + i + '.unit" maxlength="20" list="bb-units" value="' + esc(it.unit) + '">' +
    (n > 1 ? '<button type="button" class="bbx" data-act="bb-item-rm" data-i="' + i + '" aria-label="Remove item ' + (i + 1) + '">×</button>' : '<span></span>') + '</div>').join('') +
    '<datalist id="bb-units">' + BB_UNIT.map(u => '<option value="' + u + '">').join('') + '</datalist>';
}
function bbVens() {
  const el = $('#bb-vens'); if (!el) return;
  const nv = S.bb.ven.length;
  el.innerHTML = S.bb.ven.map((v, n) => {
    const L = 'ABCDE'[n];
    return '<section class="bbven" id="bb-v-' + n + '"><div class="row" style="gap:10px;align-items:center;flex-wrap:nowrap"><span class="bbl">' + L + '</span>' +
      '<input class="bbin" style="flex:1;min-width:0" aria-label="Quotation ' + L + ' vendor name" data-bb="ven.' + n + '.nama" maxlength="100" placeholder="Vendor name" value="' + esc(v.nama) + '">' +
      (nv > 2 ? '<button type="button" class="bbx" data-act="bb-ven-rm" data-i="' + n + '" aria-label="Remove quotation ' + L + '">×</button>' : '') + '</div>' +
      '<div class="row" style="align-items:stretch"><label class="drop" style="flex:2 1 200px;min-height:52px">' + I.up + '<span id="bb-fl-' + n + '">' + esc(v.file ? v.file.name : v.failNama ? 'Current: ' + v.failNama + ' (tap to replace)' : 'Upload quotation ' + L + ' (PDF / photo)') + '</span><input type="file" accept="image/*,application/pdf" data-change="bb-file" data-i="' + n + '"></label>' +
      '<div class="f" style="flex:1 1 130px;min-width:130px"><label for="bb-d-' + n + '">Quotation date</label><input id="bb-d-' + n + '" type="date" data-bb="ven.' + n + '.tarikh" value="' + esc(v.tarikh) + '"></div></div>' +
      '<div class="bbprice xs muted" aria-hidden="true"><span>Item</span><span>Qty</span><span>Unit price</span><span style="text-align:right">Amount</span></div>' +
      S.bb.items.map((it, k) => '<div class="bbprice"><span class="bb-il-' + k + '" style="overflow:hidden;text-overflow:ellipsis">' + esc(it.perkara || 'Item ' + (k + 1)) + '</span><span class="muted bb-iq-' + k + '">' + esc(it.kuantiti) + '</span>' +
        '<input class="bbin" type="number" min="0" step="0.01" inputmode="decimal" aria-label="Quotation ' + L + ' unit price for item ' + (k + 1) + '" data-bb="ven.' + n + '.harga.' + k + '" value="' + esc(v.harga[k] || '') + '">' +
        '<b style="text-align:right" id="bb-am-' + n + '-' + k + '">0.00</b></div>').join('') +
      '<div class="bbtot"><span class="muted">Total</span><b id="bb-t-' + n + '">RM 0.00</b></div>' +
      '<div class="bbtot" style="align-items:center"><label class="muted" for="bb-ds-' + n + '">Less discount (RM)</label><input class="bbin" style="width:110px;text-align:right" id="bb-ds-' + n + '" type="number" min="0" step="0.01" inputmode="decimal" data-bb="ven.' + n + '.diskaun" value="' + esc(v.diskaun) + '"></div>' +
      '<div class="bbpay"><span style="font-family:inherit;font-size:14px;color:inherit">Total amount to be paid</span><span id="bb-p-' + n + '">RM 0.00</span></div>' +
      '<div class="bbgrid">' + [['lokasi', 'Location'], ['kredit', 'Credit term'], ['hantar', 'Delivery'], ['sah', 'Validity']].map(([k, lb]) =>
        '<div class="f" style="min-width:0"><label for="bb-' + k + '-' + n + '">' + lb + '</label><input id="bb-' + k + '-' + n + '" maxlength="40" data-bb="ven.' + n + '.' + k + '" value="' + esc(v[k]) + '"></div>').join('') + '</div></section>';
  }).join('');
  const add = $('#bb-ven-add'); if (add) add.hidden = nv >= 5;
}
function bbSet(path, val) {
  const k = path.split('.'); let o = S.bb;
  for (let i = 0; i < k.length - 1; i++) { if (o[k[i]] === undefined) o[k[i]] = /^\d+$/.test(k[i + 1]) ? [] : {}; o = o[k[i]]; }
  o[k[k.length - 1]] = val;
}
function bbKira(v) {
  let lengkap = true;
  const tot = S.bb.items.reduce((a, it, k) => { const h = v.harga[k]; if (h === undefined || h === '') lengkap = false; return a + (num(it.kuantiti) || 0) * (num(h) || 0); }, 0);
  const t = Math.round(tot * 100) / 100, d = Math.max(0, num(v.diskaun) || 0);
  return { total: t, diskaun: d, bayar: Math.round((t - d) * 100) / 100, lengkap: lengkap && !!String(v.nama).trim() };
}
function bbCalc() {
  if (!S.bb) return;
  const ks = S.bb.ven.map(bbKira);
  S.bb.items.forEach((it, k) => { $$('.bb-il-' + k).forEach(e => e.textContent = it.perkara || 'Item ' + (k + 1)); $$('.bb-iq-' + k).forEach(e => e.textContent = it.kuantiti); });
  S.bb.ven.forEach((v, n) => {
    S.bb.items.forEach((it, k) => { const e = $('#bb-am-' + n + '-' + k); if (e) e.textContent = money((num(it.kuantiti) || 0) * (num(v.harga[k]) || 0)); });
    const t = $('#bb-t-' + n); if (t) t.textContent = rm(ks[n].total);
    const pp = $('#bb-p-' + n); if (pp) pp.textContent = rm(ks[n].bayar);
  });
  const ok = ks.map((x, n) => x.lengkap ? n : -1).filter(n => n >= 0);
  const murah = ok.length ? ok.reduce((m, n) => ks[n].bayar < ks[m].bayar ? n : m, ok[0]) : -1;
  S.bb.pilih = murah >= 0 ? murah : 0;
  S.bb.ven.forEach((v, n) => { const c = $('#bb-v-' + n); if (c) c.classList.toggle('rec', n === S.bb.pilih); });
  const tb = $('#bb-stbl');
  if (tb) tb.innerHTML = '<div class="tbl-wrap"><table class="tbl" style="min-width:0;font-size:13px"><thead><tr><th scope="col">Quotation</th><th scope="col" class="r">Total</th><th scope="col" class="r">Discount</th><th scope="col" class="r">To pay</th></tr></thead><tbody>' +
    S.bb.ven.map((v, n) => '<tr' + (n === murah ? ' style="background:var(--green-bg)"' : '') + '><th scope="row" style="text-align:left;font-weight:600">' + 'ABCDE'[n] + ' · ' + esc(v.nama || '-') + (n === murah ? ' <span class="chip ok">Lowest</span>' : '') + '</th><td class="r">' + money(ks[n].total) + '</td><td class="r">' + money(ks[n].diskaun) + '</td><td class="r"><b>' + money(ks[n].bayar) + '</b></td></tr>').join('') + '</tbody></table></div>';
  const gt = $('#bb-gt'); if (gt) gt.textContent = murah >= 0 ? rm(ks[murah].bayar) : '—';
}
function bbData() {
  const f = $('#bbf');
  return {
    aktiviti: f.aktiviti.value.trim(), unit: f.unit.value, tujuan: f.tujuan.value, perlu: f.perlu.value,
    items: S.bb.items.map(i => ({ perkara: String(i.perkara).trim(), kuantiti: num(i.kuantiti) || 0, unit: String(i.unit || '').trim() })),
    ven: S.bb.ven.map(v => Object.assign({}, v, bbKira(v), { harga: S.bb.items.map((_, k) => num(v.harga[k]) || 0) }))
  };
}
function bbSemak(d) {
  if (!d.aktiviti) return 'Please enter what you are buying.';
  if (d.items.some(i => !i.perkara)) return 'Every item needs a description.';
  if (d.items.some(i => !(i.kuantiti > 0))) return 'Every item needs a quantity.';
  if (d.ven.length < 2) return 'Please add at least 2 quotations.';
  for (let n = 0; n < d.ven.length; n++) {
    const v = d.ven[n], L = 'ABCDE'[n];
    if (!String(v.nama).trim()) return 'Quotation ' + L + ': please enter the vendor name.';
    if (S.bb.items.some((_, k) => S.bb.ven[n].harga[k] === undefined || S.bb.ven[n].harga[k] === '')) return 'Quotation ' + L + ': please enter the unit price for every item.';
    if (v.diskaun > v.total) return 'Quotation ' + L + ': discount is more than the total.';
    if (!v.file && (v.lama === null || v.lama === undefined)) return 'Quotation ' + L + ': please upload the quotation file.';
  }
  return '';
}
async function submitBarang() {
  const d = bbData(); const err = bbSemak(d);
  if (err) return toast(err, true);
  const edit = S.params.id;
  const id = await run('Submitting request…', async (bz) => {
    const vendor = [];
    for (let n = 0; n < d.ven.length; n++) {
      const v = d.ven[n];
      let file = null;
      if (v.file) { bz.set('Preparing quotation ' + 'ABCDE'[n] + '…'); file = await prepFile(v.file); }
      vendor.push({ nama: v.nama, tarikh: v.tarikh, harga: S.bb.items.map((_, k) => S.bb.ven[n].harga[k]), diskaun: v.diskaun, lokasi: v.lokasi, kredit: v.kredit, hantar: v.hantar, sah: v.sah, file: file, lama: file ? null : v.lama });
    }
    bz.set('Sending…');
    const payload = { jenis: 'Barang', aktiviti: d.aktiviti, unit: d.unit, tujuan: d.tujuan, item: d.items, sebut: { perlu: d.perlu, vendor: vendor } };
    if (edit) { payload.id = edit; payload.catatan = ($('#bb-ch') || {}).value || ''; return call('updateBudget', payload); }
    return call('submitBudget', payload);
  });
  S.bb = null;
  toast('Request ' + id + ' submitted. The Asst. Treasurer has been notified.');
  go('budgetDetail', { id });
}
async function bbPreview() {
  const d = bbData(); const err = bbSemak(Object.assign({}, d, { ven: d.ven.map(v => Object.assign({}, v, { file: v.file || 1 })) }));
  if (err) return toast(err, true);
  const files = [];
  await run('Preparing preview…', async () => {
    for (const v of d.ven) files.push(v.file ? await prepFile(v.file) : { mime: '', data: '' });
    const url = await janaCC({ id: S.params.id || 'NEW', aktiviti: d.aktiviti, unit: d.unit, pemohonNama: S.user.nama, items: d.items,
      sebut: { vendor: d.ven, pilih: S.bb.pilih, dipilih: false, catatan: '', perlu: d.perlu }, ttd: {} }, files, { kelab: S.brand.namaKelab, logo: S.brand.logo, singkatan: S.brand.singkatan });
    ccModal(url, 'Preview: cost comparison');
  });
}
function ccModal(url, title) {
  modal(title || 'Cost comparison PDF', '<p style="margin:0 0 14px">Commercial Bid Evaluation with the quotations attached.</p><a class="btn block" href="' + esc(url) + '" target="_blank" rel="noopener" download="Cost-comparison.pdf">Open PDF</a>');
}

/** PDF cost comparison ikut format Commercial Bid Evaluation + quotation dilampirkan. */
async function janaCC(b, files, br) {
  await loadPdfLib();
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const doc = await PDFDocument.create();
  doc.setTitle('Cost comparison ' + b.id + ' ' + b.aktiviti);
  const font = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const TEAL = rgb(0.122, 0.294, 0.298), CORAL = rgb(0.91, 0.467, 0.42), INK = rgb(0.09, 0.19, 0.18), GREY = rgb(0.36, 0.43, 0.42), LINE = rgb(0.89, 0.87, 0.84), SOFT = rgb(0.957, 0.945, 0.925), GREEN = rgb(0.89, 0.945, 0.918), WHITE = rgb(1, 1, 1);
  const LW = 841.89, LH = 595.28, M = 36, W = 595.28, H = 841.89;
  const fit = (t, f, size, max) => { t = pdfTxt(t); while (t.length > 4 && f.widthOfTextAtSize(t, size) > max) t = t.slice(0, -4) + '...'; return t; };
  const sb = b.sebut, vs = sb.vendor, nv = vs.length, items = b.items || b.item;
  const tw = LW - 2 * M, wDesc = 190, wQ = 34, wU = 38, wR = 92;
  const wV = (tw - wDesc - wQ - wU - wR) / nv, wP = wV * 0.44, wA = wV - wP;
  const fs = nv > 3 ? 8 : 9;
  const xV = n => M + wDesc + wQ + wU + n * wV, xR = M + tw - wR;
  const murah = vs.reduce((m, v, n) => v.bayar < vs[m].bayar ? n : m, 0);
  let logoImg = null;
  if (br.logo) { try { const lb = b64ToBytes(br.logo.split(',')[1]); logoImg = /png/.test(br.logo.slice(0, 30)) ? await doc.embedPng(lb) : await doc.embedJpg(lb); } catch (e) { } }
  let pg, y;
  const txt = (t, x, yy, f, size, col) => pg.drawText(pdfTxt(t), { x, y: yy, size, font: f, color: col || INK });
  const rt = (t, xr, yy, f, size, col) => { t = pdfTxt(t); pg.drawText(t, { x: xr - f.widthOfTextAtSize(t, size), y: yy, size, font: f, color: col || INK }); };
  const thead = () => {
    pg.drawRectangle({ x: M, y: y - 30, width: tw, height: 40, color: TEAL });
    txt('Description', M + 5, y - 4, bold, fs, WHITE); txt('Qty', M + wDesc + 4, y - 4, bold, fs, WHITE); txt('Unit', M + wDesc + wQ + 4, y - 4, bold, fs, WHITE);
    vs.forEach((v, n) => {
      txt(fit('ABCDE'[n] + ' · ' + v.nama, bold, fs, wV - 8), xV(n) + 4, y + 1, bold, fs, n === sb.pilih ? rgb(0.97, 0.66, 0.6) : WHITE);
      txt(fit(v.tarikh ? 'Quotation ' + fmtDate(v.tarikh) : 'Quotation', font, fs - 1, wV - 8), xV(n) + 4, y - 10, font, fs - 1, rgb(0.8, 0.87, 0.87));
      rt('Unit Price', xV(n) + wP - 4, y - 23, bold, fs - 1, WHITE); rt('Amount (RM)', xV(n) + wV - 4, y - 23, bold, fs - 1, WHITE);
    });
    txt('Remarks', xR + 5, y - 4, bold, fs, WHITE);
    y -= 46;
  };
  const newPage = first => {
    pg = doc.addPage([LW, LH]); y = LH - 34;
    if (first) {
      pg.drawRectangle({ x: 0, y: LH - 84, width: LW, height: 84, color: TEAL });
      let tx = M;
      if (logoImg) { pg.drawCircle({ x: M + 28, y: LH - 42, size: 29, color: WHITE }); pg.drawImage(logoImg, { x: M + 5, y: LH - 65, width: 46, height: 46 }); tx = M + 72; }
      txt(fit(br.kelab || 'KSSPL', bold, 12, LW - tx - M), tx, LH - 30, bold, 12, WHITE);
      txt('COMMERCIAL BID EVALUATION', tx, LH - 53, bold, 18, CORAL);
      txt(fit((b.id === 'NEW' ? 'Draft' : b.id) + '  \u00b7  ' + b.aktiviti + '  \u00b7  Requested by ' + (b.pemohonNama || '') + (b.unit ? '  \u00b7  ' + b.unit : '') + (sb.perlu ? '  \u00b7  Needed by ' + fmtDate(sb.perlu) : ''), font, 10, LW - tx - M), tx, LH - 71, font, 10, rgb(0.85, 0.9, 0.9));
      y = LH - 110;
    }
    thead();
  };
  const hline = () => pg.drawLine({ start: { x: M, y: y - 6 }, end: { x: M + tw, y: y - 6 }, thickness: 0.5, color: LINE });
  newPage(true);
  items.forEach((it, k) => {
    if (y < 210) newPage(false);
    txt(fit(it.perkara, font, fs, wDesc - 10), M + 5, y, font, fs); txt(fit(String(it.kuantiti), font, fs, wQ - 6), M + wDesc + 4, y, font, fs); txt(fit(it.unit || '', font, fs, wU - 6), M + wDesc + wQ + 4, y, font, fs);
    vs.forEach((v, n) => { rt(money(v.harga[k]), xV(n) + wP - 4, y, font, fs); rt(money(it.kuantiti * v.harga[k]), xV(n) + wV - 4, y, font, fs); });
    hline(); y -= 18;
  });
  if (y < 230) newPage(false);
  const sumRow = (label, key, fill, strong) => {
    if (fill) pg.drawRectangle({ x: M, y: y - 6, width: tw, height: 18, color: fill });
    txt(label, M + 5, y, strong ? bold : font, fs);
    vs.forEach((v, n) => {
      if (key === 'bayar' && n === murah) pg.drawRectangle({ x: xV(n) + wP, y: y - 6, width: wA, height: 18, color: GREEN });
      rt(money(v[key]), xV(n) + wV - 4, y, strong ? bold : font, fs);
    });
    if (key === 'bayar') txt(fit('Lowest: ' + 'ABCDE'[murah], bold, fs, wR - 8), xR + 5, y, bold, fs, TEAL);
    hline(); y -= 18;
  };
  sumRow('TOTAL', 'total', SOFT, true); sumRow('LESS DISCOUNT', 'diskaun', null, false); sumRow('TOTAL AMOUNT TO BE PAID', 'bayar', SOFT, true);
  [['Location', 'lokasi'], ['Credit Term', 'kredit'], ['Delivery', 'hantar'], ['Validity', 'sah']].forEach(([lb, k]) => {
    txt(lb, M + 5, y, font, fs);
    vs.forEach((v, n) => txt(fit(v[k] || '-', font, fs, wV - 8), xV(n) + 4, y, font, fs));
    hline(); y -= 18;
  });
  y -= 6;
  const pv = vs[sb.pilih] || vs[0];
  const rec = sb.dipilih ? 'Selected vendor: ' + 'ABCDE'[sb.pilih] + ' \u00b7 ' + pv.nama + ', RM ' + money(pv.bayar) + (sb.pilihOleh ? ' (Asst. Treasurer: ' + sb.pilihOleh + ')' : '') + (sb.catatan ? '. ' + sb.catatan : '')
    : 'Lowest quote: ' + 'ABCDE'[sb.pilih] + ' \u00b7 ' + pv.nama + ', RM ' + money(pv.bayar) + '. Vendor to be selected by the Asst. Treasurer.';
  pg.drawRectangle({ x: M, y: y - 8, width: tw, height: 22, color: rgb(0.906, 0.937, 0.933) });
  txt(fit(rec, bold, 10, tw - 16), M + 8, y, bold, 10, TEAL);
  y -= 30;
  if (y < 110) { pg = doc.addPage([LW, LH]); y = LH - 60; }
  const t = b.ttd || {};
  const sig = [['Prepared by', 'Requestor', t.pemohon || { nama: b.pemohonNama }], ['Vendor selected by', 'Asst. Treasurer', t['Penolong Bendahari']], ['Recommended by', 'Treasurer', t['Bendahari']], ['Approved by', 'President', t['Presiden']]];
  const sw = (tw - 3 * 24) / 4;
  for (let i = 0; i < sig.length; i++) {
    const [k, per, o] = sig[i]; const x = M + i * (sw + 24);
    if (o && o.img) { try { const im = await doc.embedPng(b64ToBytes(o.img.split(',')[1])); const sc = Math.min(sw / im.width, 40 / im.height); pg.drawImage(im, { x, y: y - 4, width: im.width * sc, height: im.height * sc }); } catch (e) { } }
    y -= 0;
    pg.drawLine({ start: { x, y: y - 8 }, end: { x: x + sw, y: y - 8 }, thickness: 0.8, color: INK });
    txt(k, x, y - 21, bold, 9.5); txt(fit(per + (o && o.nama ? ' \u00b7 ' + o.nama : ''), font, 9, sw), x, y - 34, font, 9, GREY);
    if (o && o.masa) txt(fit(o.masa, font, 8, sw), x, y - 45, font, 8, GREY);
  }
  const stamp = 'Generated by Portal ' + (br.singkatan || 'KSSPL') + ' on ' + new Date().toLocaleString('en-GB') + ' \u00b7 ' + nv + ' quotations attached';
  doc.getPages().forEach(p0 => p0.drawText(fit(stamp, font, 8, LW - 2 * M), { x: M, y: 16, size: 8, font, color: GREY }));
  for (let n = 0; n < files.length; n++) {
    const f = files[n]; if (!f || !f.data) continue;
    const label = 'Quotation ' + 'ABCDE'[n] + ' \u00b7 ' + vs[n].nama + (vs[n].tarikh ? ' \u00b7 ' + fmtDate(vs[n].tarikh) : '');
    const bytes = b64ToBytes(f.data);
    if (f.mime === 'application/pdf') {
      try {
        const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
        const pages = await doc.copyPages(src, src.getPageIndices());
        pages.forEach((cp, k) => {
          doc.addPage(cp);
          if (k === 0) { const { width } = cp.getSize(); const lw = Math.min(width - 20, font.widthOfTextAtSize(pdfTxt(label), 9) + 16); cp.drawRectangle({ x: 10, y: 8, width: lw, height: 18, color: TEAL }); cp.drawText(fit(label, font, 9, lw - 16), { x: 18, y: 13, size: 9, font, color: WHITE }); }
        });
        continue;
      } catch (e) { }
      const ep = doc.addPage([W, H]);
      ep.drawText(fit(label, bold, 12, W - 2 * M), { x: M, y: H - M, size: 12, font: bold, color: TEAL });
      ep.drawText('This PDF could not be merged (it may be password-protected).', { x: M, y: H - M - 24, size: 11, font, color: CORAL });
      continue;
    }
    try {
      const img = f.mime === 'image/png' ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      const p2 = doc.addPage([W, H]);
      p2.drawRectangle({ x: 0, y: H - 44, width: W, height: 44, color: TEAL });
      p2.drawText(fit(label, bold, 11, W - 2 * M), { x: M, y: H - 28, size: 11, font: bold, color: WHITE });
      const sc = Math.min((W - 2 * M) / img.width, (H - 44 - 2 * M) / img.height, 1.5);
      p2.drawImage(img, { x: (W - img.width * sc) / 2, y: (H - 44 - img.height * sc) / 2, width: img.width * sc, height: img.height * sc });
    } catch (e) { }
  }
  const out = await doc.save();
  return URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
}

/** Butiran permohonan Beli barang (dalam budgetDetail). */
function barangInfo(b) {
  const sb = b.sebut || { vendor: [], pilih: 0 };
  const vs = sb.vendor, murah = vs.length ? vs.reduce((m, v, n) => v.bayar < vs[m].bayar ? n : m, 0) : -1;
  return '<dl class="kv"><dt>Type</dt><dd>Buy items</dd><dt>Needed by</dt><dd>' + (sb.perlu ? fmtDate(sb.perlu) : '-') + '</dd><dt>' + (b.akaun === LP ? 'Category' : 'Unit') + '</dt><dd>' + esc(b.unit || '-') + '</dd><dt>Purpose</dt><dd style="white-space:pre-line">' + esc(b.tujuan || '-') + '</dd></dl>' +
    '<div class="tbl-wrap"><table class="tbl" style="min-width:420px"><thead><tr><th scope="col">Item</th><th scope="col" class="r">Qty</th><th scope="col" class="r">Unit price</th><th scope="col" class="r">Total</th></tr></thead><tbody>' +
    b.item.map(i => '<tr><td>' + esc(i.perkara) + '</td><td class="r">' + esc(i.kuantiti) + ' ' + esc(i.unit || '') + '</td><td class="r">' + money(i.harga) + '</td><td class="r">' + money(i.jumlah) + '</td></tr>').join('') + '</tbody></table></div>' +
    '<h3 style="margin:4px 0 0">Quotations</h3><div class="tbl-wrap"><table class="tbl" style="min-width:460px"><thead><tr><th scope="col">Vendor</th><th scope="col">Quotation</th><th scope="col" class="r">Total</th><th scope="col" class="r">Discount</th><th scope="col" class="r">To pay</th></tr></thead><tbody>' +
    vs.map((v, n) => '<tr' + (sb.dipilih && n === sb.pilih ? ' style="background:#FFF8F6"' : '') + '><td><b>' + 'ABCDE'[n] + ' · ' + esc(v.nama) + '</b>' + (sb.dipilih && n === sb.pilih ? ' <span class="chip no">Selected</span>' : '') + (n === murah ? ' <span class="chip ok">Lowest</span>' : '') +
      '<div class="xs muted">' + esc([v.lokasi, v.kredit && 'Credit ' + v.kredit, v.hantar && 'Delivery ' + v.hantar, v.sah && 'Valid ' + v.sah].filter(Boolean).join(' · ')) + '</div></td>' +
      '<td>' + (v.fail && v.fail.url ? '<a href="' + esc(v.fail.url) + '" target="_blank" rel="noopener">' + (v.tarikh ? fmtDate(v.tarikh) : 'Open') + '</a>' : (v.tarikh ? fmtDate(v.tarikh) : '-')) + '</td>' +
      '<td class="r">' + money(v.total) + '</td><td class="r">' + money(v.diskaun) + '</td><td class="r"><b>' + money(v.bayar) + '</b></td></tr>').join('') + '</tbody></table></div>' +
    (sb.dipilih ? '<div class="note"><div><b>Vendor selected by ' + esc(sb.pilihOleh || 'Asst. Treasurer') + ':</b> ' + esc(vs[sb.pilih] ? vs[sb.pilih].nama : '') + (sb.catatan ? ' \u2014 ' + esc(sb.catatan) : '') + '</div></div>' : '<div class="note"><div>The Asst. Treasurer selects the vendor when reviewing.</div></div>') +
    '<button type="button" class="bprev" data-act="bb-print">Cost comparison PDF (with quotations)</button>';
}
function barangSelepas(b) {
  const vs = (b.sebut || {}).vendor || [], pv = vs[(b.sebut || {}).pilih] || {};
  const buka = b.status === 'Diluluskan';
  const bayar = (b.bayaran || []);
  return '<section class="card" style="display:flex;flex-direction:column;gap:14px"><h2>Payment & receiving</h2>' +
    '<div style="display:flex;flex-direction:column;gap:8px"><div class="row between"><b>1 · Payment to vendor (Treasurer)</b>' + (b.dibayar > 0 && b.baki < 0.01 ? '<span class="chip ok">Paid</span>' : b.dibayar > 0 ? '<span class="chip wait">Part paid</span>' : '<span class="chip wait">Waiting</span>') + '</div>' +
    '<span class="small muted">' + esc(pv.nama || '-') + ' · paid ' + rm(b.dibayar) + ' of ' + rm(b.jumlah) + '</span>' +
    bayar.map(t => '<div class="xs">' + fmtDate(t.tarikh) + ' · ' + rm(t.amaun) + ' · ' + esc(t.akaun) + (t.rujukan ? ' · Ref ' + esc(t.rujukan) : '') + (t.lampiran ? ' · <a href="' + esc(t.lampiran) + '" target="_blank" rel="noopener">Vendor receipt</a>' : '') + '</div>').join('') +
    (buka && can(KEWANGAN) && b.baki > 0.009 ? '<button class="btn block" data-act="bb-pay">Record payment to vendor</button>' : '') + '</div>' +
    '<div style="display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line);padding-top:12px"><div class="row between"><b>2 · Goods received (Asst. Treasurer)</b>' + (b.terima ? '<span class="chip ok">Received</span>' : '<span class="chip wait">Waiting</span>') + '</div>' +
    (b.terima ? '<span class="small muted">' + esc(b.terima.nama) + ' · ' + esc(b.terima.masa) + (b.terima.catatan ? ' · "' + esc(b.terima.catatan) + '"' : '') + '</span>'
      : buka && can(['Penolong Bendahari']) ? '<div class="f"><label for="bb-tc">Note (optional)</label><input id="bb-tc" maxlength="300" placeholder="e.g. All 3 items received in good condition"></div><button class="btn block" data-act="bb-terima">Mark goods received</button>'
      : '<span class="small muted">The Asst. Treasurer confirms when the items arrive.</span>') + '</div>' +
    (b.status === 'Selesai' ? '<div class="note"><div><b>Closed:</b> paid and received.</div></div>' : '<p class="xs muted" style="margin:0">The request closes automatically once it is fully paid and received.</p>') +
    '</section>';
}
function pilihVendorHtml(b) {
  const vs = (b.sebut || {}).vendor || [], murah = vs.length ? vs.reduce((m, v, n) => v.bayar < vs[m].bayar ? n : m, 0) : 0;
  return '<div class="f"><label>Select the vendor</label><div style="display:flex;flex-direction:column;gap:8px">' + vs.map((v, n) =>
    '<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;cursor:pointer;font-weight:500"><input type="radio" name="pilih-v" value="' + n + '"' + (n === murah ? ' checked' : '') + ' style="width:18px;height:18px">' +
    '<span style="flex:1"><b>' + 'ABCDE'[n] + ' · ' + esc(v.nama) + '</b>' + (n === murah ? ' <span class="chip ok">Lowest</span>' : '') + '<br><span class="xs muted">' + esc([v.kredit && 'Credit ' + v.kredit, v.hantar && 'Delivery ' + v.hantar].filter(Boolean).join(' · ')) + '</span></span><b>' + rm(v.bayar) + '</b></label>').join('') + '</div></div>';
}
function bbBayarForm() {
  const b = S.budget, pv = ((b.sebut || {}).vendor || [])[(b.sebut || {}).pilih] || {};
  const kat = list(S.settings['Kategori Keluar']);
  modal('Pay vendor: ' + b.id, '<form class="form" data-form="bbayar">' +
    '<div class="row"><div class="f"><label for="z-a">Amount (RM)</label><input id="z-a" name="amaun" type="number" step="0.01" min="0.01" required value="' + (b.baki > 0 ? b.baki.toFixed(2) : '') + '"></div>' +
    '<div class="f"><label for="z-k">From account</label><select id="z-k" name="akaun">' + opts(AKAUN) + '</select></div></div>' +
    '<div class="row"><div class="f"><label for="z-t">Date</label><input id="z-t" name="tarikh" type="date" value="' + ymd() + '"></div>' +
    '<div class="f"><label for="z-r">OctoBiz reference no.</label><input id="z-r" name="rujukan" maxlength="60"></div></div>' +
    '<div class="row"><div class="f"><label for="z-p">Vendor</label><input id="z-p" name="penerima" maxlength="80" value="' + esc(pv.nama || '') + '"></div>' +
    '<div class="f"><label for="z-c">Category</label><select id="z-c" name="kategori">' + opts(kat, kat.indexOf('Peralatan') >= 0 ? 'Peralatan' : kat.indexOf('Equipment') >= 0 ? 'Equipment' : 'Event') + '</select></div></div>' +
    '<label class="drop">' + I.up + '<span id="z-file-lbl">Vendor receipt / invoice (required)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#z-file-lbl"></label>' +
    '<button class="btn block" type="submit">Save payment</button></form>');
}

/* ---------- Event calendar ---------- */
const UNIT_WARNA = { 'Futsal': '#004E50', 'Football': '#2E6F5E', 'Badminton': '#3B5BA9', 'Bowling': '#8A4FA0', 'Fishing': '#C26A2E', 'Social': '#B84A3F', 'Netball': '#2F7D8C', 'Pickleball': '#4E7A2E', 'Golf': '#5C6B2E' };
function warnaUnit(u) { if (UNIT_WARNA[u]) return UNIT_WARNA[u]; const p = ['#004E50', '#3B5BA9', '#8A4FA0', '#C26A2E', '#2E6F5E', '#B84A3F']; let h = 0; String(u).split('').forEach(c => h = (h * 31 + c.charCodeAt(0)) >>> 0); return p[h % p.length]; }
function addDays(ymdStr, n) { const d = new Date(ymdStr + 'T00:00:00'); d.setDate(d.getDate() + n); return ymd(d); }
VIEWS.kalendar = async (v, p) => {
  const ev = S.kal && p.keep ? S.kal : (S.kal = await call('kalendar'));
  const now = new Date(); const ym = p.ym || ymd(now).slice(0, 7);
  const [Y, M] = ym.split('-').map(Number);
  const first = new Date(Y, M - 1, 1); const lead = (first.getDay() + 6) % 7;
  const start = new Date(Y, M - 1, 1 - lead); const today = ymd(now);
  const byDay = {};
  ev.forEach(e => {
    if (e.kelab) { for (let d = e.tarikh, k = 0; d <= (e.tarikhAkhir || e.tarikh) && k < 32; d = addDays(d, 1), k++) (byDay[d] = byDay[d] || []).push({ e, due: false }); return; }
    (byDay[e.tarikh] = byDay[e.tarikh] || []).push({ e, due: false });
    if (e.status !== 'Selesai') { const d = addDays(e.tarikh, 14); (byDay[d] = byDay[d] || []).push({ e, due: true }); }
  });
  const bolehTambah = !audit();
  const cells = []; const weeks = Math.ceil((lead + new Date(Y, M, 0).getDate()) / 7);
  for (let k = 0; k < weeks * 7; k++) {
    const d = new Date(start); d.setDate(start.getDate() + k); const key = ymd(d);
    const cls = key === today ? 'today' : (d.getMonth() !== M - 1 ? 'out' : '');
    cells.push('<div class="cday ' + cls + '"><span class="n">' + d.getDate() + (bolehTambah ? '<button type="button" class="cadd" aria-label="Add event on ' + esc(fmtDate(key)) + '" title="Add event" data-act="ev-add" data-t="' + key + '">+</button>' : '') + '</span>' + (byDay[key] || []).map(x => {
      if (x.e.kelab) return '<button type="button" class="cev club" style="--u:' + warnaUnit(x.e.unit) + '" title="' + esc(x.e.aktiviti + (x.e.masa ? ' · ' + x.e.masa : '')) + '" data-act="ev-view" data-id="' + esc(x.e.id) + '">' + esc(x.e.aktiviti) + '</button>';
      const lbl = x.due ? 'Receipts due: ' + x.e.aktiviti : x.e.aktiviti;
      const st = x.due ? '' : ' style="background:' + warnaUnit(x.e.unit) + ';border-color:' + warnaUnit(x.e.unit) + '"';
      return '<button type="button" class="cev' + (x.due ? ' due' : '') + '"' + st + ' title="' + esc(lbl) + '" data-act="kal-ev" data-id="' + esc(x.e.id) + '" data-m="' + (x.e.milik ? 1 : 0) + '">' + esc(lbl) + '</button>';
    }).join('') + '</div>');
  }
  const prev = ymd(new Date(Y, M - 2, 1)).slice(0, 7), next = ymd(new Date(Y, M, 1)).slice(0, 7);
  const up = ev.filter(e => (e.tarikhAkhir || e.tarikh) >= today).sort((a, b) => a.tarikh < b.tarikh ? -1 : 1).slice(0, 5);
  const hari = t => Math.round((new Date(t + 'T00:00:00') - new Date(today + 'T00:00:00')) / 86400000);
  const wd = t => new Date(t + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  v.innerHTML = head('Event Calendar', 'Club events, approved budgets &amp; receipt deadlines (14 days)',
    (bolehTambah ? '<button class="btn" data-act="ev-add" data-t="' + (ym === today.slice(0, 7) ? today : ym + '-01') + '">+ Add event</button>' : '') + '<div class="calnav"><button type="button" aria-label="Previous month" data-act="go" data-v="kalendar" data-ym="' + prev + '" data-keep="1">‹</button><span>' + namaBulan(ym) + '</span><button type="button" aria-label="Next month" data-act="go" data-v="kalendar" data-ym="' + next + '" data-keep="1">›</button></div>') +
    '<div class="calwrap"><section class="calbox"><div class="calhd"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div class="calgrid">' + cells.join('') + '</div></section>' +
    '<aside class="calside"><section class="card" style="display:flex;flex-direction:column;gap:4px"><h2>Upcoming</h2>' +
    (up.length ? up.map(e => { const n = Math.max(0, hari(e.tarikh)); return '<button type="button" class="upc" ' + (e.kelab ? 'data-act="ev-view"' : 'data-act="kal-ev" data-m="' + (e.milik ? 1 : 0) + '"') + ' data-id="' + esc(e.id) + '"><span class="ic' + (e.kelab ? ' club' : '') + '" style="background:' + warnaUnit(e.unit) + ';--u:' + warnaUnit(e.unit) + '" title="' + esc(e.unit) + '">' + esc((e.unit || '?').slice(0, 2).toUpperCase()) + '</span><div style="flex:1;display:flex;flex-direction:column"><span style="font-size:14px;font-weight:600">' + esc(e.aktiviti) + '</span><span class="xs muted">' + wd(e.tarikh) + (e.tempat ? ' · ' + esc(e.tempat) : '') + '</span></div><span class="d"' + (n <= 7 ? ' style="color:#B3432F"' : '') + '>' + n + '<small>' + (n === 1 ? 'DAY' : 'DAYS') + '</small></span></button>'; }).join('') : '<div class="small muted" style="padding:10px 0">No upcoming events.</div>') +
    '</section><section class="card" style="display:flex;flex-direction:column;gap:8px"><h2>Legend</h2>' +
    '<span class="lg"><i style="background:#004E50"></i>Budget event (coloured by unit)</span><span class="lg"><i style="background:#fff;border:1px solid #D6E3E0;border-left:4px solid #004E50"></i>Club event (no budget)</span><span class="lg"><i style="border:1.5px dashed #B3432F;background:#FFF8F6"></i>Receipt deadline</span><span class="lg"><i style="background:#DCEEED;border:1px solid #004E50"></i>Today</span></section></aside></div>';
};

/* ---------- Add event (calendar) ---------- */
function eventForm(t, e) {
  e = e || {};
  const exco = can(EXCO);
  const units = list(S.settings['Unit Sukan']);
  if (!exco) return '<div class="form"><p class="small" style="margin:0">Events appear on the calendar once their budget is approved by the Treasurer and President.</p>' +
    '<div class="evchoice">' + I.budget + '<div>Start a budget request for <b>' + esc(fmtDate(t)) + '</b>. The date will be filled in for you.</div></div>' +
    '<button type="button" class="btn block" data-act="ev-budget" data-t="' + esc(t) + '">Request budget for this date</button></div>';
  return '<form class="form" data-form="event"><input type="hidden" name="id" value="' + esc(e.id || '') + '">' +
    '<div class="f"><label for="ev-n">Event name</label><input id="ev-n" name="nama" required maxlength="150" value="' + esc(e.aktiviti || '') + '" placeholder="e.g. Monthly futsal night"></div>' +
    '<div class="row" style="align-items:stretch"><div class="f"><label for="ev-t">Date</label><input id="ev-t" name="tarikh" type="date" required value="' + esc(e.tarikh || t) + '"></div>' +
    '<div class="f"><label for="ev-a">End date <span class="muted">(optional)</span></label><input id="ev-a" name="tarikhAkhir" type="date" value="' + esc(e.tarikhAkhir || '') + '"></div></div>' +
    '<div class="row" style="align-items:stretch"><div class="f"><label for="ev-m">Time <span class="muted">(optional)</span></label><input id="ev-m" name="masa" maxlength="40" value="' + esc(e.masa || '') + '" placeholder="e.g. 8:00 pm"></div>' +
    '<div class="f"><label for="ev-u">Sports unit</label><select id="ev-u" name="unit">' + opts(units, e.unit || units[0]) + '</select></div></div>' +
    '<div class="f"><label for="ev-v">Venue</label><input id="ev-v" name="tempat" maxlength="150" value="' + esc(e.tempat || '') + '"></div>' +
    '<div class="f"><label for="ev-c">Notes <span class="muted">(optional)</span></label><textarea id="ev-c" name="catatan" rows="2" maxlength="500">' + esc(e.catatan || '') + '</textarea></div>' +
    (e.id ? '' : '<div class="evchoice">' + I.budget + '<div style="flex:1">Club event with <b>no money needed</b>. If the event needs club money, <button type="button" class="btn ghost sm" style="padding:0;min-height:0;text-decoration:underline" data-act="ev-budget">request a budget instead</button>.</div></div>') +
    '<div class="row" style="justify-content:flex-end">' + (e.id ? '<button type="button" class="btn danger" data-act="ev-del" data-id="' + esc(e.id) + '" style="margin-right:auto">Delete</button>' : '') +
    '<button type="button" class="btn out" data-act="modal-close">Cancel</button><button class="btn" type="submit">' + (e.id ? 'Save changes' : 'Add to calendar') + '</button></div></form>';
}
function kalEvent(id) { return (S.kal || []).find(x => x.id === id); }

/* ---------- Senarai permohonan ---------- */
VIEWS.budget = async (v, p) => {
  const skop = p.skop || 'saya';
  const rows = await call('listBudget', { skop: skop === 'semua' ? '' : skop });
  v.innerHTML = head(ajk() ? 'My Requests' : 'Budget Requests', '', '<button class="btn" data-act="go" data-v="budgetBaru">+ Request Budget</button>') +
    (ajk() ? '' : '<div class="tabs"><button class="' + (skop === 'saya' ? 'on' : '') + '" data-act="go" data-v="budget" data-skop="saya">My requests</button>' +
    '<button class="' + (skop === 'semua' ? 'on' : '') + '" data-act="go" data-v="budget" data-skop="semua">All</button></div>') +
    budgetList(rows);
};
function budgetList(rows) {
  if (!rows.length) return '<div class="card empty">No requests.</div>';
  return '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">' + rows.map(b =>
    '<button class="list-item" data-act="go" data-v="' + (b.lebihanStatus === 'Menunggu' ? 'resitDetail' : 'budgetDetail') + '" data-id="' + esc(b.id) + '">' +
    '<div class="row between" style="gap:8px"><span class="xs muted">' + esc(b.id) + ' · ' + fmtDate(b.dicipta) + '</span>' + (b.lebihanStatus === 'Menunggu' ? statusPill('Menunggu: lebihan belanja') : statusPill(b.status)) + '</div>' +
    '<b style="font-size:15px">' + esc(b.aktiviti) + '</b>' + (b.akaun === LP ? '<span class="chip lp" style="align-self:flex-start">Lumut Port</span>' : '') +
    '<div class="row between"><span class="small muted">' + esc(b.pemohonNama) + (b.unit ? ' · ' + esc(b.unit) : '') + '</span><b class="display" style="font-size:22px">' + rm(b.jumlah) + '</b></div>' +
    stepBars(b) + '</button>').join('') + '</div>';
}

VIEWS.kelulusan = async (v) => {
  const rows = await call('listBudget', { skop: 'giliran' });
  S.giliran = rows.length; renderNav();
  v.innerHTML = head('Budget Approval', 'Signed in as ' + esc(roleEn(S.user.jawatan))) +
    (rows.length ? '<p class="small muted" style="margin:0">' + rows.length + ' items waiting for your action.</p>' + budgetList(rows) : '<div class="card empty">No requests waiting for your approval.</div>');
};

/* ---------- Butiran permohonan ---------- */
VIEWS.budgetDetail = async (v, p) => {
  const b = await call('getBudget', { id: p.id }); S.budget = b;
  const pemohon = String(b.pemohonEmel).toLowerCase() === String(S.user.emel).toLowerCase();
  const isB = b.jenis === 'Barang';
  const giliranSaya = !!b.pelaku && b.pelaku === S.user.jawatan && !(pemohon && !isB);
  const okTxt = r => isB ? ({ 'Penolong Bendahari': 'Vendor selected', 'Bendahari': 'Recommended' }[r] || 'Approved') : 'Approved';
  const tl = aliranB(b).map((r, i) => {
    const rec = b.kelulusan.slice().reverse().find(k => k.peranan === r && k.tindakan !== 'Terima barang');
    let dot = '', txt = roleEn(r) + ': Pending', sub = '';
    if (b.status === 'Ditolak' && rec && rec.tindakan === 'Tolak' && i === b.langkah) { dot = 'no'; txt = roleEn(r) + ': Rejected'; }
    else if (b.status === 'Perlu Pinda' && i === b.langkah) { dot = 'no'; txt = roleEn(r) + ': Changes requested'; }
    else if (i < b.langkah || b.status === 'Diluluskan' || b.status === 'Selesai') { dot = 'ok'; txt = roleEn(r) + ': ' + okTxt(r); }
    else if (i === b.langkah && /^Menunggu/.test(b.status)) { dot = 'cur'; txt = roleEn(r) + ': Waiting'; }
    if (rec && dot && dot !== 'cur') sub = (rec.ulasan ? '"' + esc(rec.ulasan) + '" · ' : '') + esc(rec.nama) + ' · ' + esc(rec.masa);
    return '<li><span class="dot ' + dot + '">' + (dot === 'ok' ? I.check : i + 1) + '</span><div style="padding-top:4px"><div style="font-weight:600;font-size:14px">' + txt + '</div>' + (sub ? '<div class="xs muted">' + sub + '</div>' : '') + '</div></li>';
  }).join('');
  v.innerHTML = head(b.aktiviti, esc(b.id) + ' · requested by ' + esc(b.pemohonNama) + ' · ' + fmtDate(b.dicipta),
    ((!audit() && b.status !== 'Selesai' && (can(EXCO) || (pemohon && (/^Menunggu/.test(b.status) || b.status === 'Perlu Pinda' || b.status === 'Ditolak')))) ? '<button class="btn out" style="color:var(--red);border-color:var(--red)" data-act="bud-del">Delete</button>' : '') +
    '<button class="btn out" data-act="back">← Back</button>') +
    '<div class="cols"><div style="flex:3 1 420px;display:flex;flex-direction:column;gap:16px">' +
    '<section class="card" style="display:flex;flex-direction:column;gap:14px"><div class="row between"><span class="row" style="gap:6px">' + statusPill(b.status) + lpTag(b) + '</span><span class="display" style="font-size:34px;font-weight:800">' + rm(b.jumlah) + '</span></div>' +
    (isB ? barangInfo(b) : '<dl class="kv"><dt>Event date</dt><dd>' + fmtDate(b.tarikhEvent) + '</dd><dt>' + (b.akaun === LP ? 'Category' : 'Unit') + '</dt><dd>' + esc(b.unit || '-') + '</dd><dt>Purpose</dt><dd style="white-space:pre-line">' + esc(b.tujuan || '-') + '</dd></dl>' +
    (b.tempat ? '<div class="small muted" style="margin-top:-8px">Venue: ' + esc(b.tempat) + '</div>' : '') + budgetItemsTable(b) +
    '<button type="button" class="bprev" data-act="bud-print">Budget PDF (print / save)</button>') +
    (b.lampiran.length ? '<div class="row small">' + b.lampiran.map((f, n) => '<a href="' + esc(f.url) + '" target="_blank" rel="noopener" class="btn out sm">Quotation ' + (n + 1) + '</a>').join('') + '</div>' : '') +
    '</section>' +
    (giliranSaya ? '<section class="card form"><h2>Your action (' + esc(roleEn(S.user.jawatan)) + (b.pelaku !== b.giliran ? ', for the ' + esc(roleEn(b.giliran)) + ' — the applicant' : '') + ')</h2>' +
      (isB && S.user.jawatan === 'Penolong Bendahari' ? pilihVendorHtml(b) : '') +
      '<div class="f"><label for="a-ul">' + (isB && S.user.jawatan === 'Penolong Bendahari' ? 'Reason / comments (required if not the lowest, or to reject)' : 'Comments (required to reject / request changes)') + '</label><textarea id="a-ul" rows="2" maxlength="500"></textarea></div>' +
      '<div class="row"><button class="btn danger" data-act="budget-act" data-t="tolak" style="flex:1">Reject</button><button class="btn out" data-act="budget-act" data-t="pinda" style="flex:1">Request changes</button></div>' +
      '<button class="btn block" data-act="budget-act" data-t="lulus" style="min-height:52px;font-size:16px">' + (isB ? ({ 'Penolong Bendahari': 'Select vendor & send on', 'Bendahari': 'Recommend' }[S.user.jawatan] || 'Approve') : 'Approve') + '</button></section>' : '') +
    (pemohon && b.status === 'Perlu Pinda' ? '<button class="btn coral block" data-act="go" data-v="budgetBaru" data-id="' + esc(b.id) + '">Edit & resubmit</button>' : '') +
    (isB && (b.status === 'Diluluskan' || b.status === 'Selesai') ? barangSelepas(b) : '') +
    (!isB && (b.status === 'Diluluskan' || b.status === 'Selesai') ? '<button class="btn block" data-act="go" data-v="resitDetail" data-id="' + esc(b.id) + '">' + (b.status === 'Selesai' ? 'View receipts, payments & report' : 'Receipts & payments for this event') + '</button>' : '') +
    '</div><section class="card" style="flex:2 1 300px;align-self:flex-start;display:flex;flex-direction:column;gap:14px"><h2>Approval flow</h2><ol class="timeline">' + tl + '</ol>' +
    (b.kelulusan.length ? '<details><summary class="small" style="cursor:pointer;font-weight:600">Full history (' + b.kelulusan.length + ')</summary><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">' +
      b.kelulusan.map(k => '<div class="xs"><b>' + esc(roleEn(k.peranan)) + '</b> — ' + esc(actEn(k.tindakan)) + ' · ' + esc(k.nama) + ' · ' + esc(k.masa) + (k.ulasan ? '<br><span class="muted">"' + esc(k.ulasan) + '"</span>' : '') + '</div>').join('') + '</div></details>' : '') +
    '</section></div>';
};

async function actBudget(t) {
  const ulasan = ($('#a-ul') || {}).value || '';
  if (t !== 'lulus' && !ulasan.trim()) return toast('Please write a comment / reason first.', true);
  const isB = S.budget && S.budget.jenis === 'Barang';
  let pilih;
  if (isB && t === 'lulus' && S.user.jawatan === 'Penolong Bendahari') {
    const r = $('input[name="pilih-v"]:checked'); if (!r) return toast('Please select the vendor.', true);
    pilih = Number(r.value);
    const vs = S.budget.sebut.vendor, murah = vs.reduce((m, v, n) => v.bayar < vs[m].bayar ? n : m, 0);
    if (pilih !== murah && !ulasan.trim()) return toast('This vendor is not the lowest quote. Please write the reason.', true);
  }
  const label = t === 'lulus' ? (isB ? ({ 'Penolong Bendahari': 'Select vendor & send on', 'Bendahari': 'Recommend' }[S.user.jawatan] || 'Approve') : 'Approve') : { tolak: 'Reject', pinda: 'Request changes' }[t];
  if (!(await confirmBox(label + ': this request?', 'This action is recorded under your name and emails are sent automatically.', label, t === 'tolak'))) return;
  const nb = await run('Saving…', () => call('actBudget', { id: S.params.id, tindakan: t, ulasan, pilih }));
  toast('Recorded: ' + nb.status);
  go('budgetDetail', { id: nb.id });
}

/* ---------- Resit event ---------- */
VIEWS.resit = async (v) => {
  const rows = (await call('listBudget', { skop: 'lulus' })).filter(b => b.jenis !== 'Barang');
  const buka = rows.filter(b => b.status !== 'Selesai'), tutup = rows.filter(b => b.status === 'Selesai');
  const card = b => '<button class="list-item" data-act="go" data-v="resitDetail" data-id="' + esc(b.id) + '"><div class="row between"><span class="xs muted">' + esc(b.id) + (b.unit ? ' · ' + esc(b.unit) : '') + '</span>' +
    (b.status === 'Selesai' ? '<span class="chip grey">Closed</span>' : b.hantarAkhir ? '<span class="chip wait">Submitted · to verify</span>' : '<span class="chip ok">Open for receipts</span>') + '</div><b>' + esc(b.aktiviti) + '</b>' + (b.akaun === LP ? '<span class="chip lp" style="align-self:flex-start">Lumut Port</span>' : '') + '<span class="small muted">Budget ' + rm(b.jumlah) + ' · ' + fmtDate(b.tarikhEvent) + ' · Owner: ' + esc(b.pemohonNama) + '</span></button>';
  v.innerHTML = head(ajk() ? 'Event Receipts' : 'Receipts & Payments', 'Any member can add receipts once a budget is approved. The owner does the final submit.') +
    (buka.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">' + buka.map(card).join('') + '</div>' : '<div class="card empty">No open events.</div>') +
    (tutup.length ? '<h2>Closed</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">' + tutup.map(card).join('') + '</div>' : '');
};

/* ---------- Budget line & budget vs actual ---------- */
function barisData(b) {
  const groups = []; const parts = [...new Set(b.item.map(i => i.bahagian || ''))];
  parts.forEach(pt => {
    const its = b.item.map((i, idx) => Object.assign({ idx }, i)).filter(i => (i.bahagian || '') === pt);
    const hf = hurufKat(its.map(i => i.seksyen || 'D'));
    KAT.forEach(([k, n]) => {
      const rows = its.filter(i => (i.seksyen || 'D') === k); if (!rows.length) return;
      groups.push({ k, huruf: hf[k], label: (parts.length > 1 && pt ? pt + ' · ' : '') + hf[k] + ' · ' + n, lines: rows.map(i => ({ v: String(i.idx), label: i.perkara, budget: num(i.jumlah) })) });
    });
  });
  const adaE = groups.some(g => g.k === 'E');
  const sah = b.resit.filter(r => r.status !== 'Ditolak');
  const spent = {}; sah.forEach(r => { const k = r.baris || ''; spent[k] = (spent[k] || 0) + num(r.amaun); });
  return { groups, adaE, spent, sah };
}
function num(v) { const n = Number(v); return isFinite(n) ? n : 0; }
function barisLabel(b, v) {
  if (v === 'E') return 'Contingency (not budgeted item)';
  if (v === '' || v === undefined) return 'Not assigned';
  const d = barisData(b); for (const g of d.groups) for (const l of g.lines) if (l.v === v) return g.label + ' · ' + l.label;
  return 'Not assigned';
}
function barisOptions(b, sel) {
  const d = barisData(b);
  if (sel === 'E' && d.adaE) sel = d.groups.find(g => g.k === 'E').lines[0].v;
  return d.groups.map(g => '<optgroup label="' + esc(g.label) + '">' + g.lines.map(l => '<option value="' + l.v + '"' + (sel === l.v ? ' selected' : '') + '>' + esc(l.label) + ' — budget ' + rm(l.budget) + '</option>').join('') + '</optgroup>').join('') +
    (d.adaE ? '' : '<optgroup label="Contingency"><option value="E"' + (sel === 'E' ? ' selected' : '') + '>Contingency (not in budget)</option></optgroup>');
}
function barisInfo() {
  const f = $('[data-form="resit"]'), box = $('#bl-box'); if (!f || !box || !S.bud) return;
  const v = f.baris.value, amt = Math.max(0, num(f.amaun.value));
  if (v === '') { box.hidden = true; return; }
  const d = barisData(S.bud);
  let bud = 0; for (const g of d.groups) for (const l of g.lines) if (l.v === v) bud = l.budget;
  const spent = d.spent[v] || 0, after = spent + amt, over = after - bud;
  const pool = d.groups.filter(g => g.k === 'E').reduce((a, g) => a + g.lines.reduce((x, l) => x + l.budget, 0), 0);
  const poolLeft = Math.max(0, pool - bvaKira(S.bud).used);
  box.hidden = false; box.className = 'bl-box' + (over > 0.004 ? ' over' : '');
  box.innerHTML = '<div class="ln"><span>Budgeted</span><b>' + (v === 'E' && !bud ? '–' : rm(bud)) + '</b></div><div class="ln"><span>Already spent</span><b>' + rm(spent) + '</b></div><div class="ln"><span>With this receipt</span><b>' + rm(after) + '</b></div>' +
    '<div class="bl-bar"><i style="width:' + (bud ? Math.min(100, after / bud * 100) : 100) + '%"></i></div>' +
    (over > 0.004 ? '<b style="color:#B3432F">Over by ' + rm(over) + '</b><span class="xs muted">' + (v === 'E' || (d.groups.find(g => g.lines.some(l => l.v === v)) || {}).k === 'E' ? 'Contingency is over its budget.' : poolLeft >= over - 0.004 ? 'Contingency can cover this (' + rm(poolLeft) + ' left). It will show red with “Covered by contingency”.' : 'More than the contingency left (' + rm(poolLeft) + '). If the event total goes over budget, the President must approve.') + '</span>'
      : '<b style="color:#2E6F5E">' + rm(-over) + ' left in this line</b>');
}
/** Kira budget vs actual: setiap kategori, lebihan ditampung Contingency mengikut susunan. */
function bvaKira(b) {
  const d = barisData(b);
  const pool = d.groups.filter(g => g.k === 'E').reduce((a, g) => a + g.lines.reduce((x, l) => x + l.budget, 0), 0);
  const directE = d.groups.filter(g => g.k === 'E').reduce((a, g) => a + g.lines.reduce((x, l) => x + (d.spent[l.v] || 0), 0), 0) + (d.spent.E || 0);
  let used = directE; const cover = [];
  const cats = d.groups.map(g => {
    const lines = g.lines.map(l => ({ v: l.v, label: l.label, budget: l.budget, actual: d.spent[l.v] || 0, n: d.sah.filter(r => r.baris === l.v).length, pic: (b.item[+l.v] || {}).pic || [] }));
    const budget = lines.reduce((a, l) => a + l.budget, 0), actual = lines.reduce((a, l) => a + l.actual, 0), over = actual - budget;
    let cov = 0;
    if (g.k !== 'E' && over > 0.004) { cov = Math.max(0, Math.min(over, pool - used)); used += cov; if (cov > 0.004) cover.push({ label: g.label, amt: cov }); }
    return { k: g.k, huruf: g.huruf, label: g.label, lines, budget, actual, over, cov };
  });
  return { d, cats, pool, directE, used, cover, unassigned: d.spent[''] || 0, nUnassigned: d.sah.filter(r => !r.baris).length };
}
function bvaHtml(b) {
  const x = bvaKira(b); if (!x.cats.length) return '';
  const m = n => money(n), df = n => Math.abs(n) < 0.005 ? '<span class="muted">0.00</span>' : '<span class="' + (n > 0 ? 'up' : 'dn') + '">' + (n > 0 ? '+' : '−') + money(Math.abs(n)) + '</span>';
  const bar = (bud, act, cls) => '<div class="bl-bar" style="min-width:70px"><i class="' + (cls || (act > bud + 0.004 ? 'r' : '')) + '" style="width:' + (bud ? Math.min(100, act / bud * 100) : (act ? 100 : 0)) + '%"></i></div>';
  const tot = b.jumlahResit - b.jumlah;
  const bolehPic = b.status === 'Diluluskan' && !b.dikunci && !audit() && (sama(b.pemohonEmel, S.user.emel) || can(EXCO) || (b.akaun === LP && (sm() || b.wakilSm || sama(b.rootEmel, S.user.emel))));
  const picHtml = l => (l.pic.length ? '<div class="xs" style="color:var(--teal);font-weight:600;margin-top:2px">Looked after by ' + l.pic.map(x => esc(x.nama)).join(', ') + '</div>' : '') +
    (bolehPic ? '<button type="button" class="btn ghost sm" style="min-height:28px;padding:0 6px;margin-left:-6px" data-act="line-pic" data-v="' + esc(l.v) + '">' + (l.pic.length ? 'Change AJK' : 'Assign AJK') + '</button>' : '');
  const tiles = [['Approved budget', rm(b.jumlah)], ['Actual (receipts)', rm(b.jumlahResit)], ['Contingency used', x.pool || x.used ? rm(x.used) + (x.pool ? ' of ' + rm(x.pool) : '') : '–'], ['Result', tot > 0.004 ? '<span class="up">' + rm(tot) + ' over</span>' : '<span class="dn">' + rm(-tot) + ' under</span>']];
  const secs = x.cats.filter(c => c.k !== 'E').map(c => '<div class="sec"><div class="sh"><span class="lt">' + esc(c.huruf) + '</span><b style="flex:1">' + esc(c.label.replace(/^(.* · )?[A-E] · /, '$1')) + '</b>' +
    (c.over > 0.004 ? '<span class="tag-red">Over ' + rm(c.over) + '</span>' + (c.cov > 0.004 ? ' <span class="tag-cov">Covered by contingency ' + rm(c.cov) + '</span>' : '') : (c.actual ? '<span class="tag-ok">Within budget</span>' : '')) + '</div>' +
    '<div class="tbl-wrap"><table><thead><tr><th style="width:38%">Line</th><th>Budget</th><th>Actual</th><th>Diff.</th><th style="width:22%">Progress</th></tr></thead><tbody>' +
    c.lines.map(l => '<tr><td>' + esc(l.label) + (l.n ? ' <span class="xs muted">· ' + l.n + (l.n === 1 ? ' receipt' : ' receipts') + '</span>' : '') + picHtml(l) + '</td><td>' + m(l.budget) + '</td><td><b>' + m(l.actual) + '</b></td><td>' + df(l.actual - l.budget) + '</td><td>' + bar(l.budget, l.actual) + '</td></tr>').join('') +
    '</tbody><tfoot><tr><td>Subtotal</td><td>' + m(c.budget) + '</td><td>' + m(c.actual) + '</td><td>' + df(c.over) + '</td><td>' + bar(c.budget, c.actual) + '</td></tr></tfoot></table></div></div>').join('');
  const e = x.cats.find(c => c.k === 'E');
  const conRows = (x.directE > 0.004 ? [['Items not in the budget', x.directE]] : []).concat(x.cover.map(cv => [cv.label.replace(/^(.* · )?([A-E]) · /, '$1$2 · ') + ' overspend', cv.amt]));
  const con = (e || x.used > 0.004) ? '<div class="sec"><div class="sh"><span class="lt">' + esc(e ? e.huruf : '·') + '</span><b style="flex:1">Contingency' + (e ? '' : ' (not budgeted)') + '</b>' +
    (x.used > x.pool + 0.004 ? '<span class="tag-red">Over ' + rm(x.used - x.pool) + '</span>' : '<span class="tag-ok">' + rm(x.pool - x.used) + ' left</span>') + '</div>' +
    '<div class="tbl-wrap"><table><thead><tr><th style="width:60%">Used for</th><th>Amount</th><th style="width:22%">Progress</th></tr></thead><tbody>' +
    (conRows.length ? conRows.map(r => '<tr><td>' + esc(r[0]) + '</td><td><b>' + m(r[1]) + '</b></td><td><br></td></tr>').join('') : '<tr><td class="muted">Not used</td><td>0.00</td><td><br></td></tr>') +
    '</tbody><tfoot><tr><td>Used of ' + m(x.pool) + '</td><td>' + m(x.used) + '</td><td>' + bar(x.pool, x.used, x.used > x.pool + 0.004 ? 'r' : 'o') + '</td></tr></tfoot></table></div></div>' : '';
  const un = x.unassigned > 0.004 ? '<div class="note">' + x.nUnassigned + (x.nUnassigned === 1 ? ' receipt' : ' receipts') + ' (' + rm(x.unassigned) + ') not assigned to a budget line yet. Choose the line on each receipt below.</div>' : '';
  return '<section class="card bva"><div class="row between"><h2>Budget vs actual</h2><span class="xs muted">Rejected receipts not counted</span></div>' +
    '<div class="tiles">' + tiles.map(t => '<div><div class="xs muted">' + t[0] + '</div><b style="font-size:15px">' + t[1] + '</b></div>').join('') + '</div>' + un + secs + con + '<button type="button" class="bprev" style="width:100%;margin-top:14px" data-act="bud-print">Budget PDF (print / save)</button></section>';
}
const LBL_BAYAR = { Pendahuluan: 'Advance', Vendor: 'Direct vendor', OctoBiz: 'Direct vendor', Tuntutan: 'Pay & claim', Finance: 'Finance paid vendor' };
const ST_RESIT = { Semakan: ['wait', 'In review'], Disahkan: ['ok', 'Verified'], Ditolak: ['no', 'Rejected'] };
VIEWS.resitDetail = async (v, p) => {
  const b = await call('getBudget', { id: p.id });
  if (b.jenis === 'Barang') return go('budgetDetail', { id: b.id });
  S.bud = b;
  const buka = b.status === 'Diluluskan' && !b.dikunci;
  const kew = can(KEWANGAN) && buka;
  const isLp = b.akaun === LP;
  const tutupOk = (can(KEWANGAN) || (isLp && sm())) && buka;
  const finOk = isLp && buka && (can(EXCO) || ec());
  const milik = String(b.pemohonEmel).toLowerCase() === String(S.user.emel).toLowerCase();
  const bolehTambah = buka && !audit() && (!b.hantarAkhir || can(KEWANGAN));
  const pct = b.had ? Math.min(100, b.jumlahResit / b.had * 100) : 0;
  const bakiTxt = b.baki > 0.009 ? 'Club needs to pay ' + rm(b.baki) : b.baki < -0.009 ? 'Member needs to return ' + rm(-b.baki) : 'Balanced';
  const lebih = Math.max(0, b.jumlahResit - b.jumlah);
  const LS = isLp ? { Menunggu: 'Menunggu Pengurus Kanan', Lulus: 'Approved by Senior Manager', Ditolak: 'Rejected by Senior Manager' } : { Menunggu: 'Menunggu Presiden', Lulus: 'Approved by President', Ditolak: 'Rejected by President' };
  const pemegang = [...new Set(b.bayaran.filter(t => t.bayaran === 'Pendahuluan').map(t => (t.perkara.split(' — ')[1] || '').trim()).filter(Boolean))];
  const tolak = b.resit.filter(r => r.status === 'Ditolak').length;
  const resitSah = b.resit.filter(r => r.status !== 'Ditolak').length;
  const trailBelum = b.trail ? b.trail.holders.filter(h => h.level > 0 && Math.abs(h.pegang) > 0.009).length + b.trail.log.filter(a => a.status === 'Menunggu').length : 0;
  const trailSiap = !trailBelum;
  let leb = '';
  if (lebih > 0.001 || b.lebihanStatus) {
    leb = '<section class="card form" style="border:2px solid var(--coral)"><div class="row between"><h2>Overspend</h2>' + (b.lebihanStatus ? statusPill(LS[b.lebihanStatus]) : '') + '</div>' +
      '<p class="small" style="margin:0">Receipts ' + rm(b.jumlahResit) + ' exceed the budget ' + rm(b.jumlah) + ' by <b>' + rm(lebih) + '</b>.' + (b.lebihanStatus === 'Lulus' ? ' The President approved an overspend of ' + rm(b.lebihanAmaun) + '.' : '') + '</p>' +
      (b.perluLebihan && kew ? '<div class="f"><label for="le-ul">Reason for overspend</label><textarea id="le-ul" rows="2" maxlength="300"></textarea></div><button class="btn coral" data-act="lebihan-mohon">Ask the President to approve</button>' : '') +
      (b.perluLebihan && !kew && !b.lebihanStatus ? '<p class="xs muted" style="margin:0">The Treasurer needs to ask the President to approve the overspend.</p>' : '') +
      (b.lebihanStatus === 'Menunggu' && S.user.jawatan === b.pelakuLebihan && String(b.pemohonEmel).toLowerCase() !== String(S.user.emel).toLowerCase() ? '<div class="f"><label for="le-ul">Comments (required to reject)</label><textarea id="le-ul" rows="2" maxlength="300"></textarea></div>' +
        '<div class="row"><button class="btn danger" style="flex:1" data-act="lebihan-putus" data-t="tolak">Reject overspend</button><button class="btn" style="flex:1" data-act="lebihan-putus" data-t="lulus">Approve overspend</button></div>' : '') +
      (b.lebihanStatus === 'Ditolak' ? '<div class="note warn">Overspend rejected. The club only pays up to ' + rm(b.had) + '; the rest cannot be claimed.</div>' : '') + '</section>';
  }
  const sebab = [];
  if (!b.hantarAkhir) sebab.push('Owner has not done the final submit yet.');
  if (b.resit.some(r => r.status !== 'Disahkan')) sebab.push('Some receipts are not verified yet.');
  if (b.lebihanStatus === 'Menunggu') sebab.push('Overspend waiting for the President\'s decision.'); else if (b.perluLebihan) sebab.push('Overspend needs the President\'s approval.');
  if (b.resit.length && Math.abs(b.baki) > 0.009) sebab.push(bakiTxt + '.');
  if (isLp && b.trail) { const hp = b.trail.holders.filter(h => Math.abs(h.pegang) > 0.009); if (hp.length) sebab.push('Balances to return: ' + hp.map(h => h.nama + ' ' + rm(h.pegang)).join(', ') + (Math.abs(b.trail.holders[0].pegang) > 0.009 ? ' (record the balance back to Finance).' : '.')); }
  const fsList = [[resitSah > 0, 'At least one receipt added'], [b.foto.length >= 3, b.foto.length + ' of 3 event photos added'], [!(b.claimBelum > 0), b.claimBelum > 0 ? 'Claims not paid back yet: ' + rm(b.claimBelum) : 'All member claims paid back'], [!tolak, tolak ? tolak + ' rejected receipt' + (tolak > 1 ? 's need' : ' needs') + ' re-upload' : 'No rejected receipts'], [trailSiap, trailSiap ? 'Money trail settled (everyone below holds RM 0)' : 'Money trail: ' + trailBelum + ' still holding money or waiting to confirm']];
  const jalur = (tajuk, items, to, label) => '<section class="card jalur"><div style="flex:1 1 300px;display:flex;flex-direction:column;gap:6px"><h2 style="font-size:15px;margin:0">' + tajuk + '</h2>' + items.map(t => '<div class="chk"><b style="color:var(--red)">!</b><span>' + esc(t) + '</span></div>').join('') + '</div><div class="row" style="gap:8px">' + (b.trail && !trailSiap ? '<button class="btn out sm" data-act="lompat" data-to="trail-card">See Money trail</button>' : '') + '<button class="btn sm" data-act="lompat" data-to="' + to + '">' + label + '</button></div></section>';
  const fsBelum = fsList.filter(x => !x[0]).map(x => x[1]);
  const strip = buka && milik && !b.hantarAkhir && fsBelum.length ? jalur('Before you can do the final submit', fsBelum, 'fs-card', 'Go to final submit') : buka && tutupOk && b.hantarAkhir && sebab.length ? jalur('Before you can close this event', sebab, 'tutup-card', 'Go to close event') : '';
  const stTop = b.status === 'Selesai' ? ['grey', 'Closed & locked'] : b.hantarAkhir ? ['wait', 'Submitted · to verify'] : ['ok', 'Open for receipts'];
  const av = b.penyumbang.slice(0, 3).map(n => '<span class="avatar" style="width:30px;height:30px;font-size:11px;margin-left:-6px;border:2px solid #004E50">' + esc(initials(n)) + '</span>').join('') + (b.penyumbang.length > 3 ? '<span class="avatar" style="width:30px;height:30px;font-size:11px;margin-left:-6px;border:2px solid #004E50;background:#fff;color:#004E50">+' + (b.penyumbang.length - 3) + '</span>' : '');
  v.innerHTML = '<div class="row between">' + (lpOnly() ? '<button class="btn out sm" data-act="go" data-v="rumahEc">← Lumut Port events</button>' : '<button class="btn out sm" data-act="go" data-v="resit">← All events</button>') + '<span class="chip ' + stTop[0] + '">' + stTop[1] + '</span></div>' +
    '<section class="hero' + (isLp ? ' lp' : '') + '" style="flex-direction:column;align-items:stretch;gap:14px"><div>' + (isLp ? '<span class="chip" style="background:#fff;color:#1D3F6E;font-weight:700;margin-bottom:6px">Lumut Port event</span>' : '') + '<div class="lbl">' + esc(b.id) + ' · Owner: ' + esc(b.pemohonNama) + (isLp && b.unit ? ' · ' + esc(b.unit) : '') + '</div><h1 style="color:#fff">' + esc(b.aktiviti) + '</h1>' +
    (b.penyumbang.length ? '<div class="row" style="gap:10px;margin-top:6px"><span class="row" style="gap:0;padding-left:6px">' + av + '</span><span class="xs" style="color:#C9DADA">' + b.penyumbang.length + (b.penyumbang.length === 1 ? ' member' : ' members') + ' adding receipts</span></div>' : '') + '</div>' +
    '<div style="background:rgba(0,0,0,.18);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px">' +
    '<div class="row between small"><span style="color:#C9DADA">Receipts / approved budget</span><b>' + rm(b.jumlahResit) + ' / ' + rm(b.had) + '</b></div>' +
    '<div class="progress" style="background:rgba(255,255,255,.15)"><div style="width:' + pct + '%"></div></div>' +
    '</div></section>' + strip +
    (buka && !b.hantarAkhir ? '<div class="note">Receipts can be added anytime after approval, even before the event ends. Final submit by the owner is due <b>&nbsp;14 days after the event&nbsp;</b>' + (b.tarikhAkhirResit ? '(' + fmtDate(b.tarikhAkhirResit) + ')' : '') + '.</div>' : '') +
    (isLp ? '<div class="note" style="background:#EAF1FA;border-color:#C7D8EE"><b style="color:#1D3F6E">Company money.</b>&nbsp;Not in Club Spending, the AGM report or bank reconciliation. The balance goes back to Finance.</div>' : '') +
    leb + bvaHtml(b) + trailCard(b, buka) +
    '<div class="cols"><div style="flex:3 1 380px;display:flex;flex-direction:column;gap:12px">' +
    (bolehTambah ? '<form class="card form" data-form="resit"><div class="row between"><h2>Add receipt</h2><span class="xs muted">Any member can add</span></div>' +
      '<label class="drop" style="min-height:90px;flex-direction:column;border-color:var(--teal);color:var(--teal)">' + I.cam + '<span id="r-file-lbl">Snap receipt (JPG, PNG or PDF)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#r-file-lbl" data-change="ocr"></label>' +
      '<div id="r-ocr" class="xs muted" hidden></div>' +
      '<div class="row" style="align-items:stretch"><div class="f" style="max-width:170px"><label for="r-amt">Amount (RM)</label><input id="r-amt" name="amaun" type="number" step="0.01" min="0.01" required></div>' +
      '<div class="f" style="max-width:200px"><label for="r-tkh">Date</label><input id="r-tkh" name="tarikh" type="date" required value="' + ymd() + '"></div></div>' +
      '<div class="row" style="align-items:stretch"><div class="f"><label for="r-kedai">Shop / company name</label><input id="r-kedai" name="kedai" maxlength="100" required></div><div class="f" style="max-width:200px"><label for="r-inv">Receipt / invoice no.</label><input id="r-inv" name="noInvois" maxlength="40" required></div></div>' +
      '<div class="f"><label for="r-bl">Budget line <span class="muted" style="font-weight:500">(main item on this receipt)</span></label><select id="r-bl" name="baris" required data-change="bl-pilih"><option value="">Choose the budget line…</option>' + barisOptions(b, '') + '</select><span class="xs muted">One receipt can cover a few items. Pick the main one. Items not in the budget go under Contingency.</span></div>' +
      '<div id="bl-box" class="bl-box" hidden></div>' +
      '<div class="f"><label>Who paid?</label><div class="who"' + (isLp ? ' style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"' : '') + '>' +
      '<label><input type="radio" name="bayar" value="Pendahuluan" required data-change="bayar-peg">Advance<small>cash from owner</small></label>' +
      '<label><input type="radio" name="bayar" value="Vendor" data-change="bayar-peg">Direct vendor<small>owner transferred</small></label>' +
      '<label><input type="radio" name="bayar" value="Tuntutan" data-change="bayar-peg">Pay &amp; claim<small>my own money</small></label>' +
      (isLp ? '<label><input type="radio" name="bayar" value="Finance" data-change="bayar-peg">Finance paid<small>company paid the shop</small></label>' : '') + '</div>' +
      (b.trail && b.trail.holders.length > 1 ? '<div class="f" id="r-peg" hidden style="margin-top:8px"><label for="r-pg">Paid from whose money? <span class="muted" style="font-weight:500">(Money trail)</span></label><select id="r-pg" name="pemegangEmel">' + b.trail.holders.map(h => '<option value="' + esc(h.emel) + '"' + (sama(h.emel, S.user.emel) ? ' selected' : '') + '>' + esc(h.nama) + ' · holds ' + rm(h.pegang) + '</option>').join('') + '</select></div>' : '') +
      '<span class="xs muted">' + (isLp ? 'Advance, Direct vendor and Pay &amp; claim come from the Money trail. "Finance paid": Lumut Port Finance paid the shop directly, so it does not touch anyone\'s money.' : 'All from the event advance. "Pay &amp; claim": the owner pays you back and taps Paid.') + '</span></div>' +
      '<details><summary class="small" style="cursor:pointer;font-weight:600">More details (account code, SST)</summary><div class="form" style="margin-top:10px">' +
      '<div class="row"><div class="f"><label for="r-kod">Account code</label><input id="r-kod" name="kodAkaun" maxlength="20"></div><div class="f" style="max-width:120px"><label for="r-sst">SST (RM)</label><input id="r-sst" name="sst" type="number" step="0.01" min="0"></div></div>' +
      '<div class="f"><label for="r-ket">Description</label><input id="r-ket" name="keterangan" maxlength="150"></div></div></details>' +
      '<button class="btn coral" type="submit">Save receipt</button></form>' : '') +
    '<section class="card" style="display:flex;flex-direction:column"><div class="row between"><h2>Receipts so far (' + b.resit.length + ')</h2><b>' + rm(b.jumlahResit) + '</b></div>' +
    (b.resit.length ? b.resit.map((r, n) => { const st = ST_RESIT[r.status] || ST_RESIT.Semakan; const mine = r.olehEmel === S.user.emel;
      return '<div class="rrow"><div class="ic">' + (r.jenis === 'Akuan' ? 'DECL' : r.mime === 'application/pdf' ? 'PDF' : 'IMG') + '</div><div style="flex:1;min-width:0">' +
        '<div class="row between" style="flex-wrap:nowrap;gap:8px"><b style="font-size:14px">' + (n + 1) + '. ' + esc(r.jenis === 'Akuan' ? 'No-receipt declaration · ' + r.keterangan : r.kedai) + '</b><span class="chip ' + (r.jenis === 'Akuan' && r.status === 'Semakan' ? 'grey' : st[0]) + '">' + (r.jenis === 'Akuan' && r.status === 'Semakan' ? 'Declaration' : st[1]) + '</span></div>' +
        '<div class="xs muted">' + rm(r.amaun) + ' · by ' + esc(r.oleh) + ' · ' + fmtDate(r.tarikh) + '</div>' +
        (buka && (can(KEWANGAN) || (mine && r.status !== 'Disahkan')) ? '<div style="margin:4px 0"><select class="rbaris" data-change="resit-baris" data-id="' + esc(r.id) + '" aria-label="Budget line for receipt ' + (n + 1) + '">' + (r.baris ? '' : '<option value="" selected>Not assigned · choose line…</option>') + barisOptions(b, r.baris) + '</select></div>'
          : '<div class="xs" style="margin:2px 0;color:' + (r.baris ? 'var(--muted)' : 'var(--red)') + '">Line: ' + esc(barisLabel(b, r.baris)) + '</div>') +
        '<div class="xs" style="color:var(--teal);font-weight:600">' + [LBL_BAYAR[r.bayar] || '', r.bayar === 'Tuntutan' ? (r.claimDibayar ? 'paid back' : 'not paid back yet') : '', r.noInvois ? 'Receipt no. ' + esc(r.noInvois) : ''].filter(String).join(' · ') + '</div>' +
        (r.status === 'Ditolak' ? '<div class="xs" style="color:var(--coral-ink)">"' + esc(r.sebab) + '"</div>' : '') +
        '<div class="row" style="gap:6px;margin-top:6px">' + (r.url ? '<a class="btn ghost sm" href="' + esc(r.url) + '" target="_blank" rel="noopener">View</a>' : '') +
        (buka && r.status === 'Ditolak' && (mine || can(KEWANGAN)) ? '<label class="btn out sm" style="cursor:pointer">Re-upload<input type="file" accept="image/*,application/pdf" hidden data-change="ganti" data-id="' + esc(r.id) + '"></label>' : '') +
        (kew && r.status !== 'Disahkan' ? '<button class="btn sm" data-act="semak-resit" data-id="' + esc(r.id) + '" data-k="sah">Verify</button>' : '') +
        (kew && r.status !== 'Ditolak' ? '<button class="btn ghost sm" style="color:var(--red)" data-act="semak-resit" data-id="' + esc(r.id) + '" data-k="tolak">Reject</button>' : '') +
        (buka && !b.hantarAkhir && (mine || can(KEWANGAN)) ? '<button class="btn ghost sm" style="color:var(--red)" data-act="resit-del" data-id="' + esc(r.id) + '">Delete</button>' : '') + '</div></div></div>'; }).join('')
      : '<div class="small muted" style="padding:10px 0">No receipts yet.</div>') + '</section>' +
    '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row between"><h2>No-receipt declarations</h2><b>' + rm(b.akuan) + ' / RM 50</b></div>' +
    '<div class="progress"><div style="width:' + Math.min(100, b.akuan / 50 * 100) + '%"></div></div>' +
    (bolehTambah && b.akuan < 50 ? '<button class="btn out sm" style="align-self:flex-start" data-act="akuan">+ Add declaration (parking, toll, market)</button>' : '') + '</section>' +
    ('<section class="card" style="display:flex;flex-direction:column;gap:6px"><div class="row between"><h2>Claims to settle</h2><span class="xs muted">Owner pays back from the advance</span></div>' +
    (b.tuntutan.length ? b.tuntutan.map(t => '<div class="row between" style="padding:8px 0;border-top:1px solid var(--line2);flex-wrap:nowrap;gap:8px"><div style="min-width:0"><div style="font-weight:600;font-size:14px">' + esc(t.nama) + '</div>' +
      '<div class="xs muted">' + t.bil + (t.bil === 1 ? ' receipt' : ' receipts') + ' · ' + rm(t.jumlah) + (t.belum > 0 ? (t.belum < t.jumlah ? ' · ' + rm(t.belum) + ' not paid' : '') : ' · paid ' + esc(fmtDate(t.dibayar)) + (t.olehBayar ? ' by ' + esc(t.olehBayar) : '')) + '</div></div>' +
      (t.belum > 0 ? ((milik || can(EXCO)) ? '<button class="btn sm" data-act="claim-paid" data-e="' + esc(t.emel) + '" data-n="' + esc(t.nama) + '" data-a="' + t.belum + '">Paid ' + rm(t.belum) + '</button>' : '<span class="chip wait">Not paid</span>')
        : '<span class="row" style="gap:6px;flex-wrap:nowrap"><span class="chip ok">Paid</span>' + ((milik || can(EXCO)) && b.status === 'Diluluskan' && !b.hantarAkhir ? '<button class="btn ghost sm" data-act="claim-undo" data-e="' + esc(t.emel) + '" data-n="' + esc(t.nama) + '">Undo</button>' : '') + '</span>') + '</div>').join('')
      : '<div class="small muted">No pay &amp; claim receipts.</div>') + '</section>' +
    (isLp ? financeCard(b, finOk) : '<section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row between"><h2>Payments (OctoBiz / Petty Cash)</h2>' + (kew ? '<button class="btn sm" data-act="bayaran-rekod">+ Record payment</button>' : '') + '</div>' +
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px">' + [['Approved limit', rm(b.had)], ['Receipts total', rm(b.jumlahResit)], ['Net paid', rm(b.dibayar)], ['Status', bakiTxt]].map(([k, val]) =>
      '<div style="background:var(--bg);border-radius:10px;padding:10px 12px"><div class="xs muted">' + k + '</div><b style="font-size:14px">' + val + '</b></div>').join('') + '</div>' +
    (b.bayaran.length ? b.bayaran.map(t => '<div class="row between" style="padding:10px 0;border-top:1px solid var(--line2);flex-wrap:nowrap"><div style="min-width:0"><div style="font-weight:600;font-size:14px">' + esc(LABEL_BAYARAN[t.bayaran] || t.bayaran) + '</div>' +
      '<div class="xs muted">' + fmtDate(t.tarikh) + ' · ' + esc(t.akaun) + (t.rujukan ? ' · Ref. ' + esc(t.rujukan) : '') + (t.lampiran ? ' · <a href="' + esc(t.lampiran) + '" target="_blank" rel="noopener">slip</a>' : '') + '</div></div>' +
      '<b class="' + (t.jenis === 'Masuk' ? 'amt-in' : 'amt-out') + '" style="white-space:nowrap">' + (t.jenis === 'Masuk' ? '+ ' : '- ') + rm(t.amaun) + '</b></div>').join('') : '<p class="small muted" style="margin:0">No payments recorded yet.</p>') +
    '</section>')) + '</div>' +
    '<div style="flex:2 1 280px;display:flex;flex-direction:column;gap:12px">' +
    '<section class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row between"><h2>Event photos</h2><span class="xs muted">3–5 for the report &amp; AGM</span></div><div class="photos" id="r-photos">' +
    b.foto.map((f, n) => '<div class="ph" data-fid="' + esc(f.id) + '"><span class="xs muted" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">Photo ' + (n + 1) + '</span>' + ((milik || can(KEWANGAN)) && buka ? '<button data-act="foto-del" data-id="' + esc(f.id) + '" aria-label="Remove photo">✕</button>' : '') + '</div>').join('') +
    ((milik || can(KEWANGAN)) && (buka || b.status === 'Selesai') && b.foto.length < 5 ? '<label class="ph" style="display:flex;align-items:center;justify-content:center;cursor:pointer;border:1.5px dashed #B9B1A4;font-size:12px;color:var(--muted)">+ Add photo<input type="file" accept="image/*" hidden data-change="foto"></label>' : '') + '</div></section>' +
    (milik && buka && !b.hantarAkhir ? '<section class="card owner" id="fs-card" style="display:flex;flex-direction:column;gap:10px"><span class="chip no" style="align-self:flex-start">OWNER ONLY</span><h2>Final submit</h2>' +
      fsList.map(([ok, t]) => '<div class="chk"><b style="color:' + (ok ? 'var(--green)' : 'var(--red)') + '">' + (ok ? '✓' : '!') + '</b><span>' + t + '</span></div>').join('') +
      '<label class="chk" style="cursor:pointer"><input type="checkbox" id="r-akur"><span>I confirm all receipts and payments for this event are complete and true.</span></label>' +
      '<button class="btn coral block" data-act="hantar-akhir" ' + (resitSah && b.foto.length >= 3 && !tolak && !(b.claimBelum > 0) && trailSiap ? '' : 'disabled') + '>Confirm &amp; submit to ' + (isLp ? 'Asst. Treasurer &amp; Senior Manager' : 'Treasurer') + '</button>' +
      '<p class="xs muted" style="margin:0">After submit, receipts are locked and the Treasurer / Asst. Treasurer verifies them. If not submitted within 14 days after the event, Exco is notified.</p></section>' : '') +
    (b.hantarAkhir && b.hantarAkhir !== '-' ? '<div class="note">Submitted by ' + esc(b.hantarOleh) + ' · ' + esc(b.hantarAkhir) + '</div>' : '') +
    ('<section class="card" id="tutup-card" style="display:flex;flex-direction:column;gap:12px"><h2>Report & close event</h2>' +
    '<p class="small muted" style="margin:0">One PDF: the Expenses Form (company format) for all receipts, then one receipt per page.</p>' +
    (milik || can(EXCO) ? '<button class="btn block" data-act="jana-pdf" ' + (resitSah ? '' : 'disabled') + '>Generate event PDF</button>' : '<p class="xs muted" style="margin:0">The owner or Exco generates the event PDF.</p>') +
    (b.pdfLaporan ? '<a class="btn out block" href="' + esc(b.pdfLaporan) + '" target="_blank" rel="noopener">Open latest PDF</a>' : '') +
    (tutupOk ? '<hr style="border:0;border-top:1px solid var(--line);width:100%">' +
      (sebab.length ? '<div class="note warn" style="flex-direction:column;gap:4px"><b>Cannot close yet:</b>' + sebab.map(x => '<span>• ' + esc(x) + '</span>').join('') + '</div>' : '<p class="small muted" style="margin:0">Everything is verified and balanced. Close the event to lock the records.</p>') +
      '<button class="btn coral block" data-act="sahkan-resit" ' + (sebab.length ? 'disabled' : '') + '>Close event</button>' : '') + '</section>') + '</div></div>';
  if (b.foto.length) call('fotoData', { budgetId: b.id }).then(list => { $$('#r-photos .ph[data-fid]').forEach((el, n) => { if (list[n]) el.insertAdjacentHTML('afterbegin', '<img src="' + list[n] + '" alt="Event photo ' + (n + 1) + '">'); }); }).catch(() => { });
};

/* ---------- Money trail (v3.5) ---------- */
function sama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
const ST_AGIH = { Menunggu: ['wait', 'To confirm'], Diterima: ['ok', 'Confirmed'], Ditolak: ['no', 'Not received'] };
function caraEn(c) { return c === 'Tunai' ? 'cash' : 'transfer'; }

function agihanTunggu(list) {
  if (!list || !list.length) return '';
  return list.map(a => '<section class="card" style="border:2px solid var(--coral);display:flex;flex-direction:column;gap:10px">' +
    '<span class="chip no" style="align-self:flex-start">ACTION NEEDED</span>' +
    '<b style="font-size:16px">' + (a.jenis === 'Pulang' ? 'Did you get this balance back?' : 'Did you receive this money?') + '</b>' +
    '<div class="display" style="font-size:36px;font-weight:800;color:var(--teal);line-height:1">' + rm(a.amaun) + '</div>' +
    '<div class="small" style="display:grid;grid-template-columns:70px 1fr;gap:4px 10px">' + (a.untuk ? '<span class="muted">For</span><b>' + esc(a.untuk) + ' (you answer for them)</b>' : '') + '<span class="muted">From</span><b>' + esc(a.dariNama) + '</b><span class="muted">Event</span><span>' + esc(a.aktiviti) + '</span>' +
    '<span class="muted">How</span><span>' + (a.cara === 'Tunai' ? 'Cash' : 'Bank transfer') + ' · ' + fmtDate(a.dicipta) + '</span>' + (a.item && a.jenis === 'Agih' ? '<span class="muted">For</span><span>' + esc(a.item) + '</span>' : '') +
    (a.lampiran ? '<span class="muted">Slip</span><a href="' + esc(a.lampiran) + '" target="_blank" rel="noopener">View slip</a>' : '') + '</div>' +
    '<div class="row"><button class="btn danger" style="flex:1" data-act="agih-sah" data-id="' + esc(a.id) + '" data-t="tolak">Not received</button><button class="btn" style="flex:1.4" data-act="agih-sah" data-id="' + esc(a.id) + '" data-t="terima">Yes, received</button></div></section>').join('');
}

function trailCard(b, buka) {
  const T = b.trail; if (!T) return '';
  const kunci = !buka || !!b.hantarAkhir;
  const me = T.holders.find(h => sama(h.emel, S.user.emel));
  const milik = sama(b.pemohonEmel, S.user.emel);
  const lewat = b.tarikhAkhirResit && b.tarikhAkhirResit < ymd();
  const wakil = !!b.wakilSm, root = T.holders[0];
  const tunggu = T.log.filter(a => a.status === 'Menunggu' && (sama(a.keEmel, S.user.emel) || (wakil && sama(a.keEmel, root.emel)))).map(a => Object.assign({ aktiviti: b.aktiviti }, a, sama(a.keEmel, S.user.emel) ? {} : { untuk: root.nama }));
  const node = h => {
    const parent = T.holders.find(x => sama(x.emel, h.parent));
    let chip;
    if (h.level === 0) chip = h.terima > 0 ? (Math.abs(h.pegang) > 0.009 ? ['wait', 'Holding ' + rm(h.pegang)] : h.balikKeluar > 0.009 || h.agih + h.resit < h.terima - 0.009 ? ['ok', 'Nothing left to return'] : ['ok', 'All passed on']) : ['grey', 'No advance recorded yet'];
    else if (h.menunggu > 0.009) chip = ['wait', 'Waiting to confirm ' + rm(h.menunggu)];
    else if (h.menungguBalik > 0.009 && Math.abs(h.pegang) <= 0.009) chip = ['wait', 'Returned ' + rm(h.menungguBalik) + ' · waiting for ' + (parent ? parent.nama : 'giver')];
    else if (Math.abs(h.pegang) <= 0.009) chip = ['ok', 'Settled'];
    else chip = lewat ? ['no', 'Return ' + rm(h.pegang) + ' to ' + (parent ? parent.nama : 'giver')] : ['wait', 'Holding money'];
    const kids = T.holders.filter(x => sama(x.parent, h.emel));
    return '<div class="tnode' + (sama(h.emel, S.user.emel) ? ' tme' : '') + (chip[0] === 'no' ? ' late' : '') + '">' +
      '<div class="row" style="gap:10px;flex-wrap:wrap"><span class="avatar" style="width:34px;height:34px;font-size:12px;color:#fff;background:' + (b.akaun === LP && (h.level === 0 || (b.ec && b.ec.some(x => sama(x.emel, h.emel)))) ? '#1D3F6E' : '#004E50') + '">' + esc(initials(h.nama)) + '</span>' +
      '<div style="flex:1;min-width:140px"><b style="font-size:14px">' + esc(h.nama) + (sama(h.emel, S.user.emel) ? ' (you)' : '') + '</b><div class="xs muted">' + (h.level === 0 ? (b.akaun === LP ? 'Top holder · from Finance' : 'Owner · level 0') : (b.akaun === LP && b.ec && b.ec.some(x => sama(x.emel, h.emel)) ? 'Event committee · ' : '') + 'Level ' + h.level + (parent ? ' · from ' + esc(parent.nama) : '')) + '</div></div>' +
      '<span class="chip ' + chip[0] + '">' + chip[1] + '</span></div>' +
      '<div class="tnums"><span>' + (h.level === 0 && b.akaun === LP ? 'From Finance' : 'Received') + '<b>' + money(h.terima) + '</b></span><span>Passed on<b>' + (h.agih ? money(h.agih) : '–') + '</b></span><span>Spent<b>' + money(h.resit) + '</b></span>' +
      '<span>' + (h.level === 0 ? (b.akaun === LP ? 'Back from team / to Finance' : 'Back from team') : 'Returned') + '<b>' + (h.level === 0 && b.akaun === LP ? money(h.balikMasuk) + ' / ' + money(h.balikKeluar) : money(h.level === 0 ? h.balikMasuk : h.balikKeluar)) + '</b></span><span>Holding<b class="h" style="color:' + (Math.abs(h.pegang) > 0.009 ? (lewat ? 'var(--red)' : '#7A4A06') : 'var(--green)') + '">' + rm(h.pegang) + '</b></span></div></div>' +
      (kids.length ? '<div class="tkids">' + kids.map(node).join('') + '</div>' : '');
  };
  const acts = [];
  const sedia = me && !kunci && me.menunggu <= 0.009;
  if (wakil && !kunci && root && root.menunggu <= 0.009 && root.pegang > 0.009) acts.push('<button class="btn coral sm" data-act="agih-baru" data-sm="1">+ Pass on for ' + esc(root.nama) + '</button>');
  if (sedia && me.level < 2 && me.pegang > 0.009) acts.push('<button class="btn ' + (wakil ? 'out' : 'coral') + ' sm" data-act="agih-baru">+ Pass on ' + (wakil ? 'my ' : '') + 'money</button>');
  if (sedia && me.level > 0 && me.pegang > 0.009) { const pr = T.holders.find(x => sama(x.emel, me.parent)); acts.push('<button class="btn sm" data-act="agih-pulang">Return ' + rm(me.pegang) + ' to ' + esc(pr ? pr.nama : 'giver') + '</button>'); }
  const smSaya = sama(S.user.emel, root.emel);
  const mohonSaya = (b.mohon || []).find(m => m.status === 'Menunggu' && sama(m.keEmel, S.user.emel));
  if (!kunci && !smSaya && !mohonSaya && (b.calon || []).some(x => sama(x.emel, S.user.emel)) && (!me || sama(me.parent, root.emel))) acts.push('<button class="btn out sm" data-act="mohon-baru">Request advance from ' + esc(root.nama) + '</button>');
  if (b.akaun === LP && (milik || can(EXCO)) && !kunci) acts.push('<button class="btn out sm" data-act="ec-add">+ Add event committee</button>');
  const ada = T.holders.length > 1 || T.holders[0].terima > 0;
  return agihanTunggu(tunggu) +
    '<section class="card" id="trail-card" style="display:flex;flex-direction:column;gap:12px"><div class="row between"><div><h2>Money trail</h2><span class="xs muted">' + (b.akaun === LP ? 'Finance → Senior Manager → event committee → AJK · max 2 levels below the Senior Manager' : 'Who holds the event money · max 2 levels below the owner · balances go back to whoever gave them') + '</span></div><div class="row" style="gap:8px">' + acts.join('') + '</div></div>' +
    mohonList(b, kunci, smSaya || wakil) +
    (ada ? node(T.holders[0]) : '<p class="small muted" style="margin:0">' + (b.akaun === LP ? 'The trail starts when the Finance advance to the Senior Manager is recorded (Finance advance, below).' : 'The trail starts when the Treasurer records the advance to the owner (Payments › Advance to member).') + '</p>') +
    (T.log.length ? '<details><summary class="small" style="cursor:pointer;font-weight:600">Hand-out log (' + T.log.length + ')</summary><div style="margin-top:6px">' + T.log.map(a => { const st = ST_AGIH[a.status] || ST_AGIH.Menunggu;
      return '<div class="row between small" style="padding:8px 0;border-top:1px solid var(--line2);flex-wrap:nowrap;gap:8px"><span style="flex:1;min-width:0">' + esc(a.dariNama) + ' → <b>' + esc(a.keNama) + '</b> · ' + (a.jenis === 'Pulang' ? 'return' : caraEn(a.cara)) + '<span class="xs muted"> · ' + fmtDate(a.dicipta) + (a.direkodOleh && (a.jenis === 'Agih' || a.jenis === 'Pulang') ? ' · ' + esc(a.direkodOleh.indexOf('answered by') === 0 ? a.direkodOleh : 'recorded by ' + a.direkodOleh) : '') + (a.item && a.jenis === 'Agih' ? ' · ' + esc(a.item) : '') + (a.sebab ? ' · "' + esc(a.sebab) + '"' : '') + '</span></span>' +
        '<b style="white-space:nowrap">' + rm(a.amaun) + '</b><span class="chip ' + st[0] + '">' + st[1] + '</span>' +
        (a.status === 'Menunggu' && (sama(a.dariEmel, S.user.emel) || (wakil && sama(a.dariEmel, root.emel))) && !kunci ? '<button class="btn ghost sm" style="color:var(--red)" data-act="agih-batal" data-id="' + esc(a.id) + '">Cancel</button>' : '') + '</div>'; }).join('') + '</div></details>' : '') +
    (b.ec && b.ec.length ? '<div class="xs muted">Event committee: ' + b.ec.map(x => esc(x.nama)).join(', ') + '</div>' : '') + (ada && b.akaun === LP ? '<div class="xs muted">Blue circles: Senior Manager and event committee. Teal circles: KSSPL members. Holding money during the event is normal; return the rest before the event closes.</div>' : '') + '</section>';
}

const ST_MOHON = { Menunggu: ['wait', 'Waiting'], Diberi: ['ok', 'Given'], Ditolak: ['no', 'Declined'] };
function mohonList(b, kunci, jawab) {
  const L = b.mohon || []; if (!L.length) return '';
  const root = b.trail.holders[0];
  return '<div style="border:1px solid var(--line);border-radius:12px;padding:10px 14px"><b style="font-size:14px">Advance requests to ' + esc(root.nama) + '</b>' + L.map(m => {
    const st = ST_MOHON[m.status] || ST_MOHON.Menunggu, tunggu = m.status === 'Menunggu' && !kunci;
    return '<div class="row between small" style="padding:8px 0;border-top:1px solid var(--line2);gap:8px"><span style="flex:1 1 220px;min-width:0"><b>' + esc(m.keNama) + '</b> · ' + rm(m.amaun) +
      '<span class="xs muted"> · ' + fmtDate(m.dicipta) + (m.item ? ' · ' + esc(m.item) : '') + (m.sebab ? ' · ' + esc(m.sebab) : '') + (m.direkodOleh ? (m.status === 'Diberi' ? ' · recorded by ' : ' · answered by ') + esc(m.direkodOleh) : '') + '</span></span>' +
      '<span class="chip ' + st[0] + '">' + st[1] + '</span>' +
      (tunggu && jawab ? '<button class="btn sm" data-act="mohon-beri" data-id="' + esc(m.id) + '">Give</button><button class="btn ghost sm" style="color:var(--red)" data-act="mohon-tolak" data-id="' + esc(m.id) + '">Decline</button>' : '') +
      (tunggu && sama(m.keEmel, S.user.emel) ? '<button class="btn ghost sm" style="color:var(--red)" data-act="mohon-batal" data-id="' + esc(m.id) + '">Cancel</button>' : '') + '</div>';
  }).join('') + '</div>';
}
function jagaCard(jaga) {
  if (!(jaga || []).length) return '';
  return '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2>Lines you look after</h2>' + jaga.map(e =>
    '<button class="list-item" data-act="go" data-v="resitDetail" data-id="' + esc(e.id) + '"><div class="row between" style="gap:8px"><b style="font-size:14px">' + esc(e.aktiviti) + '</b>' + (e.akaun === LP ? '<span class="chip lp">Lumut Port event</span>' : '') + '</div>' +
    e.lines.map(l => '<div class="row between small" style="flex-wrap:nowrap;gap:8px"><span style="flex:1;min-width:0">' + esc(l.perkara) + '</span><span class="muted" style="white-space:nowrap">' + money(l.actual) + ' of ' + money(l.budget) + '</span><b style="white-space:nowrap;color:' + (l.actual > l.budget + 0.004 ? 'var(--red)' : 'var(--green)') + '">' + (l.actual > l.budget + 0.004 ? 'Over ' + money(l.actual - l.budget) : money(l.baki) + ' left') + '</b></div>').join('') +
    '<span class="xs muted">Open to request an advance or add receipts</span></button>').join('') + '</section>';
}
/** Items already handed out by `dari` (and, with mohon, items in requests still waiting): label -> who has it. */
function itemDiambil(b, dari, mohon) {
  const m = new Map();
  const tanda = (str, nama, jenis) => String(str || '').split(' \u2014 ')[0].split('; ').map(x => x.trim()).filter(x => x).forEach(x => { if (!m.has(x)) m.set(x, { nama, jenis }); });
  ((b.trail || {}).log || []).filter(a => a.jenis !== 'Pulang' && a.status !== 'Ditolak' && sama(a.dariEmel, dari)).forEach(a => tanda(a.item, a.keNama, 'given'));
  if (mohon) (b.mohon || []).filter(a => a.status === 'Menunggu' && !sama(a.keEmel, S.user.emel)).forEach(a => tanda(a.item, a.keNama, 'asked'));
  return m;
}
function itemChk(i, idx, ambil, tick) {
  const lbl = (i.seksyen ? i.seksyen + ' \u00b7 ' : '') + i.perkara, x = ambil.get(lbl);
  return '<label class="chk" style="padding:6px 0;cursor:' + (x ? 'default;opacity:.55' : 'pointer') + '"><input type="checkbox" class="tchk" name="ag-it" value="' + esc(lbl) + '" data-amt="' + i.jumlah + '" data-change="ag-item"' + (x ? ' disabled' : tick ? ' checked' : '') + '>' +
    '<span style="flex:1">' + esc((i.seksyen ? i.seksyen + ' \u00b7 ' : '') + (i.bahagian ? i.bahagian + ' \u00b7 ' : '') + i.perkara) + (x ? '<span class="xs muted" style="display:block">' + (x.jenis === 'given' ? 'Already given to ' : 'Requested by ') + esc(x.nama) + '</span>' : '') + '</span><b>' + money(i.jumlah) + '</b></label>';
}
function mohonForm(b) {
  const root = b.trail.holders[0];
  const ambil = itemDiambil(b, root.emel, true);
  const jaga = b.jaga || [], mine = new Set(jaga.map(l => l.baris));
  const me = b.trail.holders.find(h => sama(h.emel, S.user.emel));
  const cadang = Math.max(0, jaga.reduce((a, l) => a + l.baki, 0) - (me ? Math.max(0, me.pegang) : 0));
  modal('Request advance', '<form class="form" data-form="mohon"><p class="small" style="margin:0">Ask <b>' + esc(root.nama) + '</b> for an advance for the part of this event you cover. They get an email and give it with Pass on money.</p>' +
    (jaga.length ? '<div class="note">You look after ' + jaga.map(l => esc(l.perkara)).join(', ') + ': ' + money(jaga.reduce((a, l) => a + l.baki, 0)) + ' left on ' + (jaga.length === 1 ? 'it' : 'them') + (me && me.pegang > 0.009 ? ', less ' + money(me.pegang) + ' you already hold' : '') + '.</div>' : '') +
    (b.item.length ? '<div class="f"><label>Items you cover</label><div style="max-height:200px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 10px">' + b.item.map((i, idx) =>
      itemChk(i, idx, ambil, mine.has(String(idx)))).join('') + '</div></div>' : '') +
    '<div class="f"><label for="ag-a">Amount (RM)</label><input id="ag-a" name="amaun" type="number" step="0.01" min="0.01" required' + (cadang > 0.004 ? ' value="' + cadang.toFixed(2) + '"' : '') + '>' + (cadang > 0.004 ? '<span class="xs muted">Suggested from your lines. You can change it.</span>' : '') + '</div>' +
    '<div class="f"><label for="mh-n">Note (optional)</label><input id="mh-n" name="nota" maxlength="120" placeholder="e.g. need it by Friday for the trophy deposit"></div>' +
    '<button class="btn coral block" type="submit">Send request</button></form>');
}
function linePicForm(b, v) {
  const it = b.item[+v]; if (!it) return;
  const ada = new Set((it.pic || []).map(x => String(x.emel).toLowerCase()));
  const calon = (b.calon || []).slice().sort((x, y) => String(x.nama).localeCompare(String(y.nama)));
  modal('Who looks after this line?', '<form class="form" data-form="linepic" data-v="' + esc(v) + '"><p class="small" style="margin:0"><b>' + esc(it.perkara) + '</b> · budget ' + rm(it.jumlah) + '</p>' +
    '<p class="xs muted" style="margin:0">They see this line on their Home page and can request an advance for it from ' + esc(b.trail ? b.trail.holders[0].nama : b.rootNama || 'the owner') + ' straight away. They get an email.</p>' +
    (calon.length ? '<div style="max-height:260px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 10px">' + calon.map(x =>
      '<label class="chk" style="padding:6px 0;cursor:pointer"><input type="checkbox" class="tchk" name="lp-pic" value="' + esc(x.emel) + '"' + (ada.has(String(x.emel).toLowerCase()) ? ' checked' : '') + '><span style="flex:1">' + esc(x.nama) + '</span><span class="xs muted">' + esc(roleEn(x.jawatan)) + '</span></label>').join('') + '</div>'
      : '<p class="small muted">No members can receive money for this event yet.</p>') +
    '<button class="btn coral block" type="submit">Save</button></form>');
}
async function submitLinePic(f) {
  const pic = $$('#modal-body input[name="lp-pic"]:checked').map(x => x.value);
  await run('Saving…', async () => { S.bud = await call('assignLine', { budgetId: S.bud.id, baris: f.dataset.v, pic }); });
  closeModal(); toast(pic.length ? 'Saved. They get an email.' : 'Saved.'); go(S.view, S.params);
}
async function submitMohon(f) {
  const items = $$('#modal-body input[name="ag-it"]:checked').map(x => x.value).join('; ');
  await run('Sending…', async () => { S.bud = await call('mohonAdvance', { budgetId: S.bud.id, amaun: f.amaun.value, item: items, nota: f.nota.value }); });
  closeModal(); toast('Request sent. ' + (S.bud.trail ? S.bud.trail.holders[0].nama : 'The Senior Manager') + ' gets an email.'); go(S.view, S.params);
}
function agihForm(b, sm, pre) {
  const me = sm ? b.trail.holders[0] : b.trail.holders.find(h => sama(h.emel, S.user.emel));
  const dari = me.emel;
  const ambil = itemDiambil(b, dari, false);
  const preSet = new Set(pre ? String(pre.item || '').split(' \u2014 ')[0].split('; ').map(x => x.trim()) : []);
  const calon = (b.calon || []).filter(x => !sama(x.emel, dari)).filter(x => { const h = b.trail.holders.find(y => sama(y.emel, x.emel)); return !h || sama(h.parent, dari); });
  modal(sm ? 'Pass on for ' + me.nama : 'Pass on money', '<form class="form" data-form="agih">' + (sm ? '<input type="hidden" name="sebagai" value="sm"><p class="small" style="margin:0">You are recording this <b>on behalf of ' + esc(me.nama) + '</b>. The log shows it was recorded by you.</p>' : '') +
    '<div class="note" style="justify-content:space-between"><span>' + (sm ? esc(me.nama) + ' holds' : 'You hold') + '</span><b>' + rm(me.pegang) + '</b></div>' +
    '<div class="f"><label for="ag-k">Give to</label><select id="ag-k" name="keEmel" required>' + (calon.length ? calon.map(x => '<option value="' + esc(x.emel) + '"' + (pre && sama(x.emel, pre.keEmel) ? ' selected' : '') + '>' + esc(x.nama) + ' · ' + esc(roleEn(x.jawatan)) + (x.jawatan === EC ? ' (this event)' : '') + '</option>').join('') : '<option value="">No one available</option>') + '</select>' +
    '<span class="xs muted">Not listed? Add them as event committee first.</span></div>' +
    (b.item.length ? '<div class="f"><label>For which items</label><div style="max-height:180px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 10px">' + b.item.map((i, n) =>
      itemChk(i, n, ambil, preSet.has((i.seksyen ? i.seksyen + ' \u00b7 ' : '') + i.perkara))).join('') + '</div></div>' : '') +
    (pre ? '<input type="hidden" name="mohonId" value="' + esc(pre.id) + '"><div class="note">Request from <b>' + esc(pre.keNama) + '</b>: ' + rm(pre.amaun) + (pre.item ? ' · ' + esc(pre.item) : '') + '</div>' : '') +
    '<div class="f"><label for="ag-a">Amount (RM)</label><input id="ag-a" name="amaun" type="number" step="0.01" min="0.01" max="' + me.pegang + '"' + (pre ? ' value="' + Math.min(pre.amaun, me.pegang).toFixed(2) + '"' : '') + ' required></div>' +
    '<div class="f"><label>How</label><div class="who" style="grid-template-columns:repeat(2,1fr)"><label><input type="radio" name="cara" value="Pindahan" checked>Bank transfer</label><label><input type="radio" name="cara" value="Tunai">Cash</label></div></div>' +
    '<label class="drop">' + I.up + '<span id="ag-file-lbl">Transfer slip (optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#ag-file-lbl"></label>' +
    '<div class="note">' + (me.level === 0 ? 'They become level 1 and can pass part of it on once more.' : 'They become level 2 and cannot pass it on.') + ' Any balance comes back to ' + (sm ? esc(me.nama) : 'you') + '. They confirm on their phone.</div>' +
    '<button class="btn coral block" type="submit"' + (calon.length ? '' : ' disabled') + '>Pass on money</button></form>');
}
function pulangForm(b) {
  const me = b.trail.holders.find(h => sama(h.emel, S.user.emel));
  const pr = b.trail.holders.find(x => sama(x.emel, me.parent));
  modal('Return balance', '<form class="form" data-form="pulang"><p class="small" style="margin:0">Return what you did not spend to <b>' + esc(pr ? pr.nama : 'the giver') + '</b>. They confirm when they get it.</p>' +
    '<div class="f"><label for="pl-a">Amount (RM)</label><input id="pl-a" name="amaun" type="number" step="0.01" min="0.01" max="' + me.pegang + '" value="' + me.pegang.toFixed(2) + '" required></div>' +
    '<div class="f"><label>How</label><div class="who" style="grid-template-columns:repeat(2,1fr)"><label><input type="radio" name="cara" value="Pindahan" checked>Bank transfer</label><label><input type="radio" name="cara" value="Tunai">Cash</label></div></div>' +
    '<label class="drop">' + I.up + '<span id="pl-file-lbl">Transfer slip (optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#pl-file-lbl"></label>' +
    '<p class="xs muted" style="margin:0">Add all your receipts first. Your balance = received − spent − passed on.</p>' +
    '<button class="btn block" type="submit">Return ' + rm(me.pegang) + '</button></form>');
}
function ecForm(b) {
  modal('Add event committee', '<form class="form" data-form="ec"><p class="small" style="margin:0">Event committee can see <b>every Lumut Port event</b> (never club events). They can confirm money handed to them, add receipts, return balances and request Lumut Port budgets.</p>' +
    '<div class="f"><label for="ec-n">Name</label><input id="ec-n" name="nama" required maxlength="80"></div>' +
    '<div class="f"><label for="ec-e">Email</label><input id="ec-e" name="emel" type="email" required></div>' +
    '<div class="row"><div class="f"><label for="ec-t">Phone</label><input id="ec-t" name="telefon" maxlength="30"></div>' +
    '<div class="f"><label for="ec-p">Temporary PIN (6–8 digits)</label><input id="ec-p" name="pin" inputmode="numeric" pattern="\\d{6,8}" required></div></div>' +
    '<p class="xs muted" style="margin:0">Tell them the portal link and PIN privately. They must set their own PIN at first sign-in.</p>' +
    '<button class="btn block" type="submit">Add event committee</button></form>');
}
async function submitAgih(f) {
  const items = $$('#modal-body input[name="ag-it"]:checked').map(x => x.value).join('; ');
  if (!f.keEmel.value) return toast('Choose who to give the money to.', true);
  const file = f.file.files[0];
  await run('Saving…', async () => { const fl = file ? await prepFile(file) : null; S.bud = await call('agihWang', { budgetId: S.bud.id, keEmel: f.keEmel.value, amaun: f.amaun.value, cara: f.cara.value, item: items, file: fl, sebagai: f.sebagai ? f.sebagai.value : '', mohonId: f.mohonId ? f.mohonId.value : '' }); });
  closeModal(); toast('Saved. They will be asked to confirm.'); go(S.view, S.params);
}
async function submitPulang(f) {
  const file = f.file.files[0];
  await run('Saving…', async () => { const fl = file ? await prepFile(file) : null; await call('pulangWang', { budgetId: S.bud.id, amaun: f.amaun.value, cara: f.cara.value, file: fl }); });
  closeModal(); toast('Saved. They will be asked to confirm.'); go(S.view, S.params);
}

function akaunSwitch(cur) {
  const lp = cur === LP;
  return '<div role="group" aria-label="Account" class="row" style="gap:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px;flex-wrap:nowrap">' +
    '<button class="btn sm ' + (lp ? 'ghost' : '') + '" aria-pressed="' + !lp + '" data-act="dash-akaun" data-a="Kelab">Club (KSSPL)</button>' +
    '<button class="btn sm ' + (lp ? '' : 'ghost') + '" style="' + (lp ? 'background:#1D3F6E;color:#fff' : '') + '" aria-pressed="' + lp + '" data-act="dash-akaun" data-a="' + LP + '">Lumut Port events</button></div>';
}
function lpPanel(L) {
  const st = b => b.status === 'Selesai' ? ['grey', 'Closed'] : b.status === 'Diluluskan' ? (b.hantarAkhir ? ['wait', 'Submitted · to verify'] : ['ok', 'Open for receipts']) : b.status === 'Perlu Pinda' ? ['no', 'Changes requested'] : /^Menunggu/.test(b.status) ? ['wait', 'Waiting for Senior Manager'] : ['grey', statusEn(b.status)];
  return '<section class="hero lp" style="flex-direction:column;align-items:stretch;gap:14px;min-height:0;height:auto;justify-content:flex-start;flex-wrap:nowrap"><div class="row between"><div><div class="lbl">CORPORATE COMM &amp; CSR · ' + esc(L.tahun) + '</div><b style="font-size:18px;color:#fff">Lumut Port event budget</b></div><span class="chip" style="background:rgba(255,255,255,.16);color:#fff">Approver: Senior Manager</span></div>' +
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:start;align-content:start;flex:0 0 auto">' + [['Yearly budget', L.had ? rm(L.had) : 'Not set'], ['Approved', rm(L.lulus)], ['Waiting for approval', rm(L.tunggu)], ['Money held by team', rm(L.pegang)]].map(([k, x]) =>
      '<div style="background:rgba(0,0,0,.18);border-radius:12px;padding:12px"><div class="xs" style="color:#C8D8EE">' + k + '</div><div class="display" style="font-size:clamp(17px,4.6vw,22px);font-weight:800;color:#fff;white-space:nowrap">' + x + '</div></div>').join('') + '</div></section>' +
    '<section class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row between"><h2>Budget by category</h2><span class="xs muted">Approved (dark) + waiting (light) vs yearly allocation</span></div>' +
    (L.kategori.length ? L.kategori.map(k => { const tot = Math.max(k.had, k.lulus + k.tunggu, 1); return '<div style="display:flex;flex-direction:column;gap:6px;padding:6px 0;border-top:1px solid var(--line2)"><div class="row between small"><b>' + esc(k.nama) + '</b><span class="muted">' + rm(k.lulus) + (k.tunggu ? ' + ' + rm(k.tunggu) + ' waiting' : '') + ' of ' + (k.had ? rm(k.had) : 'no allocation set') + '</span></div>' +
      '<div class="lpbar" style="display:flex"><i style="width:' + (k.lulus / tot * 100) + '%;border-radius:0"></i><i class="t" style="width:' + (k.tunggu / tot * 100) + '%;border-radius:0"></i></div></div>'; }).join('') : '<p class="small muted" style="margin:0">Set the categories in Settings › Lumut Port.</p>') + '</section>' +
    '<section class="card" style="display:flex;flex-direction:column;gap:4px"><div class="row between" style="margin-bottom:6px"><h2>Lumut Port events</h2><span class="xs muted">KSSPL AJK &amp; Exco and event committee can see these</span></div>' +
    (L.events.length ? L.events.map(b => { const c = st(b); return '<button class="list-item" data-act="go" data-v="' + (b.status === 'Diluluskan' || b.status === 'Selesai' ? 'resitDetail' : 'budgetDetail') + '" data-id="' + esc(b.id) + '">' +
      '<div class="row between" style="gap:8px;flex-wrap:nowrap;align-items:flex-start"><b style="font-size:14px;min-width:0">' + esc(b.aktiviti) + '</b><span class="chip ' + c[0] + '" style="white-space:nowrap">' + c[1] + '</span></div>' +
      '<div class="row between" style="gap:8px;flex-wrap:nowrap"><span class="xs muted" style="min-width:0">' + esc([b.unit, b.tarikh ? fmtDate(b.tarikh) : '', b.pemohon].filter(Boolean).join(' · ')) + '</span><b style="white-space:nowrap">' + rm(b.jumlah) + '</b></div></button>'; }).join('') : '<div class="small muted">No Lumut Port events yet.</div>') + '</section>';
}
function financeCard(b, finOk) {
  const rows = (b.trail ? b.trail.log : []).filter(a => a.jenis === 'Finance' || a.jenis === 'KeFinance');
  const top = b.trail ? b.trail.holders[0] : null;
  return '<section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row between"><h2>Finance advance</h2><div class="row" style="gap:6px">' +
    (finOk && !b.hantarAkhir ? '<button class="btn sm" data-act="fin-rekod" data-j="Finance">+ Advance from Finance</button>' : '') +
    (finOk && top && top.pegang > 0.009 ? '<button class="btn out sm" data-act="fin-rekod" data-j="KeFinance">Balance back to Finance</button>' : '') + '</div></div>' +
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px">' + [['Approved budget', rm(b.had)], ['Advance from Finance', rm(b.finance)], ['Finance paid vendors', rm((b.pecahan && b.pecahan.Finance) || 0)], ['Back to Finance', rm(b.keFinance)], ['Receipts total', rm(b.jumlahResit)]].map(([k, val]) =>
      '<div style="background:var(--bg);border-radius:10px;padding:10px 12px"><div class="xs muted">' + k + '</div><b style="font-size:14px">' + val + '</b></div>').join('') + '</div>' +
    (rows.length ? rows.map(a => '<div class="row between" style="padding:10px 0;border-top:1px solid var(--line2);flex-wrap:nowrap;gap:8px"><div style="min-width:0"><div style="font-weight:600;font-size:14px">' + (a.jenis === 'Finance' ? 'Finance → ' + esc(a.keNama) : esc(a.dariNama) + ' → Finance') + '</div>' +
      '<div class="xs muted">' + fmtDate(a.dicipta) + (a.item ? ' · Ref. ' + esc(a.item) : '') + (a.lampiran ? ' · <a href="' + esc(a.lampiran) + '" target="_blank" rel="noopener">slip</a>' : '') + '</div></div>' +
      '<b class="' + (a.jenis === 'Finance' ? 'amt-out' : 'amt-in') + '" style="white-space:nowrap">' + (a.jenis === 'Finance' ? '' : '+ ') + rm(a.amaun) + '</b>' +
      (finOk && !(a.jenis === 'Finance' && b.hantarAkhir) ? '<button class="btn ghost sm" style="color:var(--red)" data-act="fin-batal" data-id="' + esc(a.id) + '">Cancel</button>' : '') + '</div>').join('')
      : '<p class="small muted" style="margin:0">' + (b.status === 'Diluluskan' ? 'No Finance advance recorded yet. The Asst. Treasurer, Exco or event committee records it when Finance pays the Senior Manager.' : 'Nothing recorded.') + '</p>') +
    '<span class="xs muted">Paid by Lumut Port Finance, not the club bank.</span></section>';
}
function financeForm(j) {
  const b = S.bud, top = b.trail.holders[0], ke = j === 'KeFinance';
  const had = b.had, terus = (b.pecahan && b.pecahan.Finance) || 0, baki = Math.max(0, Math.round((had - top.terima - terus) * 100) / 100);
  modal(ke ? 'Balance back to Finance' : 'Advance from Finance', '<form class="form" data-form="finance"><input type="hidden" name="jenis" value="' + j + '">' +
    '<p class="small" style="margin:0">' + (ke ? esc(top.nama) + ' returns what is left to Lumut Port Finance. They hold <b>' + rm(top.pegang) + '</b>.' : 'Finance pays the advance to <b>' + esc(top.nama) + '</b>.' + (terus ? ' Finance already paid vendors ' + rm(terus) + ' directly.' : '') + ' Up to <b>' + rm(baki) + '</b> left of the approved budget.') + '</p>' +
    '<div class="f"><label for="fn-a">Amount (RM)</label><input id="fn-a" name="amaun" type="number" step="0.01" min="0.01" max="' + (ke ? top.pegang : baki) + '" value="' + (ke ? top.pegang.toFixed(2) : baki.toFixed(2)) + '" required></div>' +
    '<div class="f"><label for="fn-r">Reference (payment voucher / transfer no.)</label><input id="fn-r" name="rujukan" maxlength="200"></div>' +
    '<label class="drop">' + I.up + '<span id="fn-file-lbl">Slip (optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#fn-file-lbl"></label>' +
    '<button class="btn block" type="submit">' + (ke ? 'Record balance returned' : 'Record advance') + '</button></form>');
}
VIEWS.rumahEc = async (v) => {
  const d = await call('rumahEc');
  const jam = new Date().getHours(); const salam = jam < 12 ? 'Good morning,' : jam < 19 ? 'Good afternoon,' : 'Good evening,';
  v.innerHTML = '<div><p class="small muted" style="margin:0">' + salam + '</p><h1>' + esc(S.user.nama) + '</h1><span class="chip lp">' + esc(roleEn(S.user.jawatan)) + ' · Lumut Port</span></div>' +
    (d.giliran.length ? '<section class="card" style="border:2px solid #1D3F6E;display:flex;flex-direction:column;gap:8px"><span class="chip lp" style="align-self:flex-start">WAITING FOR YOU</span><h2>Budgets to approve (' + d.giliran.length + ')</h2>' +
      d.giliran.map(g => '<button class="list-item" data-act="go" data-v="budgetDetail" data-id="' + esc(g.id) + '"><div class="row between"><b style="font-size:14px">' + esc(g.aktiviti) + '</b><b class="display" style="font-size:20px;color:#1D3F6E">' + rm(g.jumlah) + '</b></div><span class="xs muted">' + esc([g.pemohon, g.unit, g.tarikh ? fmtDate(g.tarikh) : ''].filter(Boolean).join(' · ')) + '</span></button>').join('') + '</section>' : '') +
    agihanTunggu(d.agihan) + jagaCard(d.jaga) +
    ((d.pegangan || []).length ? '<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2>Event money I hold</h2>' + d.pegangan.map(x => '<button class="list-item" data-act="go" data-v="resitDetail" data-id="' + esc(x.id) + '"><div class="row between"><b style="font-size:14px">' + esc(x.aktiviti) + '</b><b style="color:#7A4A06">' + rm(x.pegang) + '</b></div><span class="xs muted">Received ' + rm(x.terima) + ' · spent ' + rm(x.resit) + (x.agih ? ' · passed on ' + rm(x.agih) : '') + ' · return balance by ' + fmtDate(x.akhir) + '</span></button>').join('') + '</section>' : '') +
    (d.saya.length ? '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row between"><h2>My requests</h2>' + (ec() ? '<button class="btn coral sm" data-act="go" data-v="budgetBaru">+ Request Budget</button>' : '') + '</div>' + d.saya.map(b => '<button class="list-item" data-act="go" data-v="budgetDetail" data-id="' + esc(b.id) + '"><div class="row between"><b style="font-size:14px">' + esc(b.aktiviti) + '</b>' + statusPill(b.status) + '</div><span class="small muted">' + rm(b.jumlah) + '</span></button>').join('') + '</section>' : '') +
    lpPanel(d.lp);
};

/* ---------- OCR (Tesseract.js, in the browser) ---------- */
let TESS = null;
function loadTess() { return TESS || (TESS = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; sc.onload = () => res(window.Tesseract); sc.onerror = () => { TESS = null; rej(new Error('OCR could not load.')); }; document.head.appendChild(sc); })); }
async function bacaResit(file) {
  const box = $('#r-ocr'); if (!box || !/^image\//.test(file.type)) return;
  box.hidden = false; box.textContent = 'Reading the photo…';
  try {
    const T = await loadTess();
    const { data } = await T.recognize(file, 'eng');
    const txt = data.text || ''; const lines = txt.split('\n').map(x => x.trim()).filter(Boolean);
    let amt = null;
    const tl = lines.filter(l => /(grand\s*)?total|jumlah|amount|nett?/i.test(l) && !/sub\s*total/i.test(l));
    const num = l => (l.replace(/,/g, '').match(/\d+\.\d{2}/g) || []).map(Number);
    for (const l of tl.reverse()) { const n = num(l); if (n.length) { amt = Math.max(...n); break; } }
    if (amt === null) { const all = lines.flatMap(num); if (all.length) amt = Math.max(...all); }
    const dm = txt.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    const shop = lines.find(l => /[A-Za-z]{3,}/.test(l) && !/receipt|invoice|tax|resit/i.test(l));
    const f = $('[data-form="resit"]'); if (!f) return;
    if (amt && !f.amaun.value) f.amaun.value = amt.toFixed(2);
    if (dm) { let y = dm[3].length === 2 ? '20' + dm[3] : dm[3]; const d = dm[1].padStart(2, '0'), m = dm[2].padStart(2, '0'); if (Number(m) <= 12 && Number(d) <= 31) f.tarikh.value = y + '-' + m + '-' + d; }
    if (shop && !f.kedai.value) f.kedai.value = shop.slice(0, 100);
    const inv = txt.match(/(?:receipt|invoice|inv|bill|resit|no)\.?\s*(?:no\.?|#|:)?\s*[:#]?\s*([A-Z0-9][A-Z0-9\-\/]{2,20})/i);
    if (inv && f.noInvois && !f.noInvois.value) f.noInvois.value = inv[1].slice(0, 40);
    barisInfo();
    box.innerHTML = '<b style="color:var(--teal)">Read from the photo · please check</b>';
  } catch (e) { box.textContent = 'Could not read the photo. Please type the details.'; }
}

/* ---------- Refund / exceed statement (per advance holder) ---------- */
function penyataHtml(b) {
  const holders = [...new Set(b.resit.filter(r => r.bayar === 'Pendahuluan' && r.status !== 'Ditolak').map(r => r.pemegang || r.oleh))];
  const adv = b.bayaran.filter(t => t.bayaran === 'Pendahuluan');
  const pul = b.bayaran.filter(t => t.bayaran === 'Pulangan Baki');
  const sheet = h => {
    const rs = b.resit.filter(r => r.bayar === 'Pendahuluan' && r.status !== 'Ditolak' && (r.pemegang || r.oleh) === h);
    const terima = adv.filter(t => (t.perkara.split(' — ')[1] || '').trim().toLowerCase() === h.toLowerCase()).reduce((a, t) => a + t.amaun, 0) || (holders.length === 1 ? adv.reduce((a, t) => a + t.amaun, 0) : 0);
    const kos = rs.reduce((a, r) => a + r.amaun, 0); const beza = terima - kos;
    return '<section style="page-break-after:always"><h2>EXPENSES FORM · ' + esc(b.aktiviti).toUpperCase() + '</h2><div>Advance holder: <b>' + esc(h) + '</b> · Budget ' + esc(b.id) + ' · Event ' + fmtDate(b.tarikhEvent) + '</div>' +
      '<table><tr><th>No</th><th>Inv. Date</th><th>Receipt / Inv no</th><th>Company Name</th><th>Descriptions</th><th>Account Code</th><th class="r">Amount</th><th class="r">SST</th><th class="r">Total</th></tr>' +
      rs.map((r, n) => '<tr><td>' + (n + 1) + '</td><td>' + fmtDate(r.tarikh) + '</td><td>' + esc(r.noInvois) + '</td><td>' + esc(r.kedai) + '</td><td>' + esc(r.keterangan) + '</td><td>' + esc(r.kodAkaun) + '</td><td class="r">' + money(r.amaun - r.sst) + '</td><td class="r">' + money(r.sst) + '</td><td class="r">' + money(r.amaun) + '</td></tr>').join('') +
      '<tr class="t"><td colspan="8">Total cost</td><td class="r">' + money(kos) + '</td></tr><tr><td colspan="8">Advance received</td><td class="r">' + money(terima) + '</td></tr>' +
      '<tr class="t"><td colspan="8">' + (beza >= 0 ? 'Refund to club' : 'Exceed (club pays holder)') + '</td><td class="r">' + money(Math.abs(beza)) + '</td></tr></table>' +
      '<div class="sig"><div>Prepared by<br><br><br>' + esc(h) + '</div><div>Verified by<br><br><br>Treasurer</div></div></section>';
  };
  return '<!doctype html><html><head><meta charset="utf-8"><title>Refund or Exceed · ' + esc(b.aktiviti) + '</title><style>body{font-family:Arial,sans-serif;font-size:11px;color:#0B2B2C;margin:24px}h2{color:#004E50;font-size:15px;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin-top:12px}th{background:#004E50;color:#fff;padding:5px;text-align:left}td{padding:5px;border-bottom:1px solid #e5e1da}.r{text-align:right}.t td{font-weight:bold;background:#F1F6F5}.sig{display:flex;gap:40px;margin-top:40px}.sig div{flex:1;border-top:1px solid #0B2B2C;padding-top:6px}</style></head><body>' +
    (holders.length ? holders.map(sheet).join('') : '<p>No receipts paid from an advance.</p>') + (pul.length ? '<p>Refunds already recorded: ' + pul.map(t => rm(t.amaun) + ' (' + fmtDate(t.tarikh) + ')').join(', ') + '</p>' : '') + '</body></html>';
}

function bayaranForm() {
  const b = S.bud;
  const jenis = b.baki < -0.009 ? 'Pulangan Baki' : (b.dibayar < 0.009 && !b.resit.length ? 'Pendahuluan' : 'Tuntutan');
  const cadang = b.resit.length ? Math.abs(b.baki) : Math.max(0, b.jumlah - b.dibayar);
  modal('Record payment: ' + b.id, '<form class="form" data-form="bayaran">' +
    '<div class="f"><label for="y-j">Type</label><select id="y-j" name="bayaran">' + Object.keys(LABEL_BAYARAN).map(k => '<option value="' + k + '"' + (k === jenis ? ' selected' : '') + '>' + LABEL_BAYARAN[k] + '</option>').join('') + '</select></div>' +
    '<div class="row"><div class="f"><label for="y-a">Amount (RM)</label><input id="y-a" name="amaun" type="number" step="0.01" min="0.01" required value="' + (cadang ? cadang.toFixed(2) : '') + '"></div>' +
    '<div class="f"><label for="y-k">From / to account</label><select id="y-k" name="akaun">' + opts(AKAUN) + '</select></div></div>' +
    '<div class="row"><div class="f"><label for="y-t">Date</label><input id="y-t" name="tarikh" type="date" value="' + ymd() + '"></div>' +
    '<div class="f"><label for="y-r">OctoBiz reference no.</label><input id="y-r" name="rujukan" maxlength="60"></div></div>' +
    '<div class="row"><div class="f"><label for="y-p">Payee / payer</label><input id="y-p" name="penerima" maxlength="80" placeholder="e.g. ' + esc(b.pemohonNama) + '"></div>' +
    '<div class="f"><label for="y-c">Category</label><select id="y-c" name="kategori">' + opts(list(S.settings['Kategori Keluar']), 'Event') + '</select></div></div>' +
    '<label class="drop">' + I.up + '<span id="y-file-lbl">Payment slip (optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#y-file-lbl"></label>' +
    '<p class="xs muted" style="margin:0">Event balance: ' + esc(b.baki > 0.009 ? 'Club needs to pay ' + rm(b.baki) : b.baki < -0.009 ? 'Member needs to return ' + rm(-b.baki) : 'Balanced') + '.</p>' +
    '<button class="btn block" type="submit">Save payment</button></form>');
}

async function submitResit(form) {
  const file = form.file.files[0];
  if (!file) return toast('Please choose a receipt file.', true);
  if (!form.baris.value) return toast('Please choose the budget line.', true);
  if (!form.kedai.value.trim() || !form.tarikh.value || !form.noInvois.value.trim()) return toast('Please fill in the shop name, date and receipt no.', true);
  const bayar = (form.querySelector('input[name="bayar"]:checked') || {}).value;
  if (!bayar) return toast('Please choose who paid.', true);
  const fd = { budgetId: S.params.id, bayar, pemegangEmel: form.pemegangEmel && (bayar === 'Pendahuluan' || bayar === 'Vendor') ? form.pemegangEmel.value : '', baris: form.baris.value, kedai: form.kedai.value, amaun: form.amaun.value, tarikh: form.tarikh.value, noInvois: form.noInvois.value, kodAkaun: form.kodAkaun.value, sst: form.sst.value, keterangan: form.keterangan.value };
  await run('Uploading receipt…', async (bz) => { bz.set('Shrinking file…'); fd.file = await prepFile(file); bz.set('Uploading…'); await call('uploadResit', fd); });
  toast('Receipt saved.');
  go('resitDetail', { id: S.params.id });
}

/* ---------- Jana PDF laporan event (pdf-lib di browser) ---------- */
function loadPdfLib() {
  if (window.PDFLib) return Promise.resolve();
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
    s.onload = () => res(); s.onerror = () => rej(new Error('Could not load the PDF library. Check your internet connection.'));
    document.head.appendChild(s);
  });
}
function b64ToBytes(b64) { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
function pdfTxt(s) { return String(s === undefined || s === null ? '' : s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[\u202F\u2009\u00A0]/g, ' ').replace(/…/g, '...').replace(/[^\x20-\x7E\xA1-\xFF]/g, '?'); }

async function janaPdf() {
  const url = await run('Preparing PDF…', async (bz) => {
    await loadPdfLib();
    bz.set('Fetching receipts from Drive…');
    const d = await call('resitBundle', { budgetId: S.params.id });
    const { PDFDocument, StandardFonts, rgb } = PDFLib;
    const doc = await PDFDocument.create();
    doc.setTitle('Report ' + d.budget.id + ' ' + d.budget.aktiviti);
    const font = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const TEAL = rgb(0.122, 0.294, 0.298), CORAL = rgb(0.91, 0.467, 0.42), INK = rgb(0.09, 0.19, 0.18), GREY = rgb(0.36, 0.43, 0.42), LINE = rgb(0.89, 0.87, 0.84);
    const W = 595.28, H = 841.89, M = 48;
    const fit = (t, f, size, max) => { t = pdfTxt(t); while (t.length > 4 && f.widthOfTextAtSize(t, size) > max) t = t.slice(0, -4) + '...'; return t; };
    const b = d.budget;

    // Expenses Form (format syarikat): halaman landskap, semua resit event
    const LW = H, LH = W;
    const rs = d.files;
    const adv = (b.bayaran || []).filter(t => t.bayaran === 'Pendahuluan').reduce((a, t) => a + t.amaun, 0);
    const kos = rs.reduce((a, r) => a + r.amaun, 0), beza = adv - kos;
    const cols = [['No', 26], ['Inv. Date', 62], ['Receipt / Inv no', 86], ['Company Name', 150], ['Descriptions', 166], ['Account Code', 70], ['Amount', 64], ['SST', 50], ['Total', 72]];
    const cx = []; { let x = M; cols.forEach(c => { cx.push(x); x += c[1]; }); }
    const tw = cols.reduce((a, c) => a + c[1], 0);
    let logoImg = null;
    if (d.logo) { try { const lb = b64ToBytes(d.logo.split(',')[1]); logoImg = /png/.test(d.logo.slice(0, 30)) ? await doc.embedPng(lb) : await doc.embedJpg(lb); } catch (e) { } }
    let pg, y;
    const right = (t, i, yy, f, size, col) => { t = pdfTxt(t); pg.drawText(t, { x: cx[i] + cols[i][1] - 6 - f.widthOfTextAtSize(t, size), y: yy, size, font: f, color: col || INK }); };
    const header = () => {
      pg.drawRectangle({ x: M, y: y - 6, width: tw, height: 22, color: TEAL });
      cols.forEach(([h], i) => i >= 6 ? right(h, i, y + 1, bold, 8.5, rgb(1, 1, 1)) : pg.drawText(h, { x: cx[i] + 5, y: y + 1, size: 8.5, font: bold, color: rgb(1, 1, 1) }));
      y -= 22;
    };
    const newPage = (first) => {
      pg = doc.addPage([LW, LH]); y = LH - 40;
      if (!first) { header(); return; }
      pg.drawRectangle({ x: 0, y: LH - 86, width: LW, height: 86, color: TEAL });
      let tx = M;
      if (logoImg) { pg.drawCircle({ x: M + 30, y: LH - 43, size: 31, color: rgb(1, 1, 1) }); pg.drawImage(logoImg, { x: M + 5, y: LH - 68, width: 50, height: 50 }); tx = M + 76; }
      pg.drawText(fit(d.kelab || 'KSSPL', bold, 13, LW - tx - M), { x: tx, y: LH - 34, size: 13, font: bold, color: rgb(1, 1, 1) });
      pg.drawText(fit('EXPENSES FORM \u00b7 ' + String(b.aktiviti).toUpperCase(), bold, 17, LW - tx - M), { x: tx, y: LH - 56, size: 17, font: bold, color: CORAL });
      pg.drawText(fit('Budget ' + b.id + '  \u00b7  Event ' + fmtDate(b.tarikhEvent) + '  \u00b7  Owner: ' + b.pemohonNama + (b.unit ? '  \u00b7  Unit: ' + b.unit : ''), font, 10, LW - tx - M), { x: tx, y: LH - 74, size: 10, font, color: rgb(0.85, 0.9, 0.9) });
      y = LH - 116; header();
    };
    newPage(true);
    rs.forEach((r, i) => {
      if (y < 150) newPage(false);
      const desc = r.jenis === 'Akuan' ? 'No-receipt: ' + (r.keterangan || '') : (r.keterangan || (r.baris ? barisLabel(b, r.baris) : ''));
      const vals = [String(i + 1), fmtDate(r.tarikh), r.noInvois || '-', r.kedai, desc, r.kodAkaun || ''];
      vals.forEach((v, k) => pg.drawText(fit(v, font, 9, cols[k][1] - 10), { x: cx[k] + 5, y, size: 9, font, color: INK }));
      right(money(r.amaun - (r.sst || 0)), 6, y, font, 9); right(money(r.sst || 0), 7, y, font, 9); right(money(r.amaun), 8, y, font, 9);
      pg.drawLine({ start: { x: M, y: y - 6 }, end: { x: M + tw, y: y - 6 }, thickness: 0.5, color: LINE });
      y -= 19;
    });
    if (y < 170) newPage(false);
    const sumRow = (label, val, strong, col) => {
      if (strong) pg.drawRectangle({ x: M, y: y - 6, width: tw, height: 20, color: rgb(0.957, 0.945, 0.925) });
      pg.drawText(pdfTxt(label), { x: cx[5] + 5 - 166, y, size: 10, font: strong ? bold : font, color: INK });
      right(money(val), 8, y, strong ? bold : font, 10, col);
      y -= 21;
    };
    y -= 4;
    sumRow('Total cost', kos, true);
    sumRow('Advance received', adv, false);
    sumRow(beza >= 0 ? 'Refund to club' : 'Exceed (club pays holder)', Math.abs(beza), true, beza >= 0 ? TEAL : CORAL);
    y -= 34;
    [['Prepared by', b.pemohonNama || ''], ['Verified by', 'Treasurer']].forEach(([k, v], i) => {
      const x = M + i * 300;
      pg.drawLine({ start: { x, y }, end: { x: x + 220, y }, thickness: 0.8, color: INK });
      pg.drawText(k, { x, y: y - 14, size: 10, font: bold, color: INK });
      pg.drawText(fit(v, font, 10, 220), { x, y: y - 28, size: 10, font, color: GREY });
    });
    const stamp = 'Generated by Portal ' + (d.singkatan || 'KSSPL') + ' on ' + new Date().toLocaleString('en-GB') + ' \u00b7 ' + (d.tagline || '');
    doc.getPages().forEach(p0 => p0.drawText(fit(stamp, font, 8, LW - 2 * M), { x: M, y: 20, size: 8, font, color: GREY }));

    // Satu resit satu muka surat
    for (let i = 0; i < d.files.length; i++) {
      const r = d.files[i];
      if (!r.data) continue;
      bz.set('Merging receipt ' + (i + 1) + '/' + d.files.length + '…');
      const label = 'Receipts ' + (i + 1) + ' / ' + d.files.length + ' · ' + r.kedai + ' · ' + fmtDate(r.tarikh) + ' · ' + rm(r.amaun);
      const bytes = b64ToBytes(r.data);
      if (r.mime === 'application/pdf') {
        try {
          const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
          const pages = await doc.copyPages(src, src.getPageIndices());
          pages.forEach((cp, k) => {
            doc.addPage(cp);
            if (k === 0) {
              const { width } = cp.getSize();
              const lw = Math.min(width - 20, font.widthOfTextAtSize(pdfTxt(label), 9) + 16);
              cp.drawRectangle({ x: 10, y: 8, width: lw, height: 18, color: TEAL });
              cp.drawText(fit(label, font, 9, lw - 16), { x: 18, y: 13, size: 9, font, color: rgb(1, 1, 1) });
            }
          });
          continue;
        } catch (e) { /* jatuh ke halaman ralat di bawah */ }
        const ep = doc.addPage([W, H]);
        ep.drawText(fit(label, bold, 12, W - 2 * M), { x: M, y: H - M, size: 12, font: bold, color: TEAL });
        ep.drawText('This PDF could not be merged (it may be password-protected).', { x: M, y: H - M - 24, size: 11, font, color: CORAL });
        ep.drawText(fit('See original file: ' + r.url, font, 9, W - 2 * M), { x: M, y: H - M - 42, size: 9, font, color: GREY });
        continue;
      }
      const img = r.mime === 'image/png' ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      const p2 = doc.addPage([W, H]);
      p2.drawRectangle({ x: 0, y: H - 44, width: W, height: 44, color: TEAL });
      p2.drawText(fit(label, bold, 11, W - 2 * M), { x: M, y: H - 28, size: 11, font: bold, color: rgb(1, 1, 1) });
      const maxW = W - 2 * M, maxH = H - 44 - 2 * M;
      const sc = Math.min(maxW / img.width, maxH / img.height, 1.5);
      const iw = img.width * sc, ih = img.height * sc;
      p2.drawImage(img, { x: (W - iw) / 2, y: (H - 44 - ih) / 2, width: iw, height: ih });
    }
    bz.set('Saving to Google Drive…');
    const b64 = await doc.saveAsBase64();
    return call('savePdfLaporan', { budgetId: b.id, data: b64 });
  });
  modal('PDF ready', '<p style="margin:0 0 14px">The event report is saved in Google Drive (Laporan Event folder).</p><a class="btn block" href="' + esc(url) + '" target="_blank" rel="noopener">Open PDF</a>');
  go('resitDetail', { id: S.params.id });
}

/* ---------- Transaksi ---------- */
VIEWS.transaksi = async (v, p) => {
  const bulan = p.bulan !== undefined ? p.bulan : ymd().slice(0, 7);
  const akaun = p.akaun || '';
  let rows = await call('listTransaksi', { bulan: p.q ? '' : bulan, akaun });
  if (p.q) rows = rows.filter(r => r.kategori === p.q && r.tarikh.slice(0, 4) === ymd().slice(0, 4));
  const aktif = rows.filter(r => !r.batal && r.kategori !== 'Pindahan Dalaman');
  const masuk = aktif.filter(r => r.jenis === 'Masuk').reduce((a, r) => a + r.amaun, 0);
  const keluar = aktif.filter(r => r.jenis === 'Keluar').reduce((a, r) => a + r.amaun, 0);
  v.innerHTML = head('Accounts & Transactions', '', can(KEWANGAN) ? '<button class="btn out" data-act="tx-pindah">Transfer Bank ⇄ Petty Cash</button><button class="btn" data-act="tx-add">+ Record transaction</button>' : '') +
    '<div class="tabs">' + [['', 'All accounts'], ['Bank', 'Bank'], ['Petty Cash', 'Petty Cash']].map(([k, l]) =>
      '<button class="' + (k === akaun ? 'on' : '') + '" data-act="go" data-v="transaksi" data-akaun="' + k + '" data-bulan="' + esc(bulan) + '">' + l + '</button>').join('') + '</div>' +
    '<div class="card row" style="align-items:flex-end"><div class="f" style="max-width:220px"><label for="t-bulan">Month</label><input id="t-bulan" type="month" value="' + esc(bulan) + '" data-change="tx-bulan"></div>' +
    '<button class="btn out sm" data-act="go" data-v="transaksi" data-bulan="" data-akaun="' + esc(akaun) + '">All months</button>' +
    '<div class="row" style="margin-left:auto;gap:22px"><div><div class="xs muted">Income</div><b class="amt-in">' + rm(masuk) + '</b></div><div><div class="xs muted">Expenses</div><b class="amt-out">' + rm(keluar) + '</b></div>' +
    '<div><div class="xs muted">Net</div><b>' + rm(masuk - keluar) + '</b></div></div></div>' +
    '<p class="xs muted" style="margin:0">Transfers between accounts are not counted as income or expenses. Event payments are managed on the event page.</p>' +
    '<section class="card">' + txTable(rows, true) + '</section>';
};

function pindahForm() {
  modal('Transfer between accounts', '<form class="form" data-form="pindah">' +
    '<div class="row"><div class="f"><label for="pd-d">From</label><select id="pd-d" name="dari">' + opts(AKAUN, 'Bank') + '</select></div>' +
    '<div class="f"><label for="pd-k">To</label><select id="pd-k" name="ke">' + opts(AKAUN, 'Petty Cash') + '</select></div></div>' +
    '<div class="row"><div class="f"><label for="pd-a">Amount (RM)</label><input id="pd-a" name="amaun" type="number" step="0.01" min="0.01" required></div>' +
    '<div class="f"><label for="pd-t">Date</label><input id="pd-t" name="tarikh" type="date" value="' + ymd() + '"></div></div>' +
    '<div class="row"><div class="f"><label for="pd-r">OctoBiz reference no.</label><input id="pd-r" name="rujukan" maxlength="60"></div>' +
    '<div class="f"><label for="pd-c">Notes</label><input id="pd-c" name="catatan" maxlength="100" placeholder="cth. Top up petty cash"></div></div>' +
    '<button class="btn block" type="submit">Save transfer</button></form>');
}

function txForm() {
  const km = list(S.settings['Kategori Masuk']), kk = list(S.settings['Kategori Keluar']);
  modal('Record transaction', '<form class="form" data-form="tx" id="tx-form">' +
    '<div class="row"><div class="f"><label for="x-jenis">Type</label><select id="x-jenis" name="jenis" data-change="tx-jenis"><option value="Masuk">Income</option><option value="Keluar">Expenses</option></select></div>' +
    '<div class="f"><label for="x-akaun">Account</label><select id="x-akaun" name="akaun">' + opts(AKAUN, S.params.akaun || 'Bank') + '</select></div>' +
    '<div class="f"><label for="x-tkh">Date</label><input id="x-tkh" name="tarikh" type="date" value="' + ymd() + '"></div></div>' +
    '<div class="f"><label for="x-kat">Category</label><select id="x-kat" name="kategori" data-km="' + esc(km.join(',')) + '" data-kk="' + esc(kk.join(',')) + '">' + opts(km) + '</select></div>' +
    '<div class="f"><label for="x-per">Item</label><input id="x-per" name="perkara" required maxlength="200"></div>' +
    '<div class="row"><div class="f"><label for="x-amt">Amount (RM)</label><input id="x-amt" name="amaun" type="number" step="0.01" min="0.01" required></div>' +
    '<div class="f"><label for="x-ruj">OctoBiz reference no. (optional)</label><input id="x-ruj" name="rujukan" maxlength="60"></div></div>' +
    '<label class="drop">' + I.up + '<span id="x-file-lbl">Attachment (optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#x-file-lbl"></label>' +
    '<button class="btn block" type="submit">Save</button></form>');
}

async function submitTx(form) {
  await run('Saving…', async () => {
    const f = form.file.files[0] ? await prepFile(form.file.files[0]) : null;
    await call('addTransaksi', { jenis: form.jenis.value, akaun: form.akaun.value, tarikh: form.tarikh.value, kategori: form.kategori.value, perkara: form.perkara.value, amaun: form.amaun.value, rujukan: form.rujukan.value, file: f });
  });
  closeModal(); toast('Transaction recorded.'); go('transaksi', S.params);
}

/* ---------- Dokumen: Quotation / Invois / Resit rasmi ---------- */
const NAMA_DOK = { QT: 'Quotation', INV: 'Invoice', RR: 'Official Receipt' };
VIEWS.dokumen = async (v, p) => {
  const jenis = p.jenis || 'QT';
  const rows = await call('listDokumen', { jenis });
  v.innerHTML = head('Quotations & Invoices', '', can(DOKUMEN) ? '<button class="btn out" data-act="go" data-v="dokumenForm" data-jenis="QT">+ Quotation</button><button class="btn" data-act="go" data-v="dokumenForm" data-jenis="INV">+ Invoice</button>' : '') +
    '<div class="tabs">' + ['QT', 'INV', 'RR'].map(j => '<button class="' + (j === jenis ? 'on' : '') + '" data-act="go" data-v="dokumen" data-jenis="' + j + '">' + NAMA_DOK[j] + '</button>').join('') + '</div>' +
    '<section class="card">' + (rows.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>No.</th><th>Date</th><th>Customer</th><th>Item</th><th>Status</th><th class="r">Total</th></tr></thead><tbody>' +
      rows.map(d => '<tr style="cursor:pointer" data-act="go" data-v="dokumenDetail" data-id="' + esc(d.id) + '"><td><b>' + esc(d.id) + '</b></td><td>' + fmtDate(d.tarikh) + '</td><td>' + esc(d.pelangganNama) + '</td>' +
        '<td>' + esc(d.perkara || '-') + '</td><td>' + statusPill(d.tertunggak ? 'Tertunggak' : d.status) + '</td><td class="r"><b>' + rm(d.jumlah) + '</b></td></tr>').join('') +
      '</tbody></table></div>' : '<div class="empty">No ' + NAMA_DOK[jenis].toLowerCase() + '.</div>') + '</section>';
};

VIEWS.dokumenForm = async (v, p) => {
  const [pel, d] = await Promise.all([call('listPelanggan'), p.id ? call('getDokumen', { id: p.id }) : Promise.resolve(null)]);
  const jenis = d ? d.jenis : (p.jenis || 'QT');
  const kat = list(S.settings['Kategori Masuk']);
  v.innerHTML = head((d ? 'Edit ' : 'New: ') + NAMA_DOK[jenis], d ? esc(d.id) : '', '<button class="btn out" data-act="back">← Back</button>') +
    '<form class="card form" data-form="dokumen" style="max-width:860px"><input type="hidden" name="jenis" value="' + jenis + '">' +
    '<div class="row" style="align-items:flex-end"><div class="f" style="flex:2"><label for="d-pel">Customer</label><select id="d-pel" name="pelangganId" data-change="pel-baru">' +
    '<option value="">— Choose customer —</option>' + pel.map(c => '<option value="' + esc(c.id) + '"' + (d && d.pelangganId === c.id ? ' selected' : '') + '>' + esc(c.nama) + (c.emel ? ' (' + esc(c.emel) + ')' : '') + '</option>').join('') +
    '<option value="__baru">+ New customer…</option></select></div><div class="f"><label for="d-tkh">Date</label><input id="d-tkh" name="tarikh" type="date" value="' + esc(d ? d.tarikh : ymd()) + '"></div></div>' +
    '<div id="pel-baru" class="hide card" style="background:var(--bg);display:flex;flex-direction:column;gap:12px"><b>New customer</b>' +
    '<div class="row"><div class="f"><label for="pb-n">Company / person name</label><input id="pb-n" name="pbNama" maxlength="120"></div><div class="f"><label for="pb-e">Email</label><input id="pb-e" name="pbEmel" type="email"></div></div>' +
    '<div class="row"><div class="f"><label for="pb-t">Phone</label><input id="pb-t" name="pbTel" maxlength="30"></div><div class="f" style="flex:2"><label for="pb-a">Address</label><input id="pb-a" name="pbAlamat" maxlength="300"></div></div></div>' +
    '<div class="row"><div class="f" style="flex:2"><label for="d-per">Item</label><input id="d-per" name="perkara" maxlength="200" placeholder="e.g. Futsal Carnival 2027 sponsorship" value="' + esc(d ? d.perkara : '') + '"></div>' +
    '<div class="f"><label for="d-kat">Account category (when paid)</label><select id="d-kat" name="kategori">' + opts(kat, d && d.kategori) + '</select></div></div>' +
    '<div><label class="small" style="font-weight:600">Items</label>' + itemsEditor(d && d.item) + '</div>' +
    '<div class="row"><div class="f" style="max-width:200px"><label for="f-diskaun">Discount (RM)</label><input id="f-diskaun" name="diskaun" type="number" step="0.01" min="0" value="' + esc(d ? d.diskaun || '' : '') + '"></div>' +
    '<div class="f" style="flex:3"><label for="d-nota">Notes / terms</label><textarea id="d-nota" name="nota" rows="2" maxlength="1000">' + esc(d ? d.nota : '') + '</textarea></div></div>' +
    '<button class="btn coral block" type="submit" style="min-height:52px">Save & generate PDF</button></form>';
  recalcItems();
};

async function submitDokumen(form) {
  const items = collectItems();
  if (!items.length) return toast('Please add at least one item.', true);
  const payload = { id: S.params.id || '', jenis: form.jenis.value, tarikh: form.tarikh.value, perkara: form.perkara.value, kategori: form.kategori.value, item: items, diskaun: form.diskaun.value, nota: form.nota.value };
  if (form.pelangganId.value === '__baru') {
    if (!form.pbNama.value.trim()) return toast('Please enter the new customer\'s name.', true);
    payload.pelangganBaru = { nama: form.pbNama.value, emel: form.pbEmel.value, telefon: form.pbTel.value, alamat: form.pbAlamat.value };
  } else payload.pelangganId = form.pelangganId.value;
  const d = await run('Saving & generating PDF…', () => call('saveDokumen', payload));
  toast(d.id + ' saved.'); go('dokumenDetail', { id: d.id });
}

VIEWS.dokumenDetail = async (v, p) => {
  const d = await call('getDokumen', { id: p.id });
  const ed = can(DOKUMEN);
  const sub = d.item.reduce((a, i) => a + i.jumlah, 0);
  let act = '';
  if (ed) {
    if (d.status === 'Draf') act += '<button class="btn out" data-act="go" data-v="dokumenForm" data-id="' + esc(d.id) + '">Edit</button>';
    if (d.status !== 'Batal' && d.pelangganEmel) act += '<button class="btn" data-act="dok-hantar">Email to customer</button>';
    if (d.jenis === 'QT' && ['Draf', 'Dihantar', 'Diterima'].indexOf(d.status) >= 0) act += '<button class="btn coral" data-act="dok-invois">Convert to invoice</button>';
    if (d.jenis === 'INV' && ['Draf', 'Dihantar'].indexOf(d.status) >= 0) act += '<button class="btn coral" data-act="dok-bayar">Mark as paid</button>';
    if (d.tertunggak) act += '<button class="btn out" data-act="dok-ingat">Send reminder</button>';
    if (['Batal', 'Dibayar'].indexOf(d.status) < 0) act += '<button class="btn danger" data-act="dok-batal">Cancel</button>';
  }
  v.innerHTML = head(NAMA_DOK[d.jenis] + ' ' + d.id, 'Created by ' + esc(d.oleh) + ' · ' + fmtDate(d.dicipta), '<button class="btn out" data-act="go" data-v="dokumen" data-jenis="' + d.jenis + '">← List</button>') +
    '<div class="cols"><section class="card" style="flex:3 1 420px;display:flex;flex-direction:column;gap:14px">' +
    '<div class="row between">' + statusPill(d.tertunggak ? 'Tertunggak' : d.status) + '<span class="display" style="font-size:34px;font-weight:800">' + rm(d.jumlah) + '</span></div>' +
    '<dl class="kv"><dt>Customer</dt><dd>' + esc(d.pelangganNama) + (d.pelangganEmel ? '<br><span class="small muted">' + esc(d.pelangganEmel) + '</span>' : '') + '</dd>' +
    '<dt>Date</dt><dd>' + fmtDate(d.tarikh) + '</dd>' +
    (d.jenis === 'INV' ? '<dt>Due date</dt><dd>' + fmtDate(d.tarikhAkhir) + '</dd>' : '') +
    (d.perkara ? '<dt>Item</dt><dd>' + esc(d.perkara) + '</dd>' : '') +
    (d.rujukan ? '<dt>Reference</dt><dd><button class="btn ghost sm" style="padding:0" data-act="go" data-v="dokumenDetail" data-id="' + esc(String(d.rujukan).split(' ')[0]) + '">' + esc(d.rujukan) + '</button></dd>' : '') +
    (d.tarikhBayar ? '<dt>Paid</dt><dd>' + fmtDate(d.tarikhBayar) + ' · ' + esc(d.kaedahBayar || '') + '</dd>' : '') + '</dl>' +
    '<div class="tbl-wrap"><table class="tbl" style="min-width:420px"><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Price</th><th class="r">Total</th></tr></thead><tbody>' +
    d.item.map(i => '<tr><td>' + esc(i.perkara) + '</td><td class="r">' + esc(i.kuantiti) + '</td><td class="r">' + money(i.harga) + '</td><td class="r"><b>' + money(i.jumlah) + '</b></td></tr>').join('') +
    (d.diskaun ? '<tr><td colspan="3" class="r">Discount</td><td class="r">- ' + money(d.diskaun) + '</td></tr>' : '') +
    '</tbody></table></div>' + (d.nota ? '<p class="small" style="margin:0;white-space:pre-line"><b>Notes:</b> ' + esc(d.nota) + '</p>' : '') + '</section>' +
    '<section class="card" style="flex:2 1 280px;align-self:flex-start;display:flex;flex-direction:column;gap:10px"><h2>Actions</h2>' +
    (d.pdfUrl ? '<a class="btn out block" href="' + esc(d.pdfUrl) + '" target="_blank" rel="noopener">Open PDF</a>' : '') +
    (ed ? '<button class="btn ghost block" data-act="dok-pdf">Regenerate PDF</button>' : '') +
    '<div style="display:flex;flex-direction:column;gap:8px">' + act.replace(/class="btn /g, 'class="btn block ') + '</div>' +
    (!d.pelangganEmel && ed ? '<p class="xs muted" style="margin:0">This customer has no email, so send the PDF manually.</p>' : '') + '</section></div>';
  S.dok = d;
};

/* ---------- Semakan bank ---------- */
VIEWS.semakan = async (v, p) => {
  const bulan = p.bulan || prevMonth();
  const d = await call('listSemakan', { bulan });
  const boleh = can(SEMAK);
  v.innerHTML = head('Monthly Bank Reconciliation', 'Match the portal balance with the bank statement / petty cash count') +
    (boleh ? '<form class="card form" data-form="semakan" style="max-width:760px"><h2>New reconciliation</h2>' +
      '<div class="row"><div class="f"><label for="sm-b">Month</label><input id="sm-b" name="bulan" type="month" value="' + esc(bulan) + '" data-change="sm-bulan" required></div>' +
      '<div class="f"><label for="sm-a">Account</label><select id="sm-a" name="akaun" data-change="sm-akaun">' + opts(AKAUN) + '</select></div></div>' +
      '<div class="note" id="sm-portal" data-bank="' + d.cadangan['Bank'] + '" data-pc="' + d.cadangan['Petty Cash'] + '">Portal balance at the end of ' + namaBulan(bulan) + ': <b>&nbsp;' + rm(d.cadangan['Bank']) + '</b></div>' +
      '<div class="row"><div class="f"><label for="sm-p">Bank statement / cash count balance (RM)</label><input id="sm-p" name="bakiPenyata" type="number" step="0.01" required></div>' +
      '<div class="f"><label for="sm-c">Notes</label><input id="sm-c" name="catatan" maxlength="300" placeholder="e.g. RM2 bank charge not recorded yet"></div></div>' +
      '<label class="drop">' + I.up + '<span id="sm-file-lbl">Bank statement (PDF / photo, optional)</span><input type="file" name="file" accept="image/*,application/pdf" data-label="#sm-file-lbl"></label>' +
      '<button class="btn coral" type="submit">Save reconciliation</button></form>' : '') +
    '<section class="card">' + (d.rows.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Month</th><th>Account</th><th class="r">Statement</th><th class="r">Portal</th><th class="r">Difference</th><th>Status</th><th>Checked by</th><th></th></tr></thead><tbody>' +
      d.rows.map(r => {
        const saya = r.pengesahan.some(x => String(x.emel).toLowerCase() === String(S.user.emel).toLowerCase());
        return '<tr><td><b>' + namaBulan(r.bulan) + '</b>' + (r.catatan ? '<br><span class="xs muted">' + esc(r.catatan) + '</span>' : '') + '</td><td>' + esc(r.akaun) + '</td>' +
          '<td class="r">' + money(r.bakiPenyata) + '</td><td class="r">' + money(r.bakiPortal) + '</td><td class="r ' + (Math.abs(r.beza) > 0.009 ? 'amt-out' : '') + '">' + money(r.beza) + '</td>' +
          '<td>' + statusPill(r.status) + '</td><td class="xs">' + r.pengesahan.map(x => esc(roleEn(x.peranan)) + ': ' + esc(x.nama)).join('<br>') + (r.lampiran ? '<br><a href="' + esc(r.lampiran) + '" target="_blank" rel="noopener">statement</a>' : '') + '</td>' +
          '<td class="r">' + (boleh && !saya ? '<button class="btn sm" data-act="sm-sah" data-id="' + esc(r.id) + '">Verify</button>' : (saya ? '<span class="xs muted">Verified</span>' : '')) + '</td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="empty">No reconciliations yet.</div>') + '</section>' +
    '<p class="xs muted" style="margin:0">Each Exco member taps Verify after checking. If the difference is not 0.00, record the missing transactions (e.g. bank charges) and save the reconciliation again.</p>';
};

/* ---------- Laporan tahunan ---------- */
VIEWS.laporan = async (v, p) => {
  const now = new Date().getFullYear();
  const tahun = p.tahun || String(now);
  const L = await call('laporan', { tahun });
  const tbl = (rows, total, label) => '<table class="tbl" style="min-width:0"><tbody>' + (rows.length ? rows.map(x => '<tr><td>' + esc(x.kategori === 'Lain-lain' ? 'Others' : x.kategori) + '</td><td class="r">' + money(x.amaun) + '</td></tr>').join('') : '<tr><td class="muted">None</td><td></td></tr>') +
    '<tr><td><b>' + label + '</b></td><td class="r"><b>' + money(total) + '</b></td></tr></tbody></table>';
  const max = Math.max(1, ...L.bulanan.map(m => Math.max(m.masuk, m.keluar)));
  const A = L.agm || {}; const yoy = (a, b) => b > 0 ? ((a - b) / b * 100 >= 0 ? '+' : '') + Math.round((a - b) / b * 100) + '% vs ' + (Number(L.tahun) - 1) : '';
  const uMax = Math.max(1, ...(A.unit || []).map(x => x.amaun));
  v.innerHTML = '<div class="agm" style="display:flex;flex-direction:column;gap:16px">' + head('Annual Report ' + L.tahun, 'Annual General Meeting · ' + esc(L.kelab || '') + (L.noDaftar ? ' · ROS No. ' + esc(L.noDaftar) : ''), '<span class="noprint row"><button class="btn out" data-act="present">Present mode</button><button class="btn" data-act="lp-pdf">Download PDF</button></span>') +
    '<div class="grid">' +
    '<div class="card stat"><div class="lbl">Total income</div><div class="v g">' + rm(L.jumlahPendapatan) + '</div><div class="xs muted">' + yoy(L.jumlahPendapatan, A.pendapatanLepas) + '</div></div>' +
    '<div class="card stat"><div class="lbl">Total expenses</div><div class="v r">' + rm(L.jumlahPerbelanjaan) + '</div><div class="xs muted">' + yoy(L.jumlahPerbelanjaan, A.perbelanjaanLepas) + '</div></div>' +
    '<div class="card stat"><div class="lbl">' + (L.lebihan >= 0 ? 'Surplus' : 'Deficit') + '</div><div class="v">' + rm(Math.abs(L.lebihan)) + '</div><div class="xs muted">Income − expenses</div></div>' +
    '<div class="card stat"><div class="lbl">Year-end balance</div><div class="v">' + rm(L.tutup['Bank'] + L.tutup['Petty Cash']) + '</div><div class="xs muted">Bank + Petty Cash</div></div>' +
    '<div class="card stat"><div class="lbl">Events held</div><div class="v">' + (A.bilEvent || 0) + '</div><div class="xs muted">' + (A.bilUnit || 0) + ' sports units</div></div>' +
    '<div class="card stat"><div class="lbl">Member participation</div><div class="v">' + (A.penyertaan || 0) + '</div><div class="xs muted">active budget applicants</div></div></div>' +
    ((A.unit || []).length ? '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2>Spending by sports unit</h2><div class="hbar">' + A.unit.map(x => '<div><span class="row between small"><span>' + esc(x.unit) + '</span><b>' + rm(x.amaun) + '</b></span><span class="tr"><i style="width:' + (Math.max(0, x.amaun) / uMax * 100) + '%;background:' + warnaUnit(x.unit) + '"></i></span></div>').join('') + '</div></section>' : '') +
    (L.events.length ? '<section style="display:flex;flex-direction:column;gap:10px"><h2>Event highlights</h2><div class="hl">' + L.events.map(e => '<div class="c"><div class="im">' + (e.foto ? '<img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(e.foto) + '&sz=w800" alt="' + esc(e.aktiviti) + ' photo" data-buang>' : esc(e.aktiviti) + ' photo') + '</div><div style="padding:12px;display:flex;flex-direction:column;gap:6px"><b>' + esc(e.aktiviti) + '</b><span class="xs muted">' + fmtDate(e.tarikh) + (e.unit ? ' · ' + esc(e.unit) : '') + '</span><div class="row between small"><span>Budget <b>' + rm(e.budget) + '</b></span><span>Actual <b class="' + (e.belanja > e.budget ? 'amt-out' : '') + '">' + rm(e.belanja) + '</b></span></div></div></div>').join('') + '</div><p class="xs muted" style="margin:0">Photos come from the event reports applicants upload after each event.</p></section>' : '') +
    '<div class="tabs noprint">' + [now - 2, now - 1, now].map(y => '<button class="' + (String(y) === L.tahun ? 'on' : '') + '" data-act="go" data-v="laporan" data-tahun="' + y + '">' + y + '</button>').join('') + '</div>' +
    '<div class="grid">' +
    '<div class="card stat"><div class="lbl">Total income</div><div class="v g">' + rm(L.jumlahPendapatan) + '</div></div>' +
    '<div class="card stat"><div class="lbl">Total expenses</div><div class="v r">' + rm(L.jumlahPerbelanjaan) + '</div></div>' +
    '<div class="card stat"><div class="lbl">' + (L.lebihan >= 0 ? 'Surplus' : 'Deficit') + '</div><div class="v">' + rm(Math.abs(L.lebihan)) + '</div></div>' +
    '<div class="card stat"><div class="lbl">Year-end balance</div><div class="v">' + rm(L.tutup['Bank'] + L.tutup['Petty Cash']) + '</div><div class="xs muted">Bank ' + rm(L.tutup['Bank']) + ' · Petty Cash ' + rm(L.tutup['Petty Cash']) + '</div></div></div>' +
    '<div class="cols"><section class="card" style="flex:1 1 320px"><h2 style="margin-bottom:8px">Income</h2>' + tbl(L.pendapatan, L.jumlahPendapatan, 'Total') + '</section>' +
    '<section class="card" style="flex:1 1 320px"><h2 style="margin-bottom:8px">Expenses</h2>' + tbl(L.perbelanjaan, L.jumlahPerbelanjaan, 'Total') + '</section></div>' +
    '<section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row between"><h2>Monthly</h2><div class="legend"><span><i style="background:var(--teal)"></i>Income</span><span><i style="background:var(--coral)"></i>Expenses</span></div></div>' +
    '<div class="chart" role="img" aria-label="Monthly chart">' + L.bulanan.map(m => '<div class="m"><div class="b" style="height:' + (m.masuk / max * 100) + '%" title="' + rm(m.masuk) + '"></div><div class="b k" style="height:' + (Math.max(0, m.keluar) / max * 100) + '%" title="' + rm(m.keluar) + '"></div></div>').join('') + '</div>' +
    '<div class="chart-l">' + L.bulanan.map(m => '<span>' + namaBulan(m.bulan).slice(0, 3) + '</span>').join('') + '</div></section>' +
    '<section class="card"><h2 style="margin-bottom:8px">Account balances</h2><div class="tbl-wrap"><table class="tbl" style="min-width:420px"><thead><tr><th>Account</th><th class="r">Opening balance</th><th class="r">Closing balance</th></tr></thead><tbody>' +
    AKAUN.map(a => '<tr><td>' + a + '</td><td class="r">' + money(L.buka[a]) + '</td><td class="r"><b>' + money(L.tutup[a]) + '</b></td></tr>').join('') + '</tbody></table></div></section>' +
    (L.events.length ? '<section class="card"><h2 style="margin-bottom:8px">Closed events</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Event</th><th class="r">Budget</th><th class="r">Actual spend</th></tr></thead><tbody>' +
      L.events.map(e => '<tr style="cursor:pointer" data-act="go" data-v="resitDetail" data-id="' + esc(e.id) + '"><td>' + esc(e.id) + ' · ' + esc(e.aktiviti) + '</td><td class="r">' + money(e.budget) + '</td><td class="r">' + money(e.belanja) + '</td></tr>').join('') + '</tbody></table></div></section>' : '') + '</div>';
};

/* ---------- Tetapan ---------- */
const SETTING_GROUPS = [
  ['Club details', ['Nama Kelab', 'Singkatan', 'Tagline', 'Penggal', 'No Pendaftaran', 'Alamat', 'Emel Kelab', 'Telefon']],
  ['Bank (for invoices)', ['Nama Bank', 'No Akaun Bank', 'Nama Pemegang Akaun', 'Terma Bayaran (hari)']],
  ['Account', ['Baki Awal Bank', 'Baki Awal Petty Cash', 'Tarikh Baki Awal', 'Kategori Masuk', 'Kategori Keluar', 'Unit Sukan']],
  ['Lumut Port events', ['Kategori Lumut Port', 'Wakil Senior Manager']],
  ['Notifications', ['Emel Notifikasi', 'Telegram Bot Token', 'Telegram Chat ID']],
  ['System', ['Kongsi Fail Dengan Link']]
];
VIEWS.tetapan = async (v) => {
  const admin = can(ADMIN);
  let users = [];
  if (admin) { [S.settings, users] = await Promise.all([call('settings'), call('listUsers')]); }
  v.innerHTML = head('Settings', esc(S.user.nama) + ' · ' + esc(roleEn(S.user.jawatan))) +
    '<section class="card form" style="max-width:520px"><h2>My signature</h2><p class="xs muted" style="margin:0">Used on budget PDFs (Prepared / Verified / Approved by). Draw with your finger or mouse.</p>' +
    '<div id="sig-now"></div><canvas class="sig-pad" id="sig-cv"></canvas><div class="row"><button type="button" class="btn out" data-act="sig-clear">Clear</button><button type="button" class="btn" data-act="sig-save">Save signature</button></div></section>' +
    '<form class="card form" data-form="pin" style="max-width:520px"><h2>Change my PIN</h2>' +
    '<div class="row"><div class="f"><label for="p-l">Current PIN</label><input id="p-l" name="lama" type="password" inputmode="numeric" required></div>' +
    '<div class="f"><label for="p-b">New PIN (6–8 digits)</label><input id="p-b" name="baru" type="password" inputmode="numeric" pattern="\\d{6,8}" required></div></div><p class="xs muted" style="margin:0">' + PIN_HINT + '</p>' +
    '<button class="btn" type="submit">Change PIN</button></form>' +
    (admin ? '<section class="card form"><div class="row between"><h2>Portal users</h2><button class="btn sm" data-act="user-add">+ Add user</button></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody>' +
      users.map(u => '<tr><td><b>' + esc(u.nama) + '</b>' + (u.telefon ? '<br><span class="xs muted">' + esc(u.telefon) + '</span>' : '') + '</td><td>' + esc(u.emel) + '</td><td>' + esc(roleEn(u.jawatan)) + (u.eventId ? '<br><span class="xs muted">' + esc(u.eventId) + '</span>' : '') + '</td>' +
        '<td>' + statusPill(u.aktif ? 'Active' : 'Inactive') + '</td><td class="r"><button class="btn ghost sm" data-act="user-edit" data-u="' + esc(JSON.stringify(u)) + '">Edit</button></td></tr>').join('') +
      '</tbody></table></div></section>' +
      '<section class="card form"><h2>Logo & tagline</h2><p class="small muted" style="margin:0">Round logo (PNG/JPG) and tagline image. The tagline looks best as a transparent coral PNG.</p>' +
      '<div class="row"><label class="drop" style="flex:1">' + I.up + '<span>Upload logo</span><input type="file" accept="image/png,image/jpeg" data-change="brand-logo"></label>' +
      '<label class="drop" style="flex:1">' + I.up + '<span>Upload tagline</span><input type="file" accept="image/png,image/jpeg" data-change="brand-tagline"></label></div>' +
      '<div class="hero" style="padding:18px 22px">' + logoHtml('') .replace('<img class=""', '<img style="width:64px;height:64px;border-radius:50%;background:#fff;object-fit:contain"') + '<div class="tag">' + taglineHtml() + '</div></div></section>' +
      '<form class="card form" data-form="settings"><h2>Club settings</h2>' +
      SETTING_GROUPS.map(([g, keys]) => '<h3 style="margin-top:6px">' + g + '</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">' + keys.map(k => {
        const val = S.settings[k] === undefined ? '' : S.settings[k];
        const id = 's-' + k.replace(/\W+/g, '-');
        if (k === 'Emel Notifikasi' || k === 'Kongsi Fail Dengan Link') return '<div class="f"><label for="' + id + '">' + esc(setEn(k)) + '</label><select id="' + id + '" name="' + esc(k) + '">' + opts(['Yes', 'No'], /^(ya|yes)$/i.test(val) ? 'Yes' : 'No') + '</select></div>';
        if (k === 'Alamat') return '<div class="f"><label for="' + id + '">' + esc(setEn(k)) + '</label><textarea id="' + id + '" name="' + esc(k) + '" rows="2">' + esc(val) + '</textarea></div>';
        const type = k === 'Tarikh Baki Awal' ? 'date' : (/^Baki Awal/.test(k) || k === 'Terma Bayaran (hari)') ? 'number" step="0.01' : 'text';
        return '<div class="f"><label for="' + id + '">' + esc(setEn(k)) + (/Kategori|Unit/.test(k) ? ' <span class="xs muted">(separate with commas)</span>' : '') + '</label><input id="' + id + '" name="' + esc(k) + '" type="' + type + '" value="' + esc(val) + '"></div>';
      }).join('') + '</div>' + (g === 'Notifications' ? '<p class="xs muted" style="margin:0">Telegram (optional, saves email quota): create a bot with @BotFather, add it to the members\' group, enter the token &amp; group chat ID, save, then tap Test.</p><button type="button" class="btn out sm" style="align-self:flex-start" data-act="tg-uji">Test Telegram</button>' : '')).join('') +
      '<button class="btn coral" type="submit">Save settings</button></form>' : '');
  S.sig = sigPad($('#sig-cv'));
  call('myTtd').then(img => { const n = $('#sig-now'); if (n && img) n.innerHTML = '<div class="xs muted">Current signature:</div><img src="' + img + '" alt="Current signature" style="max-height:70px;background:#fff;border-radius:8px;padding:4px">'; }).catch(() => { });
};

function userForm(u) {
  u = u || {};
  modal(u.id ? 'Edit user' : 'Add user', '<form class="form" data-form="user"><input type="hidden" name="id" value="' + esc(u.id || '') + '">' +
    '<div class="f"><label for="u-n">Name</label><input id="u-n" name="nama" required maxlength="80" value="' + esc(u.nama || '') + '"></div>' +
    '<div class="f"><label for="u-e">Email</label><input id="u-e" name="emel" type="email" required value="' + esc(u.emel || '') + '"></div>' +
    '<div class="row"><div class="f"><label for="u-t">Phone</label><input id="u-t" name="telefon" maxlength="30" value="' + esc(u.telefon || '') + '"></div>' +
    '<div class="f"><label for="u-j">Role</label><select id="u-j" name="jawatan">' + opts(PERANAN, u.jawatan || 'AJK', roleEn) + '</select></div></div>' +
    '<p class="xs muted" style="margin:0">Event committee and Senior Manager see Lumut Port events only. The Senior Manager approves Lumut Port budgets.</p>' +
    '<div class="row"><div class="f"><label for="u-p">' + (u.id ? 'New PIN (leave blank to keep)' : 'Temporary PIN (6–8 digits)') + '</label><input id="u-p" name="pin" inputmode="numeric" pattern="\\d{6,8}" ' + (u.id ? '' : 'required') + '></div>' +
    (u.id ? '<div class="f"><label for="u-a">Status</label><select id="u-a" name="aktif">' + opts(['Active', 'Inactive'], u.aktif ? 'Active' : 'Inactive') + '</select></div>' : '') + '</div>' +
    '<p class="xs muted" style="margin:0">Tell the user their PIN privately. They can change it in Settings.</p>' +
    '<button class="btn block" type="submit">Save</button></form>');
}

/* ==================== EVENT HANDLERS ==================== */
const ACT = {
  'lompat': el => { const t = document.getElementById(el.dataset.to); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); },
  'go': el => go(el.dataset.v, Object.assign({}, el.dataset.id ? { id: el.dataset.id } : {}, el.dataset.skop ? { skop: el.dataset.skop } : {}, el.dataset.jenis ? { jenis: el.dataset.jenis } : {}, el.dataset.bulan !== undefined ? { bulan: el.dataset.bulan } : {}, el.dataset.akaun !== undefined ? { akaun: el.dataset.akaun } : {}, el.dataset.tahun ? { tahun: el.dataset.tahun } : {}, el.dataset.ym ? { ym: el.dataset.ym } : {}, el.dataset.keep ? { keep: 1 } : {}, el.dataset.q ? { q: el.dataset.q } : {}, el.dataset.unit ? { unit: el.dataset.unit } : {})),
  'back': () => S.prev && S.prev.view !== S.view ? go(S.prev.view, S.prev.params) : go(home()),
  'logout': () => logout(),
  'tb-plus': () => bukaPlus(),
  'sheet-close': () => tutupSheet(),
  'sheet-go': el => { tutupSheet(); ACT.go(el); },
  'push-on': () => mintaPush(),
  'push-tolak': () => { store('ksspl_push_tolak', '1'); go(S.view, S.params); },
  'nav-open': () => setNav(true),
  'nav-close': () => setNav(false),
  'modal-close': () => closeModal(),
  'modal-bg': (el, e) => { if (e.target === el) closeModal(); },
  'modal-ok': () => { if (MODAL_OK) MODAL_OK(); },
  'bud-add': el => { const c = el.closest('.cat'); $('.rows', c).insertAdjacentHTML('beforeend', budRow()); recalcBudget(); $$('.bi', c).pop().querySelector('.p').focus(); },
  'bud-rm': el => { const c = el.closest('.cat'); if ($$('.bi', c).length > 1) el.closest('.bi').remove(); else $$('input', el.closest('.bi')).forEach(i => i.value = i.classList.contains('q') ? 1 : ''); updateBakiNote(); recalcBudget(); },
  'bud-cat-rm': el => { const sec = el.closest('.bsec'); if ($$('.cat', sec).length <= 1) return toast('A budget needs at least one category.', true); el.closest('.cat').remove(); recalcBudget(); updateBakiNote(); },
  'bud-tab': el => {
    const secs = $$('#bud .bsec'); const n = Number(el.dataset.i);
    if (!secs[n].hidden && secs.length) return budRename(n);
    secs.forEach((x, i) => x.hidden = i !== n); budTabs();
  },
  'bud-sec-add': () => budRename(-1),
  'bud-del': async () => {
    const b = S.budget; if (!b) return;
    if (!(await confirmBox('Delete request?', esc(b.id) + ' · ' + esc(b.aktiviti) + ' will be deleted permanently, together with its uploaded receipts and quotations. This cannot be undone.', 'Delete', true))) return;
    await run('Deleting…', () => call('deleteBudget', { id: b.id }));
    toast('Request ' + b.id + ' deleted.'); go('budget');
  },
  'ev-add': el => modal(can(EXCO) ? 'Add event' : 'Add an event', eventForm(el.dataset.t || ymd())),
  'ev-budget': el => {
    const f = $('[data-form="event"]');
    const p = f ? { tarikh: f.tarikh.value, aktiviti: f.nama.value, tempat: f.tempat.value, unit: f.unit.value } : { tarikh: el.dataset.t };
    closeModal(); S.prev = { view: S.view, params: S.params }; go('budgetBaru', p);
  },
  'ev-view': el => {
    const e = kalEvent(el.dataset.id); if (!e) return;
    if (can(EXCO)) return modal('Edit club event', eventForm(e.tarikh, e));
    const tkh = fmtDate(e.tarikh) + (e.tarikhAkhir ? ' – ' + fmtDate(e.tarikhAkhir) : '');
    modal(e.aktiviti, '<dl class="kv"><dt>Date</dt><dd>' + esc(tkh) + '</dd>' + (e.masa ? '<dt>Time</dt><dd>' + esc(e.masa) + '</dd>' : '') + '<dt>Unit</dt><dd>' + esc(e.unit || '-') + '</dd>' +
      (e.tempat ? '<dt>Venue</dt><dd>' + esc(e.tempat) + '</dd>' : '') + (e.catatan ? '<dt>Notes</dt><dd style="white-space:pre-line">' + esc(e.catatan) + '</dd>' : '') + '<dt>Added by</dt><dd>' + esc(e.oleh || '-') + '</dd></dl>' +
      '<p class="xs muted" style="margin:8px 0 0">Club event · no budget</p>');
  },
  'ev-del': async el => {
    const e = kalEvent(el.dataset.id); if (!e) return;
    if (!(await confirmBox('Delete event?', esc(e.aktiviti) + ' on ' + esc(fmtDate(e.tarikh)) + ' will be removed from the calendar.', 'Delete', true))) return;
    await run('Deleting…', () => call('deleteEvent', { id: e.id })); toast('Event deleted.'); go('kalendar', { ym: e.tarikh.slice(0, 7) });
  },
  'kal-ev': el => { if (ajk() && el.dataset.m !== '1') return toast('This event belongs to another member.'); go(el.dataset.v === 'r' ? 'resitDetail' : 'budgetDetail', { id: el.dataset.id }); },
  'dark': () => { const on = document.body.classList.toggle('dark'); store('ksspl_dark', on ? '1' : '0'); },
  'cari': () => bukaCari(),
  'cari-go': el => { closeModal(); go(el.dataset.v, el.dataset.v === 'transaksi' || el.dataset.v === 'belanja' ? {} : { id: el.dataset.id }); },
  'salin': async (el, e) => { e.stopPropagation(); S.salin = await run('Copying…', () => call('salinBudget', { id: el.dataset.id })); go('budgetBaru'); },
  'present': () => { const on = document.body.classList.toggle('present'); if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { }); if (!on && document.fullscreenElement) document.exitFullscreen(); toast(on ? 'Present mode · tap the button again to exit' : 'Present mode off'); },
  'sig-clear': () => S.sig && S.sig.clear(),
  'sig-save': async () => { const png = S.sig && S.sig.png(); if (!png) return toast('Please draw your signature first.', true); await run('Saving…', () => call('saveTtd', { png })); toast('Signature saved.'); go('tetapan'); },
  'semak-resit': async el => {
    let sebab = '';
    if (el.dataset.k === 'tolak') { sebab = await promptBox('Reject receipt', 'Reason (the member will see this)', 'Reject'); if (!sebab) return; }
    await run('Saving…', () => call('semakResit', { id: el.dataset.id, keputusan: el.dataset.k, sebab })); go('resitDetail', { id: S.params.id });
  },
  'akuan': () => modal('No-receipt declaration', '<form class="form" data-form="akuan"><p class="xs muted" style="margin:0">For small items without a receipt, such as parking, toll or market purchases. Maximum RM50 per event (RM' + (50 - S.bud.akuan).toFixed(2) + ' left).</p>' +
    '<div class="f"><label for="ak-k">Item</label><input id="ak-k" name="keterangan" required maxlength="150" placeholder="e.g. Parking at stadium"></div>' +
    '<div class="f"><label for="ak-b">Budget line</label><select id="ak-b" name="baris" required>' + barisOptions(S.bud, ((barisData(S.bud).groups.find(g => g.k === 'E') || { lines: [{ v: 'E' }] }).lines[0] || { v: 'E' }).v) + '</select></div>' +
    '<div class="row"><div class="f"><label for="ak-a">Amount (RM)</label><input id="ak-a" name="amaun" type="number" step="0.01" min="0.01" max="' + (50 - S.bud.akuan).toFixed(2) + '" required></div><div class="f"><label for="ak-t">Date</label><input id="ak-t" name="tarikh" type="date" value="' + ymd() + '"></div></div>' +
    '<label class="chk"><input type="checkbox" name="akur" required><span>I declare I paid this amount for the event and no receipt was given.</span></label><button class="btn block" type="submit">Save declaration</button></form>'),
  'claim-paid': async (el) => {
    const ok = await confirmModal('Mark as paid?', 'You have paid back <b>' + esc(el.dataset.n) + '</b> ' + rm(Number(el.dataset.a)) + ' from the event advance.', 'Yes, paid');
    if (!ok) return;
    await run('Saving…', () => call('bayarClaim', { budgetId: S.params.id, emel: el.dataset.e }));
    toast('Marked as paid.'); go('resitDetail', { id: S.params.id });
  },
  'claim-undo': async (el) => {
    const ok = await confirmModal('Undo paid?', 'Mark the claims of <b>' + esc(el.dataset.n) + '</b> as not paid again.', 'Undo');
    if (!ok) return;
    await run('Saving…', () => call('bayarClaim', { budgetId: S.params.id, emel: el.dataset.e, batal: true }));
    go('resitDetail', { id: S.params.id });
  },
  'hantar-akhir': async () => {
    if (!$('#r-akur').checked) return toast('Please tick the confirmation box.', true);
    if (!(await confirmBox('Submit to Treasurer?', 'Receipts will be locked. The Treasurer will verify them and pay any claims.', 'Submit'))) return;
    await run('Submitting…', () => call('hantarAkhir', { budgetId: S.params.id, akur: true })); toast('Submitted to the Treasurer.'); go('resitDetail', { id: S.params.id });
  },
  'foto-del': async el => { if (!(await confirmBox('Remove photo?', 'The photo will be moved to the Drive trash.', 'Remove', true))) return; await run('Removing…', () => call('deleteFoto', { budgetId: S.params.id, fotoId: el.dataset.id })); go('resitDetail', { id: S.params.id }); },
  'penyata': () => { const w = window.open('', '_blank'); if (!w) return toast('Allow pop-ups to open the statement.', true); tulisCetak(w, penyataHtml(S.bud)); },
  'bud-print': async () => { const b0 = S.view === 'resitDetail' ? S.bud : S.budget; if (!b0) return; const w = window.open('', '_blank'); if (!w) return toast('Allow pop-ups to preview the PDF.', true); w.document.write('<p style="font-family:sans-serif">Preparing…</p>'); const b = await call('getBudget', { id: b0.id, ttd: 1 }).catch(() => b0); w.document.open(); tulisCetak(w, budgetPrintHtml({ akaun: b.akaun, aktiviti: b.aktiviti, tarikhEvent: b.tarikhEvent, tempat: b.tempat, unit: b.unit, item: b.item, pemohon: b.pemohonNama, ttd: b.ttd })); },
  'bud-akaun': el => { S.budAkaun = el.dataset.a; go('budgetBaru', { akaun: el.dataset.a }); },
  'dash-akaun': el => { S.dashAkaun = el.dataset.a; go('dashboard'); },
  'fin-rekod': el => financeForm(el.dataset.j),
  'fin-batal': async el => {
    if (!await confirmBox('Cancel this Finance record?', 'Use this only if it was recorded by mistake.', 'Cancel record', true)) return;
    await run('Cancelling…', () => call('batalAgihan', { id: el.dataset.id })); toast('Finance record cancelled.'); go(S.view, S.params);
  },
  'bud-preview': () => openBudgetPrint({ akaun: S.budAkaun, aktiviti: $('#f-akt').value || 'Event', tarikhEvent: $('#f-tkh').value, tempat: $('#f-ven').value, unit: $('#f-unit').value, item: collectBudget(), pemohon: S.user.nama }),
  'item-add': () => { $('#item-rows').insertAdjacentHTML('beforeend', itemRow()); recalcItems(); const r = $$('#item-rows .it').pop(); $('.p', r).focus(); },
  'item-rm': el => { if ($$('#item-rows .it').length > 1) el.closest('.it').remove(); else $$('input', el.closest('.it')).forEach(i => i.value = ''); recalcItems(); updateBakiNote(); },
  'budget-act': el => actBudget(el.dataset.t),
  'bjenis': el => { S.prev = S.prev || null; go('budgetBaru', Object.assign({}, S.params, { jenis: el.dataset.j })); },
  'bb-item-add': () => { if (S.bb.items.length >= 60) return toast('Maximum 60 items.', true); S.bb.items.push({ perkara: '', kuantiti: '1', unit: 'pcs' }); bbRender(); const ins = $$('#bb-items input[data-bb$=".perkara"]'); if (ins.length) ins[ins.length - 1].focus(); },
  'bb-item-rm': el => { const i = Number(el.dataset.i); S.bb.items.splice(i, 1); S.bb.ven.forEach(v => v.harga.splice(i, 1)); bbRender(); },
  'bb-ven-add': () => { if (S.bb.ven.length >= 5) return; S.bb.ven.push(bbBlankVen()); bbRender(); },
  'bb-ven-rm': el => { const i = Number(el.dataset.i); S.bb.ven.splice(i, 1); bbRender(); },
  'bb-preview': () => bbPreview().catch(() => { }),
  'bb-print': async () => {
    try {
      await run('Preparing PDF…', async (bz) => {
        bz.set('Fetching quotations from Drive…');
        const d = await call('sebutBundle', { budgetId: S.budget.id });
        bz.set('Building PDF…');
        const url = await janaCC(Object.assign({}, d.budget, { items: d.budget.item }), d.files, d);
        ccModal(url);
      });
    } catch (e) { }
  },
  'bb-pay': () => bbBayarForm(),
  'bb-terima': async () => {
    const catatan = ($('#bb-tc') || {}).value || '';
    if (!(await confirmBox('Mark goods received?', 'Confirm that the items in this request have arrived. This is recorded under your name.', 'Received'))) return;
    await run('Saving…', () => call('terimaBarang', { budgetId: S.budget.id, catatan }));
    toast('Goods received recorded.'); go('budgetDetail', { id: S.budget.id });
  },
  'bud-sec-del': el => { const secs = $$('#bud .bsec'); secs[Number(el.dataset.i)].remove(); const r = $$('#bud .bsec'); r.forEach((x, i) => x.hidden = i !== 0); closeModal(); budTabs(); recalcBudget(); updateBakiNote(); },
  'resit-del': async el => {
    if (!(await confirmBox('Delete receipt?', 'The receipt file will be moved to the Drive trash.', 'Delete', true))) return;
    await run('Deleting…', () => call('deleteResit', { id: el.dataset.id })); toast('Receipt deleted.'); go('resitDetail', { id: S.params.id });
  },
  'jana-pdf': () => janaPdf().catch(() => { }),
  'agih-baru': el => agihForm(S.bud, el.dataset.sm === '1'),
  'mohon-baru': () => mohonForm(S.bud),
  'line-pic': el => linePicForm(S.bud, el.dataset.v),
  'mohon-beri': el => { const m = (S.bud.mohon || []).find(x => x.id === el.dataset.id); const root = S.bud.trail.holders[0]; if (!m) return; if (root.pegang < 0.01) return toast(root.nama + ' holds RM 0. Record the Finance advance first.', true); agihForm(S.bud, !sama(S.user.emel, root.emel), m); },
  'mohon-tolak': async el => { const sebab = await promptBox('Decline request', 'Why? The person who asked will get an email.', 'Decline'); if (!sebab) return; await run('Saving…', () => call('jawabMohon', { id: el.dataset.id, tindakan: 'tolak', sebab })); toast('Declined. They have been told.'); go(S.view, S.params); },
  'mohon-batal': async el => { if (!await confirmBox('Cancel request?', 'This removes your advance request.', 'Cancel request', true)) return; await run('Cancelling…', () => call('jawabMohon', { id: el.dataset.id, tindakan: 'batal' })); toast('Request cancelled.'); go(S.view, S.params); },
  'agih-pulang': () => pulangForm(S.bud),
  'ec-add': () => ecForm(S.bud),
  'agih-sah': async el => {
    let sebab = '';
    if (el.dataset.t === 'tolak') { sebab = await promptBox('Money not received', 'What happened? The giver and the Asst. Treasurer will be told.', 'Send'); if (!sebab) return; }
    await run('Saving…', () => call('sahAgihan', { id: el.dataset.id, tindakan: el.dataset.t, sebab }));
    toast(el.dataset.t === 'tolak' ? 'Reported. The giver and the Asst. Treasurer have been told.' : 'Confirmed. Thank you.'); go(S.view, S.params);
  },
  'agih-batal': async el => {
    if (!await confirmBox('Cancel hand-out?', 'This removes the hand-out that is still waiting for confirmation.', 'Cancel hand-out', true)) return;
    await run('Cancelling…', () => call('batalAgihan', { id: el.dataset.id })); toast('Hand-out cancelled.'); go(S.view, S.params);
  },
  'sahkan-resit': async () => {
    if (!(await confirmBox('Close event?', 'Receipts and payments will be locked. No more can be added after this.', 'Close event'))) return;
    await run('Closing…', () => call('sahkanResit', { budgetId: S.params.id })); toast('Event closed.'); go('resitDetail', { id: S.params.id });
  },
  'tx-add': () => txForm(),
  'tx-batal': async el => {
    if (!(await confirmBox('Cancel transaction?', 'Transaction ' + esc(el.dataset.id) + ' will be marked cancelled and left out of the balance. The original record is kept for audit.', 'Cancel it', true))) return;
    await run('Cancelling…', () => call('batalTransaksi', { id: el.dataset.id })); toast('Transaction cancelled.'); go('transaksi', S.params);
  },
  'dok-pdf': async () => { await run('Generating PDF…', () => call('janaPdfDokumen', { id: S.dok.id })); toast('PDF regenerated.'); go('dokumenDetail', { id: S.dok.id }); },
  'dok-hantar': async () => {
    if (!(await confirmBox('Send email?', 'Send ' + esc(NAMA_DOK[S.dok.jenis].toLowerCase()) + ' <b>' + esc(S.dok.id) + '</b> (' + rm(S.dok.jumlah) + ') with the PDF to <b>' + esc(S.dok.pelangganEmel) + '</b>?', 'Hantar'))) return;
    await run('Sending email…', () => call('hantarDokumen', { id: S.dok.id })); toast('Email sent to ' + S.dok.pelangganEmel); go('dokumenDetail', { id: S.dok.id });
  },
  'dok-invois': async () => {
    if (!(await confirmBox('Convert to invoice?', 'A new invoice will be created from quotation ' + esc(S.dok.id) + '.', 'Create invoice'))) return;
    const d = await run('Creating invoice…', () => call('tukarInvois', { id: S.dok.id })); toast('Invoice ' + d.id + ' created.'); go('dokumenDetail', { id: d.id });
  },
  'dok-bayar': () => {
    modal('Mark as paid: ' + S.dok.id, '<form class="form" data-form="bayar"><p style="margin:0">Total: <b>' + rm(S.dok.jumlah) + '</b></p>' +
      '<div class="row"><div class="f"><label for="b-t">Payment date</label><input id="b-t" name="tarikh" type="date" value="' + ymd() + '"></div>' +
      '<div class="f"><label for="b-k">Method</label><select id="b-k" name="kaedah">' + opts(['Bank transfer', 'Cash', 'Cheque', 'DuitNow / QR']) + '</select></div></div>' +
      '<div class="f"><label for="b-c">Account category</label><select id="b-c" name="kategori">' + opts(list(S.settings['Kategori Masuk']), S.dok.kategori) + '</select></div>' +
      '<p class="xs muted" style="margin:0">An official receipt is generated and this amount recorded as income.</p><button class="btn coral block" type="submit">Confirm payment</button></form>');
  },
  'dok-ingat': async () => {
    if (!(await confirmBox('Send reminder?', 'A payment reminder for ' + esc(S.dok.id) + ' will be sent to <b>' + esc(S.dok.pelangganEmel) + '</b>.', 'Hantar'))) return;
    await run('Sending…', () => call('peringatan', { id: S.dok.id })); toast('Reminder sent.');
  },
  'dok-batal': async () => {
    if (!(await confirmBox('Cancel document?', esc(S.dok.id) + ' will be marked cancelled.', 'Cancel it', true))) return;
    await run('Saving…', () => call('statusDokumen', { id: S.dok.id, status: 'Batal' })); go('dokumenDetail', { id: S.dok.id });
  },
  'user-add': () => userForm(),
  'tx-pindah': () => pindahForm(),
  'bayaran-rekod': () => bayaranForm(),
  'lebihan-mohon': async () => {
    const ulasan = ($('#le-ul') || {}).value || '';
    if (!(await confirmBox('Ask to approve the overspend?', 'The President will be asked to approve or reject the overspend of ' + rm(Math.max(0, S.bud.jumlahResit - S.bud.jumlah)) + '.', 'Hantar'))) return;
    await run('Sending…', () => call('mohonLebihan', { budgetId: S.bud.id, ulasan })); toast('Overspend request sent to the President.'); go('resitDetail', { id: S.bud.id });
  },
  'lebihan-putus': async el => {
    const t = el.dataset.t, ulasan = ($('#le-ul') || {}).value || '';
    if (t === 'tolak' && !ulasan.trim()) return toast('Please write the reason for rejecting.', true);
    if (!(await confirmBox(t === 'lulus' ? 'Approve overspend?' : 'Reject overspend?', t === 'lulus' ? 'The club will cover the overspend of ' + rm(S.bud.lebihanAmaun) + '.' : 'The club will only pay up to the original budget.', t === 'lulus' ? 'Lulus' : 'Tolak', t === 'tolak'))) return;
    await run('Saving…', () => call('putusLebihan', { budgetId: S.bud.id, tindakan: t, ulasan })); toast('Decision recorded.'); go('resitDetail', { id: S.bud.id });
  },
  'sm-sah': async el => {
    if (!(await confirmBox('Verify reconciliation?', 'You confirm the statement balance has been checked.', 'Verify'))) return;
    await run('Saving…', () => call('sahSemakan', { id: el.dataset.id })); toast('Verified.'); go('semakan', S.params);
  },
  'lp-pdf': async () => {
    const url = await run('Generating PDF…', () => call('janaLaporanPdf', { tahun: S.params.tahun || String(new Date().getFullYear()) }));
    modal('Report ready', '<p style="margin:0 0 14px">Saved in Google Drive (Laporan Tahunan folder).</p><a class="btn block" href="' + esc(url) + '" target="_blank" rel="noopener">Open PDF</a>');
  },
  'tg-uji': async () => { await run('Testing…', () => call('ujiTelegram', {})); toast('Test message sent to Telegram.'); },
  'lupa-pin': () => {
    const em = ($('#l-emel') || {}).value || '';
    modal('Forgot PIN', '<form class="form" data-form="lupa"><p class="small" style="margin:0">We\'ll email you a 6-digit code to set a new PIN.</p>' +
      '<div class="f"><label for="lp-e">Registered email</label><input id="lp-e" name="emel" type="email" required value="' + esc(em) + '"></div>' +
      '<button class="btn block" type="submit">Send code</button></form>');
  },
  'user-edit': el => userForm(JSON.parse(el.dataset.u))
};

function budRename(n) {
  const secs = $$('#bud .bsec'); const cur = n >= 0 ? secs[n].dataset.nama : '';
  modal(n >= 0 ? 'Rename section' : 'Add section', '<form class="form" data-form="bsec"><input type="hidden" name="i" value="' + n + '">' +
    '<div class="f"><label for="bs-n">Section name</label><input id="bs-n" name="nama" required maxlength="40" placeholder="e.g. Golf" value="' + esc(cur) + '"></div>' +
    '<div class="row">' + (n >= 0 && secs.length > 1 ? '<button type="button" class="btn danger" style="flex:1" data-act="bud-sec-del" data-i="' + n + '">Remove section</button>' : '') +
    '<button class="btn" style="flex:1" type="submit">Save</button></div></form>');
  setTimeout(() => { const i = $('#bs-n'); if (i) i.focus(); }, 50);
}
const FORMS = {
  akuan: async f => { await run('Saving…', () => call('uploadResit', { budgetId: S.params.id, jenis: 'Akuan', baris: f.baris.value, keterangan: f.keterangan.value, amaun: f.amaun.value, tarikh: f.tarikh.value })); closeModal(); toast('Declaration saved.'); go('resitDetail', { id: S.params.id }); },
  bsec: f => {
    const nama = f.nama.value.trim(); if (!nama) return; const n = Number(f.i.value);
    if (n >= 0) { const x = $$('#bud .bsec')[n]; x.dataset.nama = nama; x.dataset.auto = 'no'; }
    else { $$('#bud .bsec').forEach(x => x.hidden = true); $('#bsecs').insertAdjacentHTML('beforeend', budSection(nama, [], true)); }
    closeModal(); budTabs(); recalcBudget();
  },
  event: async f => {
    try {
      const e = await run('Saving…', () => call('saveEvent', { id: f.id.value, nama: f.nama.value, tarikh: f.tarikh.value, tarikhAkhir: f.tarikhAkhir.value, masa: f.masa.value, unit: f.unit.value, tempat: f.tempat.value, catatan: f.catatan.value }));
      closeModal(); toast(f.id.value ? 'Event updated.' : 'Event added to the calendar.'); go('kalendar', { ym: e.tarikh.slice(0, 7) });
    } catch (e) { }
  },
  login: f => doLogin(f).catch(() => { }),
  'pin-wajib': f => simpanPinWajib(f),
  budget: f => submitBudget(f).catch(() => { }),
  agih: f => submitAgih(f).catch(() => { }),
  finance: async f => {
    const file = f.file.files[0];
    await run('Saving…', async () => { const fl = file ? await prepFile(file) : null; await call('rekodFinance', { budgetId: S.bud.id, jenis: f.jenis.value, amaun: f.amaun.value, rujukan: f.rujukan.value, file: fl }); });
    closeModal(); toast(f.jenis.value === 'Finance' ? 'Finance advance recorded. The Senior Manager has been emailed.' : 'Balance back to Finance recorded.'); go(S.view, S.params);
  },
  pulang: f => submitPulang(f).catch(() => { }),
  mohon: f => submitMohon(f).catch(() => { }),
  linepic: f => submitLinePic(f).catch(() => { }),
  ec: async f => {
    await run('Adding…', () => call('tambahEc', { budgetId: S.bud.id, nama: f.nama.value, emel: f.emel.value, telefon: f.telefon.value, pin: f.pin.value }));
    closeModal(); toast(f.nama.value + ' added as event committee. Tell them the portal link and PIN.'); go(S.view, S.params);
  },
  barang: () => submitBarang().catch(() => { }),
  bbayar: async f => {
    if (!f.file.files[0]) return toast('Please upload the vendor receipt / invoice.', true);
    try {
      await run('Saving payment…', async () => {
        const file = await prepFile(f.file.files[0]);
        await call('rekodBayaran', { budgetId: S.budget.id, bayaran: 'Bayar Pembekal', amaun: f.amaun.value, akaun: f.akaun.value, tarikh: f.tarikh.value, rujukan: f.rujukan.value, penerima: f.penerima.value, kategori: f.kategori.value, file });
      });
      closeModal(); toast('Payment recorded.'); go('budgetDetail', { id: S.budget.id });
    } catch (e) { }
  },
  resit: f => submitResit(f).catch(() => { }),
  tx: f => submitTx(f).catch(() => { }),
  dokumen: f => submitDokumen(f).catch(() => { }),
  bayar: async f => {
    try {
      const rr = await run('Recording payment…', () => call('tandaDibayar', { id: S.dok.id, tarikh: f.tarikh.value, kaedah: f.kaedah.value, kategori: f.kategori.value }));
      closeModal(); toast('Paid. Official receipt ' + rr.id + ' generated.'); go('dokumenDetail', { id: rr.id });
    } catch (e) { }
  },
  bayaran: async f => {
    try {
      await run('Saving payment…', async () => {
        const file = f.file.files[0] ? await prepFile(f.file.files[0]) : null;
        await call('rekodBayaran', { budgetId: S.bud.id, bayaran: f.bayaran.value, amaun: f.amaun.value, akaun: f.akaun.value, tarikh: f.tarikh.value, rujukan: f.rujukan.value, penerima: f.penerima.value, kategori: f.kategori.value, file });
      });
      closeModal(); toast('Payment recorded.'); go('resitDetail', { id: S.bud.id });
    } catch (e) { }
  },
  pindah: async f => {
    try {
      await run('Saving…', () => call('addPindahan', { dari: f.dari.value, ke: f.ke.value, amaun: f.amaun.value, tarikh: f.tarikh.value, rujukan: f.rujukan.value, catatan: f.catatan.value }));
      closeModal(); toast('Transfer recorded.'); go('transaksi', S.params);
    } catch (e) { }
  },
  semakan: async f => {
    try {
      await run('Saving reconciliation…', async () => {
        const file = f.file.files[0] ? await prepFile(f.file.files[0]) : null;
        await call('saveSemakan', { bulan: f.bulan.value, akaun: f.akaun.value, bakiPenyata: f.bakiPenyata.value, catatan: f.catatan.value, file });
      });
      toast('Reconciliation saved.'); go('semakan', { bulan: f.bulan.value });
    } catch (e) { }
  },
  lupa: async f => {
    const emel = f.emel.value.trim();
    try {
      const msg = await run('Sending code…', () => call('lupaPin', { emel }));
      modal('Set a new PIN', '<form class="form" data-form="reset"><input type="hidden" name="emel" value="' + esc(emel) + '"><div class="note">' + esc(msg) + '</div>' +
        '<div class="f"><label for="rs-k">6-digit code</label><input id="rs-k" name="kod" inputmode="numeric" maxlength="6" required></div>' +
        '<div class="f"><label for="rs-p">New PIN (6–8 digits)</label><input id="rs-p" name="baru" type="password" inputmode="numeric" pattern="\\d{6,8}" required><span class="xs muted">' + PIN_HINT + '</span></div>' +
        '<button class="btn block" type="submit">Save new PIN</button></form>');
    } catch (e) { }
  },
  reset: async f => {
    try {
      await run('Saving…', () => call('resetPin', { emel: f.emel.value, kod: f.kod.value, baru: f.baru.value }));
      closeModal(); toast('New PIN saved. Please sign in.');
      const le = $('#l-emel'); if (le) le.value = f.emel.value;
    } catch (e) { }
  },
  pin: async f => {
    try { await run('Changing PIN…', () => call('changePin', { lama: f.lama.value, baru: f.baru.value })); f.reset(); toast('PIN changed.'); } catch (e) { }
  },
  user: async f => {
    try {
      await run('Saving…', () => call('saveUser', { id: f.id.value, nama: f.nama.value, emel: f.emel.value, telefon: f.telefon.value, jawatan: f.jawatan.value, pin: f.pin.value, aktif: f.aktif ? f.aktif.value === 'Active' : true }));
      closeModal(); toast('User saved.'); go('tetapan');
    } catch (e) { }
  },
  settings: async f => {
    const data = {}; $$('input,select,textarea', f).forEach(i => { if (i.name) data[i.name] = i.value; });
    try { S.settings = await run('Saving…', () => call('saveSettings', data)); S.brand = await call('branding'); toast('Settings saved.'); renderShell(); go('tetapan'); } catch (e) { }
  }
};

const CHANGE = {
  'ag-item': () => { const t = $$('#modal-body input[name="ag-it"]:checked').reduce((a, x) => a + Number(x.dataset.amt || 0), 0); const a = $('#ag-a'); if (a) a.value = t ? Math.min(t, Number(a.max || t)).toFixed(2) : ''; },
  'bayar-peg': el => { const x = $('#r-peg'); if (x) x.hidden = !(el.value === 'Pendahuluan' || el.value === 'Vendor'); },
  'bb-file': el => { const n = Number(el.dataset.i), f = el.files[0]; if (!f) return; S.bb.ven[n].file = f; const l = $('#bb-fl-' + n); if (l) l.textContent = f.name; },
  'ocr': el => { const f = el.files[0]; if (f) bacaResit(f); },
  'foto': async el => { const f = el.files[0]; if (!f) return; await run('Uploading photo…', async () => call('uploadFoto', { budgetId: S.params.id, file: await prepFile(f) })); go('resitDetail', { id: S.params.id }); },
  'ganti': async el => { const f = el.files[0]; if (!f) return; await run('Uploading…', async () => call('gantiResit', { id: el.dataset.id, file: await prepFile(f) })); toast('Receipt re-uploaded for review.'); go('resitDetail', { id: S.params.id }); },
  'bud-cat-add': el => {
    const k = el.value; if (!k) return; const sec = el.closest('.bsec'); const box = $('.cats', sec);
    const after = $$('.cat', sec).filter(c => c.dataset.k < k).pop();
    if (after) after.insertAdjacentHTML('afterend', budCat(k)); else box.insertAdjacentHTML('afterbegin', budCat(k));
    recalcBudget(); updateBakiNote(); const n = $('.cat[data-k="' + k + '"] .p', sec); if (n) n.focus();
  },
  'bl-pilih': () => barisInfo(),
  'resit-baris': async el => { await run('Saving…', () => call('barisResit', { id: el.dataset.id, baris: el.value })); toast('Budget line updated.'); go('resitDetail', { id: S.params.id }); },
  'bud-unit': el => { const f = $$('#bud .bsec')[0]; if (f && f.dataset.auto !== 'no' && $$('#bud .bsec').length === 1) { f.dataset.nama = el.value; budTabs(); recalcBudget(); } },
  'tx-bulan': el => go('transaksi', { bulan: el.value, akaun: S.params.akaun || '' }),
  'sm-bulan': el => go('semakan', { bulan: el.value }),
  'sm-akaun': el => { const n = $('#sm-portal'); const b = $('#sm-b'); if (n) n.innerHTML = 'Portal balance at the end of ' + namaBulan(b.value) + ': <b>&nbsp;' + rm(el.value === 'Bank' ? n.dataset.bank : n.dataset.pc) + '</b>'; },
  'tx-jenis': el => { const k = $('#x-kat'); k.innerHTML = opts(list(el.value === 'Masuk' ? k.dataset.km : k.dataset.kk)); },
  'pel-baru': el => $('#pel-baru').classList.toggle('hide', el.value !== '__baru'),
  'brand-logo': el => uploadBrand(el, 'logo'),
  'brand-tagline': el => uploadBrand(el, 'tagline')
};

async function uploadBrand(el, kind) {
  const file = el.files[0]; if (!file) return;
  try {
    S.brand = await run('Uploading…', async () => call('uploadBranding', { kind, file: await prepFile(file, { max: kind === 'logo' ? 500 : 1200, keepPng: true }) }));
    toast('Updated.'); renderShell(); go('tetapan');
  } catch (e) { }
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act;
  if (a === 'go') { S.prev = { view: S.view, params: S.params }; }
  if (ACT[a]) { if (el.disabled) return; if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault(); Promise.resolve().then(() => ACT[a](el, e)).catch(() => { }); }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  if (FORMS[f.dataset.form]) Promise.resolve().then(() => FORMS[f.dataset.form](F(f))).catch(() => { });
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset && el.dataset.change && CHANGE[el.dataset.change]) CHANGE[el.dataset.change](el);
  if (el.type === 'file' && el.dataset.label) {
    const n = el.files.length; const lbl = $(el.dataset.label);
    if (lbl) lbl.textContent = n ? (n === 1 ? el.files[0].name : n + ' fail dipilih') : 'Pilih fail';
  }
});
document.addEventListener('input', e => {
  if (e.target.closest('#items') || e.target.id === 'f-diskaun') { recalcItems(); updateBakiNote(); }
  if (e.target.closest('#bsecs') && !e.target.closest('.catadd')) { recalcBudget(); updateBakiNote(); }
  if (e.target.id === 'r-amt') barisInfo();
  if (e.target.dataset && e.target.dataset.bb && S.bb) { bbSet(e.target.dataset.bb, e.target.value); bbCalc(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal-root').innerHTML) closeModal(); });

boot();

/* ---------- App: event receipts laid out as in the concept ---------- */
const _appResitDetail = VIEWS.resitDetail;
VIEWS.resitDetail = async (v, p) => {
  await _appResitDetail(v, p);
  if (S.bud && S.bud.id === p.id && v.querySelector(':scope > .hero')) { try { appResit(v, S.bud); } catch (e) { console.warn('appResit', e); } }
};
function appResit(v, b) {
  const isLp = b.akaun === LP;
  const top = v.firstElementChild, hero = v.querySelector(':scope > .hero');
  const back = top && top.querySelector('button');
  if (back) { back.className = 'ev-back'; back.setAttribute('aria-label', back.textContent.replace('\u2190', '').trim()); back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'; }
  if (top) top.classList.add('ev-top');
  const me = b.trail ? b.trail.holders.find(h => sama(h.emel, S.user.emel)) : null;
  const pct = b.had ? Math.min(100, b.jumlahResit / b.had * 100) : 0;
  let st = [];
  if (me && (me.terima > 0.009 || Math.abs(me.pegang) > 0.009)) st.push([isLp && me.level === 0 ? 'From Finance' : 'Received', rm(me.terima)], [isLp && me.level === 0 ? 'Committee holds' : 'I hold', rm(me.pegang), 1]);
  else st.push(['Receipts', String(b.resit.length)], ['Budget left', rm(Math.max(0, b.had - b.jumlahResit))]);
  st.push(b.tarikhAkhirResit ? ['Due', fmtDate(b.tarikhAkhirResit)] : ['Status', b.status === 'Selesai' ? 'Closed' : 'Open']);
  const head = document.createElement('div');
  head.className = 'ev-head' + (isLp ? ' lp' : '');
  head.innerHTML = (isLp ? '<span class="ev-lp">Lumut Port event</span>' : '') +
    '<p class="ev-meta">' + esc([b.id, isLp && b.unit ? b.unit : 'Owner: ' + b.pemohonNama].join(' \u00b7 ')) + '</p><h1 class="ev-title">' + esc(b.aktiviti) + '</h1>' +
    '<section class="ev-sum"><div class="ev-sum-row"><div><p class="ev-k">Spent of approved budget</p><p class="ev-big">' + rm(b.jumlahResit) + '</p></div><p class="ev-of">of ' + rm(b.had) + '</p></div>' +
    '<div class="ev-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '" aria-label="Spent of approved budget"><i style="width:' + pct + '%"></i></div>' +
    '<div class="ev-stats">' + st.map(x => '<div><p class="ev-k">' + x[0] + '</p><b' + (x[2] ? ' class="hold"' : '') + '>' + esc(x[1]) + '</b></div>').join('') + '</div></section>';
  if (hero) hero.replaceWith(head);
  const h2 = t => [...v.querySelectorAll('section')].find(s => { const x = s.querySelector('h2'); return x && x.textContent.trim().indexOf(t) === 0; });
  const notes = [...v.querySelectorAll(':scope > .note')];
  const P = { r: [], m: [], f: [] };
  notes.forEach(n => { if (/Receipts can be added anytime/.test(n.textContent)) n.remove(); else (/Company money/.test(n.textContent) ? P.m : P.r).push(n); });
  [h2('Receipts so far'), h2('No-receipt declarations'), h2('Claims to settle')].forEach(x => x && P.r.push(x));
  [h2('Overspend'), v.querySelector('section.bva'), v.querySelector('#trail-card'), h2('Payments'), h2('Finance advance')].forEach(x => x && P.m.push(x));
  [h2('Event photos'), v.querySelector('#fs-card')].concat([...v.querySelectorAll('.cols .note')].filter(n => /Submitted by/.test(n.textContent)), [v.querySelector('#tutup-card')]).forEach(x => x && P.f.push(x));
  const form = v.querySelector('form[data-form="resit"]');
  const cols = v.querySelector(':scope > .cols');
  if (cols) [...cols.querySelectorAll(':scope > div > *')].forEach(x => { if (x !== form && ![].concat(P.r, P.m, P.f).includes(x)) P.r.push(x); });
  const T = [['r', 'Receipts'], ['m', 'Money'], ['f', 'Finish']];
  const cur = S.resitTab && S.resitTab.id === b.id ? S.resitTab.t : 'r';
  const seg = document.createElement('div');
  seg.className = 'ev-seg'; seg.setAttribute('role', 'tablist'); seg.setAttribute('aria-label', 'Event sections');
  seg.innerHTML = T.map(([k, l]) => '<button type="button" role="tab" data-act="ev-tab" data-t="' + k + '" aria-selected="' + (k === cur) + '">' + l + '</button>').join('');
  const frag = document.createDocumentFragment();
  frag.appendChild(seg);
  T.forEach(([k]) => { const d = document.createElement('div'); d.className = 'ev-pan'; d.dataset.t = k; d.setAttribute('role', 'tabpanel'); d.hidden = k !== cur; P[k].forEach(x => d.appendChild(x)); frag.appendChild(d); });
  const sp = document.createElement('div'); sp.className = 'ev-spacer'; frag.appendChild(sp);
  if (cols) cols.replaceWith(frag); else v.appendChild(frag);
  if (form) {
    const hr = form.firstElementChild;
    if (hr) { hr.className = 'ev-sh-h'; hr.innerHTML = '<h2>New receipt</h2><button type="button" data-act="ev-snap-close">Cancel</button>'; }
    const q = x => form.querySelector(x);
    const drop = q('label.drop');
    if (drop) { drop.classList.add('ev-cam'); const t = drop.querySelector('span'); if (t) t.textContent = 'Tap to snap the receipt'; }
    const amt = q('#r-amt'), F = x => { const e = q(x); return e && e.closest('.f'); };
    const amtF = F('#r-amt'), tkhF = F('#r-tkh'), kedaiF = F('#r-kedai'), invF = F('#r-inv'), blF = F('#r-bl'), whoF = q('.who') && q('.who').closest('.f');
    if (amtF && tkhF && kedaiF && invF && blF && whoF) {
      amtF.classList.add('ev-amt'); amtF.style.maxWidth = '';
      const lab = amtF.querySelector('label'); if (lab) lab.textContent = 'Amount';
      const w = document.createElement('div'); w.className = 'ev-amt-in'; w.innerHTML = '<span aria-hidden="true">RM</span>';
      amt.replaceWith(w); w.appendChild(amt); amt.setAttribute('inputmode', 'decimal'); amt.placeholder = '0.00';
      tkhF.style.maxWidth = ''; invF.style.maxWidth = '';
      const r2 = document.createElement('div'); r2.className = 'row'; r2.style.alignItems = 'stretch'; r2.append(tkhF, invF);
      [blF, whoF].forEach(f => [...f.children].forEach(c => { if (c.tagName === 'SPAN' && c.classList.contains('xs')) c.classList.add('ev-hint'); }));
      const order = [form.firstElementChild, drop, q('#r-ocr'), amtF, whoF, blF, q('#bl-box'), kedaiF, r2, q('details'), q('button[type=submit]')].filter(Boolean);
      [...form.children].forEach(c => { if (!order.includes(c) && c.classList.contains('row')) c.remove(); });
      order.forEach(c => form.appendChild(c));
    }
    const sh = document.createElement('div');
    sh.className = 'ev-sheet'; sh.hidden = true;
    sh.innerHTML = '<div class="ev-sheet-bg" data-act="ev-snap-close"></div><div class="ev-sheet-p" role="dialog" aria-modal="true" aria-label="New receipt"><i class="ash-g" aria-hidden="true"></i></div>';
    sh.querySelector('.ev-sheet-p').appendChild(form);
    v.appendChild(sh);
    v.insertAdjacentHTML('beforeend', '<div class="ev-fab' + (isLp ? ' lp' : '') + '"' + (cur === 'r' ? '' : ' hidden') + '><button type="button" class="btn" data-act="ev-snap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>Snap a receipt</button></div>');
  }
  if (isLp) [...v.children].forEach(c => c.classList.add('evlp'));
}
function evTab(t) {
  if (S.bud) S.resitTab = { id: S.bud.id, t: t };
  $$('#view .ev-seg [role=tab]').forEach(x => x.setAttribute('aria-selected', String(x.dataset.t === t)));
  $$('#view .ev-pan').forEach(x => { x.hidden = x.dataset.t !== t; });
  const f = $('#view .ev-fab'); if (f) f.hidden = t !== 'r';
}
document.addEventListener('change', e => {
  const i = e.target; if (!i || !i.matches || !i.matches('.ev-cam input[type=file]')) return;
  const f = i.files && i.files[0], lab = i.closest('.ev-cam'); if (!f || !lab) return;
  lab.classList.add('has-file');
  if (/^image\//.test(f.type)) { try { if (lab._u) URL.revokeObjectURL(lab._u); lab._u = URL.createObjectURL(f); lab.style.setProperty('background-image', 'url("' + lab._u + '")', 'important'); } catch (x) { } }
}, true);
/* ---------- App: request board as a list on phones ---------- */
const _appPapan = VIEWS.papan;
VIEWS.papan = async (v, p) => {
  if (!matchMedia('(max-width:900px)').matches) return _appPapan(v, p);
  const rows = await call('papan');
  const STG = [['w', 'Waiting', ['PenBendahari', 'Bendahari', 'Presiden']], ['r', 'Running', ['Resit']], ['c', 'Closing', ['Semak']], ['d', 'Done', ['Selesai']]];
  const unit = (p && p.unit) || '';
  const pool = rows.filter(r => !unit || r.unit === unit);
  const n = k => pool.filter(r => STG.find(x => x[0] === k)[2].includes(r.col)).length;
  const stg = (p && p.jenis) || (n('w') ? 'w' : n('r') ? 'r' : n('c') ? 'c' : 'd');
  const cols = STG.find(x => x[0] === stg)[2];
  const jaw = S.user.jawatan;
  const mine = r => (r.status === 'Menunggu Penolong Bendahari' && jaw === 'Penolong Bendahari') || (r.status === 'Menunggu Bendahari' && jaw === 'Bendahari') ||
    (r.status === 'Menunggu Presiden' && jaw === 'Presiden') || (r.status === 'Menunggu Pengurus Kanan' && sm()) || (r.status === 'Perlu Pinda' && r.milik) || (r.col === 'Semak' && can(KEWANGAN));
  const list = pool.filter(r => cols.includes(r.col));
  const units = [...new Set(rows.map(r => r.unit).filter(Boolean))].sort();
  const steps = r => {
    const flow = r.akaun === LP ? ['Presiden'] : r.jenis === 'Barang' ? ['PenBendahari', 'Bendahari', 'Presiden'] : ['Bendahari', 'Presiden'];
    const at = flow.indexOf(r.col); if (at < 0) return '';
    return '<span class="pp-steps" aria-label="Step ' + (at + 1) + ' of ' + flow.length + '">' + flow.map((x, i) => '<i class="' + (i <= at ? 'd' : '') + '"></i>').join('') + '</span>';
  };
  const right = r => r.col === 'Resit' ? (r.jenis === 'Barang' ? (r.terima ? 'received' : 'to pay / receive') : r.resit + ' receipts \u00b7 due ' + fmtDate(r.akhir))
    : r.col === 'Selesai' ? fmtDate(r.tarikh) : r.col === 'Semak' ? 'to verify' : (r.status === 'Perlu Pinda' ? 'changes asked \u00b7 ' : '') + (r.hari ? r.hari + (r.hari === 1 ? ' day' : ' days') : 'today');
  const item = r => {
    const to = r.jenis !== 'Barang' && ['Resit', 'Semak', 'Selesai'].includes(r.col) ? 'resitDetail' : 'budgetDetail';
    return '<div class="pp-item' + (r.akaun === LP ? ' lp' : '') + '" data-q="' + esc([r.aktiviti, r.pemohon, r.unit, r.id, r.jumlah].join(' ').toLowerCase()) + '"><button class="pp-row" data-act="go" data-v="' + to + '" data-id="' + esc(r.id) + '"><span class="m"><b>' + esc(r.aktiviti) + '</b><small>' + esc(r.pemohon) + (r.unit ? ' \u00b7 ' + esc(r.unit) : '') + '</small>' +
      (r.akaun === LP ? '<span class="pp-lp">Lumut Port</span>' : '') + (stg === 'w' ? steps(r) : '') + '</span><span class="r"><b>' + rm(r.jumlah).replace('RM ', '') + '</b><small class="' + (r.merah ? 'late' : '') + '">' + esc(right(r)) + '</small></span></button>' +
      (r.col === 'Selesai' && !audit() && r.jenis !== 'Barang' ? '<button class="pp-copy" data-act="salin" data-id="' + esc(r.id) + '">Copy for next year</button>' : '') + '</div>';
  };
  const block = (title, arr, me) => arr.length ? '<p class="pp-h' + (me ? ' mine' : '') + '">' + title + '</p><div class="pp-list">' + arr.map(item).join('') + '</div>' : '';
  const a = list.filter(mine), b = list.filter(r => !mine(r));
  v.innerHTML = '<h1>Requests</h1>' +
    '<div class="pp-search"><label class="pp-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><input id="pp-q" type="search" placeholder="Search requests" aria-label="Search requests" autocomplete="off"></label>' +
    (units.length > 1 ? '<select class="pp-unit" data-change="pp-unit" aria-label="Unit"><option value="">All units</option>' + units.map(u => '<option' + (u === unit ? ' selected' : '') + '>' + esc(u) + '</option>').join('') + '</select>' : '') + '</div>' +
    '<div class="pp-st" role="tablist" aria-label="Stage">' + STG.map(([k, l]) => '<button role="tab" aria-selected="' + (k === stg) + '" class="' + (k === stg ? 'on' : '') + '" data-act="go" data-v="papan" data-jenis="' + k + '"' + (unit ? ' data-unit="' + esc(unit) + '"' : '') + '>' + l + (n(k) ? ' <span>' + n(k) + '</span>' : '') + '</button>').join('') + '</div>' +
    (list.length ? block(stg === 'c' ? 'To verify' : 'Your turn', a, true) + block(a.length ? (stg === 'w' ? 'With others' : 'Others') : '', b, false) : '<div class="pp-list"><div class="pp-empty">Nothing here right now.</div></div>') +
    (list.some(r => r.merah) ? '<p class="xs muted" style="margin:0">Red = waiting over 3 days or receipts 14+ days late (Exco gets notified).</p>' : '');
  if (!a.length) { const h = v.querySelector('.pp-h:not(.mine)'); if (h && !h.textContent) h.remove(); }
};
document.addEventListener('input', e => {
  if (!e.target || e.target.id !== 'pp-q') return;
  const q = e.target.value.trim().toLowerCase();
  $$('#view .pp-item').forEach(x => { x.hidden = !!q && x.dataset.q.indexOf(q) < 0; });
  $$('#view .pp-list').forEach(l => { const any = [...l.querySelectorAll('.pp-item')].some(x => !x.hidden); l.hidden = !any; const h = l.previousElementSibling; if (h && h.classList.contains('pp-h')) h.hidden = !any; });
});
document.addEventListener('change', e => {
  if (!e.target || !e.target.matches || !e.target.matches('.pp-unit')) return;
  go('papan', Object.assign({}, S.params.jenis ? { jenis: S.params.jenis } : {}, e.target.value ? { unit: e.target.value } : {}));
});
ACT['ev-tab'] = el => evTab(el.dataset.t);
ACT['ev-snap'] = () => { const s = $('#view .ev-sheet'); if (!s) return; s.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('on'))); };
ACT['ev-snap-close'] = () => { const s = $('#view .ev-sheet'); if (!s) return; s.classList.remove('on'); setTimeout(() => { s.hidden = true; }, 260); };
const _appLompat = ACT.lompat;
ACT.lompat = el => { const t = document.getElementById(el.dataset.to); const pan = t && t.closest('.ev-pan'); if (pan && pan.hidden) evTab(pan.dataset.t); _appLompat(el); };
