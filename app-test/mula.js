/* KSSPL TEST: sends the app's requests to the new server on Cloud Run (test data only). Loaded before app.js. */
(() => {
  const LAMA = 'https://script.google.com/macros/s/AKfycbyPS0cBS1RUELysi6K1lyN2YHlJuyRUm-kLrTeSs97eacCrJ6Z0CZjc7xUr7tL1fQoB/exec', BARU = 'https://ksspl-ujian-yneognjdiq-as.a.run.app/';
  const asal = window.fetch.bind(window);
  window.fetch = (u, o) => asal(u === LAMA ? BARU : u, o);
  const l = document.createElement('link'); l.rel = 'preconnect'; l.href = BARU; l.crossOrigin = ''; document.head.appendChild(l);
  asal(BARU, { credentials: 'omit' }).catch(() => { }); /* wakes the server while the screen is loading */
})();
