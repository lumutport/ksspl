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
  const ocrAsal = bacaResit;
  window.bacaResit = async file => {
    if (!/^image\//.test(file.type)) return;
    let k = file; try { const f = await prepFile(file); k = new File([keBlob(f)], f.name, { type: f.mime }); } catch (e) { }
    const i = $('#r-file') || $('[data-form="resit"] input[type=file]');
    if (i && i.files[0] && i.files[0] !== file) return;
    return ocrAsal(k);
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
