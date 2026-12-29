/* KSSPL speed module, loaded after app.js. Receipts: shrink early, keep opened files on the phone, show the event straight after saving.
   Saved files are cleared at sign out. A receipt is only reported as saved after the server confirms it. */
(() => {
  const UJIAN = location.pathname.indexOf('/app-test/') >= 0;
  const SIMPAN = 'resit:' + location.pathname.replace(/[^/]*$/, ''), HAD = 40;
  const l = document.createElement('link'); l.rel = 'preconnect'; l.href = 'https://script.google.com'; document.head.appendChild(l);

  /* ---------- timing (test app only): action names and seconds, no data ---------- */
  const MASA = {};
  const hantarAsal = hantar;
  window.hantar = (a, p) => {
    const t = performance.now(), j = hantarAsal(a, p);
    if (UJIAN) j.then(() => { const m = MASA[a] || (MASA[a] = []); m.push((performance.now() - t) / 1000); if (m.length > 20) m.shift(); }, () => { });
    return j;
  };

  /* ---------- shrink the photo as soon as it is chosen ---------- */
  const SEDIA = new WeakMap(), prepAsal = prepFile;
  async function kecil(file) {
    if (!/^image\//.test(file.type)) return prepAsal(file);
    const u = URL.createObjectURL(file);
    try {
      const img = await loadImg(u), sc = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      const b = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.7)); if (!b) throw new Error('Could not read the image.');
      return { name: file.name.replace(/\.\w+$/, '') + '.jpg', mime: 'image/jpeg', data: (await readAsDataURL(b)).split(',')[1] };
    } finally { URL.revokeObjectURL(u); }
  }
  window.prepFile = (file, opt) => {
    if (opt) return prepAsal(file, opt);
    if (!SEDIA.has(file)) { const j = kecil(file).catch(() => prepAsal(file)); j.catch(() => SEDIA.delete(file)); SEDIA.set(file, j); }
    return SEDIA.get(file);
  };
  document.addEventListener('change', e => { const t = e.target; if (t && t.type === 'file' && t.name === 'file' && t.files[0]) prepFile(t.files[0]).catch(() => { }); }, true);
  const keBlob = f => { const s = atob(f.data), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: f.mime || 'application/octet-stream' }); };
  /* ---------- read the receipt: photo or PDF ---------- */
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/'; let PDFL = null;
  const muatPdf = () => PDFL || (PDFL = new Promise((ya, x) => {
    const s = document.createElement('script'); s.src = PDFJS + 'pdf.min.js';
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ya(window.pdfjsLib); };
    s.onerror = () => { PDFL = null; x(new Error('PDF reader could not load.')); }; document.head.appendChild(s);
  }));
  /* photo: the club server reads it with Google Vision; if that is not available, the phone reads it itself */
  async function teksServer(b) {
    const c = new AbortController(), j = setTimeout(() => c.abort(), 12000);
    try {
      const data = (await readAsDataURL(b)).split(',')[1];
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ app: 1, a: 'bacaGambar', t: S.token, p: { data } }), credentials: 'omit', signal: c.signal }), o = await r.json();
      return o && o.ok && o.data && String(o.data.teks || '').replace(/\s/g, '').length > 10 ? o.data.teks : '';
    } catch (e) { return ''; } finally { clearTimeout(j); }
  }
  async function teksGambar(b) { const s = await teksServer(b); return s || teksPhone(b); }
  async function teksPhone(b) { const T = await loadTess(); return (await T.recognize(b, 'eng')).data.text || ''; }
  async function teksPdf(file) {
    const L = await muatPdf(), tugas = L.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }), d = await tugas.promise;
    try {
      let t = '';
      for (let n = 1; n <= Math.min(d.numPages, 3); n++) { /* words on the same height become one line */
        const it = (await (await d.getPage(n)).getTextContent()).items.filter(i => i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5] })).sort((a, b) => b.y - a.y);
        const g = []; for (const i of it) { const k = g[g.length - 1]; if (k && Math.abs(k.y - i.y) < 3) k.i.push(i); else g.push({ y: i.y, i: [i] }); }
        t += g.map(k => k.i.sort((a, b) => a.x - b.x).map(i => i.s).join(' ')).join('\n') + '\n';
      }
      if (t.replace(/\s/g, '').length > 40) return t;
      const p = await d.getPage(1), v0 = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: 1600 / Math.max(v0.width, v0.height) }), c = document.createElement('canvas'); /* scanned PDF */
      c.width = Math.round(v.width); c.height = Math.round(v.height); await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
      return teksGambar(await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)));
    } finally { tugas.destroy(); }
  }
  function kenal(txt) {
    const baris = txt.split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean), o = {};
    const num = l => (l.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+\.\d{2}0?(?!\d)/g) || []).map(Number);
    const BUKAN = /sub\s*-?\s*total|discount|diskaun|saving|qty|quantity|kuantiti|change\b|baki|tax\s*(amount|total)|total\s*(tax|sst|gst|item|exclu)|rounding/i;
    const cari = re => { for (let i = baris.length - 1; i >= 0; i--) if (re.test(baris[i]) && !BUKAN.test(baris[i])) { const n = num(baris[i]).concat(num(baris[i]).length ? [] : num(baris[i + 1] || '').slice(0, 1)); if (n.length) return Math.max(...n); } return null; };
    o.amaun = cari(/grand\s*total|total\s*(payable|payment|amount|due|paid|\(?rm|\(?myr)|amount\s*(due|paid|payable)|jumlah\s*(besar|bayaran|perlu)|order\s*total/i) ?? cari(/total|jumlah|amount|nett?\b/i);
    if (o.amaun === null) { const s = baris.flatMap(num); if (s.length) o.amaun = Math.max(...s); }
    const BLN = { jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 }, th = Number(new Date().getFullYear());
    const tkh = (y, m, d) => { y = Number(y); if (y < 100) y += 2000; m = Number(m); d = Number(d); return m >= 1 && m <= 12 && d >= 1 && d <= 31 && y >= th - 2 && y <= th + 1 ? y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0') : null; };
    const tkhBaris = l => { let m;
      if ((m = l.match(/\b(20\d{2})[\/\-.](\d{1,2})[\/\-.](\d{1,2})\b/))) return tkh(m[1], m[2], m[3]);
      if ((m = l.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d{2}|\d{2}(?!\d))/))) return tkh(m[3], m[2], m[1]);
      if ((m = l.match(/\b(\d{1,2})(?:st|nd|rd|th)?[\s\-]*([A-Za-z]{3})[a-z]*[\s,\-]+(\d{4}|\d{2})\b/)) && BLN[m[2].toLowerCase()]) return tkh(m[3], BLN[m[2].toLowerCase()], m[1]);
      if ((m = l.match(/\b([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})\b/)) && BLN[m[1].toLowerCase()]) return tkh(m[3], BLN[m[1].toLowerCase()], m[2]);
      return null; };
    const utama = baris.filter(l => /date|tarikh/i.test(l) && !/deliver|due|expir|valid|print/i.test(l));
    for (const l of utama.concat(baris.filter(l => !/deliver|due|expir|valid/i.test(l)))) if ((o.tarikh = tkhBaris(l))) break;
    /* shop: ignore the buyer (Lumut Port) and the lines of the buyer's address */
    let pembeli = 0;
    const kedai = baris.slice(0, 16).filter(l => { if (/customer|bill(ed)?\s*to|ship(ping)?\s*(to|info)|deliver/i.test(l)) { pembeli = 4; return false; } return pembeli-- <= 0 && !/lumut\s*(maritime|port)|yuzrizal/i.test(l); })
      .map(l => l.replace(/\b(order|official|sales|cash|tax|e)?[\s\-]*(receipt|invoice|resit|bill)\b.*$/i, '').replace(/^(sold by|seller|merchant|penjual|from)\s*:\s*/i, '').replace(/[\s(#]*\d{6,}.*$/, '').replace(/^mall\s+(?=.*store)/i, '').replace(/[^\w).]+$/, '').trim())
      .filter(l => /[A-Za-z]{3,}/.test(l) && !/\d\.\d{2}\b|kuantiti|quantity|jumlah|total|tarikh|\bdate\b|page|order|payment/i.test(l));
    const awal = kedai.find(l => baris.slice(0, 2).some(b => b.includes(l)));
    let s = kedai.find(l => /\bsdn\.?\s*bhd|\bbhd\b|enterprise|trading|\bcaf[eé]\b|kafe|restoran|restaurant|kedai|pharmacy|farmasi|\bmart\b|\bstore\b|creative|bakery|\bhotel\b|resources/i.test(l)) || (/shopee/i.test(txt) ? 'Shopee' : /lazada/i.test(txt) ? 'Lazada' : awal);
    if (s && /^(kafe|cafe|restoran|restaurant|kedai)\W*(\(?m\)?)?$/i.test(s) && kedai[kedai.indexOf(s) + 1]) s += ' ' + kedai[kedai.indexOf(s) + 1]; /* the name goes on to the next line */
    if (s) o.kedai = s.slice(0, 100);
    const inv = txt.match(/(?:receipt|invoice|inv|bill|resit|order)[ \t]*(?:no\.?|number|id|#)[ \t]*[:#]?[ \t]*([A-Z0-9][A-Z0-9\-\/]{2,30})/i); if (inv && /\d/.test(inv[1])) o.inv = inv[1].slice(0, 40);
    return o;
  }
  window.bacaResit = async file => {
    const pdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name), kotak = $('#r-ocr'); if (!kotak || !(pdf || /^image\//.test(file.type))) return;
    const pilih = () => { const i = $('[data-form="resit"] input[type=file]'); return !i || !i.files[0] || i.files[0] === file; };
    kotak.hidden = false; kotak.textContent = pdf ? 'Reading the PDF…' : 'Reading the photo…';
    try {
      let txt;
      if (pdf) txt = await teksPdf(file);
      else { let k = file; try { const f = await prepFile(file); k = new File([keBlob(f)], f.name, { type: f.mime }); } catch (e) { } if (!pilih()) return; txt = await teksGambar(k); }
      const f = $('[data-form="resit"]'); if (!f || !pilih()) return;
      const o = kenal(txt); if (!o.amaun && !o.tarikh && !o.kedai) throw new Error('nothing found');
      if (o.amaun && !f.amaun.value) f.amaun.value = o.amaun.toFixed(2);
      if (o.tarikh) f.tarikh.value = o.tarikh;
      if (o.kedai && !f.kedai.value) f.kedai.value = o.kedai;
      if (o.inv && f.noInvois && !f.noInvois.value) f.noInvois.value = o.inv;
      barisInfo();
      kotak.innerHTML = '<b style="color:var(--teal)">Read from the ' + (pdf ? 'PDF' : 'photo') + ' · please check' + (o.amaun ? '' : ' and type the amount') + '</b>';
    } catch (e) { if (pilih()) kotak.textContent = 'Could not read the ' + (pdf ? 'PDF' : 'photo') + '. Please type the details.'; }
  };

  /* ---------- files already opened stay on the phone until sign out ---------- */
  const kunci = url => location.origin + '/__resit/' + encodeURIComponent(url), DALAM = new Map();
  const bukaStor = () => ('caches' in window ? caches.open(SIMPAN) : Promise.reject(new Error('no cache')));
  async function dariPhone(url) { try { const r = await (await bukaStor()).match(kunci(url)); return r ? await r.blob() : null; } catch (e) { return null; } }
  async function kePhone(url, b, tok) {
    try { const c = await bukaStor(); if (S.token !== tok) return; await c.put(kunci(url), new Response(b, { headers: { 'Content-Type': b.type } })); if (S.token !== tok) return void caches.delete(SIMPAN); const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - HAD))) await c.delete(k); } catch (e) { }
  }
  function ambilFail(url) {
    if (DALAM.has(url)) return DALAM.get(url);
    const tok = S.token, j = (async () => {
      const ada = await dariPhone(url); if (ada) return ada;
      const b = keBlob(urus(await hantar('lihatFail', { url }))); kePhone(url, b, tok); return b;
    })();
    DALAM.set(url, j); j.catch(() => { }).finally(() => DALAM.delete(url));
    return j;
  }
  const keluarAsal = keluarTempatan;
  window.keluarTempatan = () => { keluarAsal(); DALAM.clear(); tutup(); try { caches.delete(SIMPAN); } catch (e) { } };

  /* ---------- viewer inside the app ---------- */
  let PAPAR = null;
  function tutup() { if (!PAPAR) return; const p = PAPAR; PAPAR = null; if (p.u) setTimeout(() => URL.revokeObjectURL(p.u), 60000); p.el.remove(); if (p.fokus && p.fokus.isConnected) p.fokus.focus(); }
  window.bukaFail = async url => {
    tutup();
    const el = document.createElement('div'), p = PAPAR = { el, fokus: document.activeElement };
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'File');
    el.style.cssText = 'position:fixed;inset:0;z-index:90;background:#0B2B2C;color:#fff;display:flex;flex-direction:column';
    el.innerHTML = '<div style="padding:calc(env(safe-area-inset-top) + 8px) 12px 8px;display:flex;justify-content:flex-end"><button type="button" style="min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#fff;color:#0B2B2C;font:700 15px/1 inherit">Close</button></div><div class="lj" style="flex:1;overflow:auto;display:flex;padding:0 12px calc(env(safe-area-inset-bottom) + 12px)"><span style="margin:auto" role="status">Opening file…</span></div>';
    const btn = el.querySelector('button'); btn.onclick = tutup; document.body.appendChild(el); btn.focus();
    const kotak = el.querySelector('.lj');
    try {
      const b = await ambilFail(url); if (PAPAR !== p) return;
      p.u = URL.createObjectURL(b); kotak.innerHTML = '';
      if (/^image\//.test(b.type)) {
        const i = new Image(); i.alt = 'Receipt'; i.style.cssText = 'margin:auto;max-width:100%;max-height:100%;object-fit:contain';
        let besar = false; i.onclick = () => { besar = !besar; i.style.maxWidth = besar ? 'none' : '100%'; i.style.maxHeight = besar ? 'none' : '100%'; i.style.width = besar ? '220%' : ''; };
        i.src = p.u; kotak.appendChild(i);
      } else {
        const a = document.createElement('a'); a.href = p.u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open PDF';
        a.style.cssText = 'margin:auto;padding:16px 26px;border-radius:999px;background:#fff;color:#0B2B2C;font-weight:700;text-decoration:none'; kotak.appendChild(a);
      }
    } catch (e) { if (PAPAR === p) tutup(); toast(e.message || 'Could not open the file.', true); }
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });

  /* Quietly fetch the newest receipts of the event being looked at, one at a time. */
  let GILIR = 0;
  async function siapkan(id) {
    const n = ++GILIR; if (navigator.connection && navigator.connection.saveData) return;
    await new Promise(r => setTimeout(r, 1200));
    const us = ((S.bud && S.bud.id === id && S.bud.resit) || []).filter(r => r.url).slice(-4).reverse().map(r => r.url);
    for (const u of us) { if (n !== GILIR || S.view !== 'resitDetail' || !S.token || document.hidden) return; try { await ambilFail(u); } catch (e) { return; } }
  }
  const viewAsal = VIEWS.resitDetail;
  VIEWS.resitDetail = async (v, p) => {
    await viewAsal(v, p); if (S.view !== 'resitDetail') return;
    if (LEPAS[p.id] && LEPAS[p.id].tunggu) v.insertAdjacentHTML('afterbegin', '<div class="card small" id="lj-nota" role="status">Receipt saved. Updating the list…</div>');
    siapkan(p.id);
  };

  /* ---------- after saving: show the event at once, then refresh it ---------- */
  const LEPAS = {}, callAsal = call; let SIAP = null;
  window.call = async (a, p) => {
    const x = a === 'getBudget' && p && LEPAS[p.id];
    if (x && Date.now() < x.had) { const d = bacaCache(kunciCache(a, { id: p.id })); if (d !== undefined) return d; }
    if (a !== 'getBudget' && !CACHE_OK.has(a) && !BACA_SAHAJA.has(a)) Object.keys(LEPAS).forEach(k => delete LEPAS[k]); /* another change: always read fresh */
    const d = await callAsal(a, p);
    if (a === 'uploadResit') SIAP = d && Array.isArray(d.resit) && d.trail && d.jaga !== undefined ? d : null; /* full event sent back with the upload */
    return d;
  };
  async function segarEvent(id) {
    const x = LEPAS[id], k = kunciCache('getBudget', { id });
    try { const d = urus(await hantar('getBudget', { id })); if (LEPAS[id] !== x) return; simpanCache(k, d); BARU[k] = Date.now(); x.tunggu = false; x.had = Date.now() + 5000; const n = $('#lj-nota'); if (n) n.remove(); jadualRender(); }
    catch (e) { if (LEPAS[id] === x) delete LEPAS[id]; const n = $('#lj-nota'); if (n) n.textContent = 'Receipt saved. The list could not update. Open this event again to see it.'; }
  }
  const muatAsal = submitResit;
  window.submitResit = async form => {
    const id = S.params.id, goAsal = window.go;
    window.go = (v, p) => {
      window.go = goAsal;
      const d = SIAP; SIAP = null;
      if (v === 'resitDetail' && p && p.id === id && d && d.id === id) { const k = kunciCache('getBudget', { id }); simpanCache(k, d); BARU[k] = Date.now(); LEPAS[id] = { had: Date.now() + 20000, tunggu: false }; }
      else if (v === 'resitDetail' && p && p.id === id) { LEPAS[id] = { had: Date.now() + 30000, tunggu: bacaCache(kunciCache('getBudget', { id })) !== undefined }; if (LEPAS[id].tunggu) segarEvent(id); else delete LEPAS[id]; }
      return goAsal(v, p);
    };
    try { return await muatAsal(form); } finally { window.go = goAsal; }
  };

  /* ---------- "New version ready" bar: the member chooses when, so a half-filled form is never lost ---------- */
  if ('serviceWorker' in navigator) {
    const SW = navigator.serviceWorker, adaDulu = !!SW.controller; let semak = 0;
    const bar = () => {
      if (document.getElementById('lj-baru')) return;
      const d = document.createElement('div'); d.id = 'lj-baru'; d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 10px);z-index:85;max-width:460px;margin:0 auto;background:#004E50;color:#fff;border-radius:16px;padding:10px 10px 10px 16px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.25);font-size:15px';
      d.innerHTML = '<b style="flex:1">New version ready</b><button type="button" data-l style="min-height:44px;padding:0 12px;border:0;background:none;color:#fff;font:600 15px/1 inherit">Later</button><button type="button" data-u style="min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#F58276;color:#0B2B2C;font:700 15px/1 inherit">Update</button>';
      d.querySelector('[data-l]').onclick = () => d.remove();
      d.querySelector('[data-u]').onclick = e => { if (document.getElementById('busy')) return toast('Please wait until saving is finished.', true); e.target.textContent = 'Updating…'; location.reload(); };
      document.body.appendChild(d);
    };
    if (adaDulu) SW.addEventListener('controllerchange', bar);
    const cari = () => { if (document.hidden || Date.now() - semak < 60000) return; semak = Date.now(); SW.getRegistration().then(r => r && r.update()).catch(() => { }); };
    cari(); document.addEventListener('visibilitychange', cari); setInterval(cari, 30 * 60000);
  }

  /* ---------- test app: Speed button ---------- */
  if (UJIAN) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Speed';
    b.style.cssText = 'position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 2px);z-index:71;border:0;border-radius:999px;background:#004E50;color:#fff;font:700 11px/1 Inter,sans-serif;padding:8px 10px';
    b.onclick = () => modal('Speed (seconds)', '<table style="width:100%;border-spacing:0 10px;font-size:14px;text-align:left"><thead><tr><th>Action</th><th class="r">Average</th><th class="r">Slowest</th></tr></thead><tbody>' + (Object.keys(MASA).map(a => [a, MASA[a]]).sort((x, y) => Math.max(...y[1]) - Math.max(...x[1])).map(([a, m]) => '<tr><td>' + esc(a) + ' ×' + m.length + '</td><td class="r">' + (m.reduce((x, y) => x + y, 0) / m.length).toFixed(1) + '</td><td class="r">' + Math.max(...m).toFixed(1) + '</td></tr>').join('') || '<tr><td colspan="3">Nothing measured yet.</td></tr>') + '</tbody></table>');
    document.body.appendChild(b);
  }
})();
