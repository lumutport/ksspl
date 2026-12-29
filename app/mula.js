/* KSSPL: the app talks straight to the club's server on Cloud Run. If that server is closed, it goes back to the earlier one. Loaded before app.js. */
(() => {
  const LAMA = 'https://script.google.com/macros/s/AKfycbxCP25NSyU1iheLGYrCTrSPytUlZ1_qkwlIs4VHOeMjYsN0hBEv3s4LH3fuhTtMSyVApA/exec', BARU = 'https://ksspl-yneognjdiq-as.a.run.app/';
  const asal = window.fetch.bind(window);
  window.fetch = async (u, o) => {
    if (u !== LAMA) return asal(u, o);
    const r = await asal(BARU, o); let t = false;
    try { const x = await r.clone().text(); t = x.length < 400 && JSON.parse(x).tutup === true; } catch (e) { }
    return t ? asal(LAMA, o) : r;
  };
  const l = document.createElement('link'); l.rel = 'preconnect'; l.href = BARU; l.crossOrigin = ''; document.head.appendChild(l);
  asal(BARU, { credentials: 'omit' }).catch(() => { }); /* wakes the server while the screen is loading */
})();
