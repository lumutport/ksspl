/* KSSPL Event Calendar: public holidays (2027: Lumut Port gazetted list) + MET Malaysia daily forecast and warnings (Manjung).
   Loaded after app.js. Rain card and venue settings use Open-Meteo.
   A member's location is rounded to about 1 km before it is sent to Open-Meteo, and is never stored or sent to the club server. */
(() => {
  const LOC = 'Ds029', BASE = 'https://api.data.gov.my/weather/';
  const HOL = {
    '2026-12-25': 'Christmas Day',
    '2027-01-01': 'New Year', '2027-01-22': 'Thaipusam', '2027-02-06': 'Chinese New Year', '2027-02-07': 'Chinese New Year (second day)',
    '2027-02-08': 'Chinese New Year (replacement)', '2027-02-24': 'Nuzul Al-Quran', '2027-03-10': 'Hari Raya Aidilfitri', '2027-03-11': 'Hari Raya Aidilfitri (second day)',
    '2027-05-01': 'Labour Day', '2027-05-17': 'Hari Raya Qurban', '2027-05-20': 'Wesak Day', '2027-06-06': 'Awal Muharam',
    '2027-06-07': 'Birthday of the Yang di-Pertuan Agong', '2027-06-08': 'Awal Muharam (replacement)', '2027-08-15': 'Prophet Muhammad\'s Birthday',
    '2027-08-16': 'Prophet Muhammad\'s Birthday (replacement)', '2027-08-31': 'National Day', '2027-09-16': 'Malaysia Day', '2027-10-28': 'Deepavali',
    '2027-11-05': 'Birthday of the Sultan of Perak', '2027-12-25': 'Christmas Day'
  };
  const MOVE = ['2027-03-10', '2027-03-11', '2027-05-17', '2027-10-28'];
  const holNote = k => /replacement/.test(HOL[k]) ? 'Replacement holiday, because it fell on a Sunday.' : MOVE.includes(k) ? 'Lumut Port public holiday. The date may still change.' : k < '2027' ? 'Public holiday.' : 'Lumut Port public holiday.';

  /* ---------- data ---------- */
  const W = { f: null, w: null, sibuk: false, gagal: false };
  const baca = k => { try { return JSON.parse(store('cw:' + k) || 'null'); } catch (e) { return null; } };
  W.f = baca('f'); W.w = baca('w');
  async function ambil(url) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
    try { const r = await fetch(url, { signal: c.signal, credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status); const d = await r.json(); if (!Array.isArray(d)) throw new Error('Unexpected data'); return d; }
    finally { clearTimeout(t); }
  }
  async function segarCuaca() {
    if (W.sibuk) return;
    const now = Date.now(), perluF = !W.f || now - W.f.at > 3 * 36e5, perluW = !W.w || now - W.w.at > 10 * 6e4;
    if (!perluF && !perluW) return;
    W.sibuk = true;
    const [f, w] = await Promise.allSettled([
      perluF ? ambil(BASE + 'forecast?contains=' + LOC + '@location__location_id&limit=20') : null,
      perluW ? ambil(BASE + 'warning?limit=30') : null]);
    if (perluF) {
      const rows = f.status === 'fulfilled' ? f.value.filter(x => x && x.location && x.location.location_id === LOC && x.date) : [];
      if (rows.length) {
        const d = {}; rows.forEach(x => { d[String(x.date).slice(0, 10)] = { m: x.morning_forecast, a: x.afternoon_forecast, n: x.night_forecast, lo: x.min_temp, hi: x.max_temp }; });
        W.f = { at: Date.now(), d }; store('cw:f', JSON.stringify(W.f)); W.gagal = false;
      } else W.gagal = true;
    }
    if (perluW && w.status === 'fulfilled') {
      W.w = { at: Date.now(), l: w.value.filter(kena).map(x => ({ t: (x.warning_issue && x.warning_issue.title_en) || x.heading_en || 'Weather warning', x: x.text_en || '', a: x.valid_from, b: x.valid_to })) };
      store('cw:w', JSON.stringify(W.w));
    }
    W.sibuk = false;
    const v = $('#view'); if (S.view === 'kalendar' && v && $('.calgrid', v)) hias(v);
    notaBorang();
  }
  /* A warning counts when it names Manjung, or Perak without listing other Perak districts. */
  const DAERAH = /kerian|larut|matang|selama|hulu perak|kuala kangsar|kinta|perak tengah|batang padang|muallim|kampar|hilir perak|bagan datuk/i;
  function kena(x) {
    if (!x || !x.valid_to || /no advisory/i.test((x.warning_issue || {}).title_en || '')) return false;
    const t = [x.heading_en, x.text_en].join(' ');
    return /manjung/i.test(t) || (/\bperak\b/i.test(t) && !DAERAH.test(t));
  }
  const ms = t => new Date(String(t).slice(0, 19) + '+08:00').getTime();
  const amaranKini = () => { const n = Date.now(), ada = {}; return ((W.w && W.w.l) || []).filter(x => ms(x.b) > n && (!x.a || ms(x.a) <= n + 36e5) && !ada[x.t] && (ada[x.t] = 1)); };
  const ramalan = k => k >= ymd() && W.f && W.f.d[k] || null;
  const ribut = s => /ribut petir/i.test(s || ''), hujan = s => ribut(s) || (/hujan/i.test(s || '') && !/tiada hujan/i.test(s));
  function en(s) {
    s = String(s || ''); if (!s) return '-';
    if (/tiada hujan/i.test(s)) return 'No rain';
    if (/berjerebu/i.test(s)) return 'Hazy';
    const jenis = ribut(s) ? 'Storms' : hujan(s) ? 'Rain' : ''; if (!jenis) return s;
    const kw = /pantai/i.test(s) ? ' (coast)' : /pedalaman/i.test(s) ? ' (inland)' : '';
    return (jenis + (/menyeluruh/i.test(s) ? ' in all areas' : /beberapa tempat/i.test(s) ? ' in places' : /satu dua tempat/i.test(s) ? ' in a few spots' : '')) + kw;
  }
  const BHG = [['m', 'Morning'], ['a', 'Afternoon'], ['n', 'Night']];
  function slot(masa) {
    const m = String(masa || '').match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|pagi|petang|malam)?/i); if (!m) return '';
    let h = Number(m[1]); const x = (m[3] || '').toLowerCase();
    if (h > 23) return '';
    if ((x === 'pm' || x === 'petang' || x === 'malam') && h < 12) h += 12; if (x === 'am' && h === 12) h = 0;
    if (!x && h < 8 && h > 0) return '';
    return h < 12 ? 'm' : h < 19 ? 'a' : 'n';
  }
  function notaRibut(k, masa) {
    const f = ramalan(k); if (!f) return '';
    const s = slot(masa), kn = BHG.filter(b => (!s || b[0] === s) && ribut(f[b[0]])); if (!kn.length) return '';
    const kering = BHG.filter(b => /tiada hujan/i.test(f[b[0]] || '')).map(b => b[1].toLowerCase());
    return 'Storms forecast in the ' + kn.map(b => b[1].toLowerCase()).join(' and ') + '.' + (kering.length ? ' The ' + kering.join(' and ') + (kering.length > 1 ? ' look' : ' looks') + ' dry.' : '');
  }
  const AWAN = '<path d="M7 14a4.5 4.5 0 0 1 .4-9A6 6 0 0 1 19 6.5 3.8 3.800 0 0 1 18.500 14z" fill="#8FA9B8"/>';
  const ikon = r => '<svg class="cw-i" viewBox="0 0 24 22" aria-hidden="true">' + AWAN + (r ? '<path d="M13 10l-4 6h3l-1.500 5 5-7h-3l1.500-4z" fill="#F2A71B"/>' : '<path d="M8 16l-1 3M12.500 16l-1 3M17 16l-1 3" stroke="#3E8FC4" stroke-width="2" stroke-linecap="round"/>') + '</svg>';

  /* ---------- calendar ---------- */
  let PILIH = '', BULAN = '';
  function eventHari(k) {
    const o = [];
    (S.kal || []).forEach(e => {
      if (e.kelab ? k >= e.tarikh && k <= (e.tarikhAkhir || e.tarikh) : e.tarikh === k) o.push({ e, due: false });
      if (!e.kelab && e.status !== 'Selesai' && addDays(e.tarikh, 14) === k) o.push({ e, due: true });
    });
    return o;
  }
  const hariPenuh = k => new Date(k + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  function panel(k) {
    const f = ramalan(k), ev = eventHari(k), today = ymd();
    return '<h2>' + (k === today ? 'Today, ' : '') + esc(hariPenuh(k)) + '</h2>' +
      (HOL[k] ? '<div class="cw-hol"><b>' + esc(HOL[k]) + '</b><br>' + holNote(k) + '</div>' : '') +
      (f ? '<div class="cw-parts">' + BHG.map(b => '<div class="' + (hujan(f[b[0]]) ? 'wet' : 'dry') + '"><span>' + b[1] + '</span><b>' + esc(en(f[b[0]])) + '</b></div>').join('') + '</div>' +
        '<span class="xs muted">' + esc(f.lo) + '–' + esc(f.hi) + '°C, Manjung. Source: MET Malaysia, ' + esc(new Date(W.f.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })) + '.</span>'
        : k < today ? '' : '<span class="small muted">' + (k > addDays(today, 6) ? 'The forecast appears 7 days before.' : W.gagal ? 'The forecast is not available right now.' : W.f ? 'No forecast for this day yet.' : 'Getting the forecast…') + '</span>') +
      ev.map(x => '<button type="button" class="upc" data-act="' + (x.e.kelab ? 'ev-view' : 'kal-ev') + '" data-id="' + esc(x.e.id) + '" data-m="' + (x.e.milik ? 1 : 0) + '"><span class="ic" style="background:' + (x.due ? '#B3432F' : warnaUnit(x.e.unit)) + '">' + esc((x.e.unit || '?').slice(0, 2).toUpperCase()) + '</span><span style="flex:1;display:flex;flex-direction:column;min-width:0"><b style="font-size:14px">' + esc((x.due ? 'Receipts due: ' : '') + x.e.aktiviti) + '</b><span class="xs muted">' + esc([x.due ? '' : x.e.masa, x.due ? '' : x.e.tempat].filter(Boolean).join(' · ')) + '</span></span></button>' + (x.due ? '' : barisAmaran(x.e))).join('') +
      (!ev.length ? '<span class="small muted">No events.</span>' : '') +
      (!audit() ? '<button type="button" class="btn out sm" style="align-self:flex-start" data-act="ev-add" data-t="' + k + '">+ Add event on this day</button>' : '');
  }
  function susun(v) {
    if (v.classList) v.classList.add('cw-v');
    const h = $('h1', v), atas = h && h.closest('.row'), nav = $('.calnav', v), wrap = $('.calwrap', v), box = $('.calbox', v);
    if (!atas || !nav || !wrap || $('.cw-lgd', v)) return;
    atas.classList.add('cw-top'); const p = $('p', atas); if (p) p.remove();
    wrap.before(nav);
    const lg = $$('.calside .card', v).find(x => $('.lg', x)); if (lg) lg.remove();
    box.insertAdjacentHTML('beforeend', '<div class="cw-lgd"><span><i style="width:14px;height:14px;border-radius:4px;background:#FDE7E3;border:1px solid #F0B5AC"></i>PH: public holiday</span><span><i style="background:#C26A2E"></i>Event</span><span><i style="background:#B3432F"></i>Receipts due</span><span>' + ikon(true) + 'Thunderstorms</span><span>' + ikon(false) + 'Rain</span></div>');
  }
  function hias(v) {
    susun(v);
    const [Y, M] = BULAN.split('-').map(Number), lead = (new Date(Y, M - 1, 1).getDay() + 6) % 7, today = ymd();
    $$('.calgrid .cday', v).forEach((c, i) => {
      const k = ymd(new Date(Y, M - 1, 1 - lead + i)), f = ramalan(k), r = f && BHG.some(b => ribut(f[b[0]])), h = f && BHG.some(b => hujan(f[b[0]]));
      $$('.cw-pick,.cw-x', c).forEach(x => x.remove());
      c.classList.toggle('hol', !!HOL[k]); c.classList.toggle('sel', k === PILIH);
      const ev = eventHari(k).map(x => (x.due ? 'Receipts due: ' : '') + x.e.aktiviti);
      const lbl = [hariPenuh(k), HOL[k], r ? 'storms forecast' : h ? 'rain forecast' : '', ...ev].filter(Boolean).join(', ');
      c.insertAdjacentHTML('afterbegin', '<button type="button" class="cw-pick" data-act="cw-pick" data-t="' + k + '" aria-pressed="' + (k === PILIH) + '" aria-label="' + esc(lbl) + '"></button>');
      $('.n', c).insertAdjacentHTML('afterend', (h ? '<span class="cw-x">' + ikon(r) + '</span>' : '') + (HOL[k] ? '<span class="cw-x cw-ph" title="' + esc(HOL[k]) + '"><i>PH</i><em>' + esc(HOL[k]) + '</em></span>' : ''));
    });
    const side = $('.calside', v);
    let p = $('#cw-day', v); if (!p) { side.insertAdjacentHTML('afterbegin', '<section class="card" id="cw-day" aria-live="polite"></section>'); p = $('#cw-day', v); }
    p.innerHTML = panel(PILIH);
    $$('.cw-note', v).forEach(x => x.remove());
    $$('.calside .upc', v).forEach(b => {
      if (b.closest('#cw-day')) return;
      const e = kalEvent(b.dataset.id); if (!e) return;
      const inf = H.cw && H.cw[e.id], tahu = inf && inf.lat !== undefined, m = $('.xs', b);
      if (m) m.textContent = [new Date(e.tarikh + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), e.masa || (tahu ? jam12(inf.mula) : '')].filter(Boolean).join(', ') + (tahu ? '. ' + (inf.out ? 'Outdoor' : 'Indoor') : e.tempat ? '. ' + e.tempat : '');
      if (tahu ? !inf.out : /badminton|bowling/i.test(e.unit || '')) return;
      const n = notaRibut(e.tarikh < today ? today : e.tarikh, e.masa); if (n) b.insertAdjacentHTML('afterend', '<div class="cw-note">' + (tahu ? '' : 'If outdoors: ') + esc(n) + '</div>');
    });
    $$('.cw-warn,.cw-tj', v).forEach(x => x.remove());
    if (TINJAUAN[BULAN]) $('.calwrap', v).insertAdjacentHTML('beforebegin', '<div class="cw-tj small"><b>' + namaBulan(BULAN) + ':</b> ' + esc(TINJAUAN[BULAN]) + ' (MET Malaysia outlook)</div>');
    const jam = t => new Date(ms(t)).toLocaleString('en-GB', { timeZone: 'Asia/Kuala_Lumpur', weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
    ($('#hj', v) || $('.calnav', v)).insertAdjacentHTML('beforebegin', amaranKini().map(x => '<details class="cw-warn" role="status"><summary><b>' + esc(x.t) + '</b><span>Until ' + esc(jam(x.b)) + '. MET Malaysia.' + (/thunder/i.test(x.t) ? ' Outdoor event? Move everyone into a building or a car.' : '') + '</span></summary><p>' + esc(x.x) + '</p></details>').join(''));
  }
  const asal = VIEWS.kalendar;
  VIEWS.kalendar = async (v, p) => {
    await asal(v, p);
    const today = ymd(), ym = p.ym || today.slice(0, 7);
    if (ym !== BULAN || !PILIH) { BULAN = ym; PILIH = ym === today.slice(0, 7) ? today : ym + '-01'; }
    hias(v); segarCuaca(); lukisHujan(); muatHujan();
  };
  ACT['cw-pick'] = el => {
    PILIH = el.dataset.t; const v = $('#view');
    $$('.cw-pick', v).forEach(b => { const on = b.dataset.t === PILIH; b.setAttribute('aria-pressed', on); b.closest('.cday').classList.toggle('sel', on); });
    $('#cw-day', v).innerHTML = panel(PILIH);
  };

  /* ---------- rain card: now + 2 hours (Open-Meteo) ---------- */
  CACHE_OK.add('cuacaEvent'); BACA_SAHAJA.add('cuacaCari');
  /* Monthly outlook from MET Malaysia's 6-month table: { '2027-02': 'drier than usual' }. Fill from the official PDF. */
  const TINJAUAN = {};
  const H = { cw: null, mod: '', pos: null, gps: store('cw:gps') === '1', d: {}, minta: {}, ralat: '' };
  const jam12 = t => { let [h, m] = t.split(':').map(Number); return (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); };
  const waktu = (k, j) => new Date(k + 'T' + j + ':00+08:00').getTime();
  /* The outdoor event that is on now or comes next, with its venue pin. */
  function eventHujan() {
    const t = ymd(), n = Date.now();
    return (S.kal || []).map(e => ({ e, i: H.cw && H.cw[e.id] })).filter(x => x.i && x.i.out && (x.e.tarikhAkhir || x.e.tarikh) >= t)
      .map(x => { let k = x.e.tarikh > t ? x.e.tarikh : t; if (k === t && n > waktu(t, x.i.tamat)) k = (x.e.tarikhAkhir || x.e.tarikh) > t ? addDays(t, 1) : ''; return { ...x, k }; })
      .filter(x => x.k).map(x => ({ ...x, mula: waktu(x.k, x.i.mula), tamat: waktu(x.k, x.i.tamat) })).sort((a, b) => a.mula - b.mula)[0] || null;
  }
  function jarak(a, b) {
    const R = 6371000, q = Math.PI / 180, x = Math.sin((b.lat - a.lat) * q / 2) ** 2 + Math.cos(a.lat * q) * Math.cos(b.lat * q) * Math.sin((b.lng - a.lng) * q / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const sampai = x => !!(x && H.pos && Date.now() >= x.mula - 72e5 && Date.now() <= x.tamat && jarak(H.pos, x.i) <= x.i.r);
  function modHujan(x) { return H.mod || (sampai(x) || (x && !H.pos) || (x && x.k === ymd() && !H.gps) ? 'event' : 'me'); }
  function cariPos(tanya) {
    if (!navigator.geolocation || (!H.gps && !tanya)) return Promise.resolve(false);
    return new Promise(res => navigator.geolocation.getCurrentPosition(g => { H.pos = { lat: g.coords.latitude, lng: g.coords.longitude }; H.gps = true; H.ralat = ''; store('cw:gps', '1'); res(true); },
      e => { H.pos = null; H.ralat = e.code === 1 ? 'Location is off for this app. Turn it on in your phone settings.' : 'Could not find your location. Try again outdoors.'; if (e.code === 1) { H.gps = false; store('cw:gps', null); } res(false); }, { timeout: 12000, maximumAge: 12e4 }));
  }
  /* Two decimals is about 1 km: enough for rain, and the exact spot never leaves the phone. */
  async function hujanDi(lat, lng) {
    const k = lat.toFixed(2) + ',' + lng.toFixed(2);
    if (H.minta[k] || (H.d[k] && Date.now() - H.d[k].at < 3e5)) return;
    H.minta[k] = 1;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + lat.toFixed(2) + '&longitude=' + lng.toFixed(2) + '&minutely_15=precipitation,weather_code&hourly=precipitation_probability&forecast_minutely_15=9&forecast_hours=4&timezone=Asia%2FKuala_Lumpur', { signal: c.signal, credentials: 'omit' });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json(), pr = {}; j.hourly.time.forEach((x, n) => { pr[x.slice(0, 13)] = j.hourly.precipitation_probability[n]; });
      H.d[k] = { at: Date.now(), s: j.minutely_15.time.map((x, n) => ({ t: x.slice(11, 16), w: waktu(x.slice(0, 10), x.slice(11, 16)), mm: j.minutely_15.precipitation[n] || 0, p: pr[x.slice(0, 13)], z: j.minutely_15.weather_code[n] >= 95 })) };
    } catch (e) { H.d[k] = { at: Date.now() - 24e4, gagal: true }; }
    clearTimeout(t); delete H.minta[k]; lukisHujan();
  }
  const basah = s => s.mm >= 0.1 && (s.p === undefined || s.p === null || s.p >= 50);
  function kadHujan() {
    const x = eventHujan(), mod = modHujan(x), tiba = sampai(x), pin = mod === 'event' ? x && x.i : H.pos;
    let tajuk, sebab = '', bar = '', btn = '';
    const di = mod === 'event' ? (x ? 'Venue: ' + x.e.aktiviti : 'Event venue') : 'Near you';
    if (!pin) {
      if (mod === 'event') { tajuk = 'No outdoor event with a venue yet'; sebab = 'Tap an event date below, then "Set rain alerts".'; }
      else { tajuk = 'See rain near you'; sebab = H.ralat || 'Your exact location stays on this phone.'; btn = '<button type="button" class="hj-b" data-act="hj-gps">Use my location</button>'; }
    } else {
      const d = H.d[pin.lat.toFixed(2) + ',' + pin.lng.toFixed(2)]; hujanDi(pin.lat, pin.lng);
      const s = d && d.s ? d.s.filter(q => q.w + 9e5 > Date.now()).slice(0, 8) : [];
      if (!s.length) { tajuk = d && d.gagal ? 'Rain data is not available right now' : 'Checking for rain…'; }
      else {
        const k = s.findIndex(basah), kering = s.findIndex((q, n) => n > 0 && !basah(q)), z = s.some(q => q.z && basah(q)), nama = z ? 'Thunderstorm' : 'Rain';
        tajuk = k < 0 ? 'Dry for the next 2 hours' : k === 0 ? (kering > 0 ? nama + ' now, easing at about ' + jam12(s[kering].t) : nama + ' for the next 2 hours') : nama + ' likely at about ' + jam12(s[k].t);
        sebab = z ? 'Outdoor event? Move everyone into a building or a car.' : k >= 0 ? 'Bring an umbrella.' : '';
        bar = '<div class="hj-bars" role="img" aria-label="' + esc(tajuk) + '">' + s.map((q, n) => '<div><i class="' + (basah(q) ? 'w' : '') + '" style="height:' + Math.max(4, Math.min(42, Math.round(Math.sqrt(q.mm) * 22))) + 'px"></i><span>' + (n % 2 ? '' : jam12(q.t).replace(/ .m$/, '')) + '</span></div>').join('') + '</div>';
      }
      if (mod === 'event' && x) sebab += (sebab ? ' ' : '') + (tiba ? 'You are at the venue, so this follows the event.' : x.k === ymd() ? '' : 'The event is on ' + fmtDate(x.k) + '. This shows the venue now.');
      if (mod === 'me' && x && x.k === ymd()) sebab += (sebab ? ' ' : '') + 'This switches to the event when you arrive.';
    }
    const seg = (m, t) => '<button type="button" data-act="hj-mod" data-m="' + m + '" aria-pressed="' + (mod === m) + '">' + t + '</button>';
    return '<div class="hj-seg">' + seg('me', 'My location') + seg('event', 'Event venue') + '</div><span class="hj-s"><b>' + esc(di) + '</b></span><h2 aria-live="polite">' + esc(tajuk) + '</h2>' + bar +
      (sebab ? '<span class="hj-s">' + esc(sebab) + '</span>' : '') + btn + '<span class="hj-k">Computer forecast, not radar. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a></span>';
  }
  function lukisHujan() {
    const v = $('#view'); if (S.view !== 'kalendar' || !v || !$('.calwrap', v) || !H.cw) return;
    let k = $('#hj', v); if (!k) { $('.calnav', v).insertAdjacentHTML('beforebegin', '<section id="hj"></section>'); k = $('#hj', v); }
    k.innerHTML = kadHujan();
  }
  async function muatHujan() {
    try { H.cw = await call('cuacaEvent'); } catch (e) { return; }   // older server: no rain card
    const v = $('#view'); if (S.view === 'kalendar' && v && $('.calgrid', v)) hias(v);
    lukisHujan(); if (H.gps && await cariPos(false)) lukisHujan();
  }
  ACT['hj-mod'] = el => { H.mod = el.dataset.m; lukisHujan(); };
  ACT['hj-gps'] = async () => { H.mod = 'me'; await run('Finding your location…', () => cariPos(true)); H.mod = ''; if (!H.pos) H.mod = 'me'; lukisHujan(); };
  function barisAmaran(e) {
    const i = H.cw && H.cw[e.id]; if (!i || (e.tarikhAkhir || e.tarikh) < ymd()) return '';
    const on = i.out, ada = i.lat !== undefined;
    const st = on ? 'Rain alerts on, ' + jam12(i.mula) + ' to ' + jam12(i.tamat) : ada ? 'Indoor. No rain alerts.' : '';
    return '<div class="hj-ev">' + (st ? '<span class="small">' + esc(st) + '</span>' : '') + (i.boleh ? '<button type="button" class="btn out sm" data-act="hj-set" data-id="' + esc(e.id) + '">' + (ada ? 'Change' : 'Set rain alerts') + '</button>' : '') + '</div>';
  }

  /* ---------- venue and alert settings ---------- */
  let PIN = null;
  const pinHtml = () => PIN ? '<div class="hj-pin"><b>Venue pinned</b><br>' + esc(PIN.nama || PIN.lat.toFixed(4) + ', ' + PIN.lng.toFixed(4)) + '<br><a href="https://www.google.com/maps?q=' + PIN.lat + ',' + PIN.lng + '" target="_blank" rel="noopener">Check on the map</a></div>' : '<span class="small muted">No venue chosen yet.</span>';
  function mulaDari(m) {
    const x = String(m || '').match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|pagi|petang|malam)/i); if (!x) return '';
    let h = Number(x[1]) % 12; if (!/am|pagi/i.test(x[3])) h += 12; return String(h).padStart(2, '0') + ':' + (x[2] || '00');
  }
  ACT['hj-set'] = el => { const e = kalEvent(el.dataset.id); if (e) tetapHujan(e); };
  function tetapHujan(e, baru) {
    const i = (H.cw && H.cw[e.id]) || {};
    PIN = i.lat !== undefined ? { lat: i.lat, lng: i.lng, nama: i.nama } : null;
    const mula = i.mula || mulaDari(e.masa) || '08:00', tamat = i.tamat || String(Math.min(23, Number(mula.slice(0, 2)) + 3)).padStart(2, '0') + mula.slice(2);
    modal(baru ? 'Set rain alerts' : 'Rain alerts', '<form class="form" data-form="hujan"><input type="hidden" name="id" value="' + esc(e.id) + '"><b>' + esc(e.aktiviti) + '</b>' +
      '<div class="f"><label for="hj-o">Where is it held?</label><select id="hj-o" name="out"><option value="1"' + (i.out !== false ? ' selected' : '') + '>Outdoor: send rain alerts</option><option value="0"' + (i.out === false ? ' selected' : '') + '>Indoor: no alerts</option></select></div>' +
      '<div class="f"><label for="hj-q">Venue</label><div class="row" style="flex-wrap:nowrap"><input id="hj-q" maxlength="150" value="' + esc(e.tempat || '') + '" placeholder="e.g. Teluk Batik, Lumut" style="flex:1;min-width:0"><button type="button" class="btn out" data-act="hj-cari">Search</button></div></div>' +
      '<div id="hj-r"></div><div id="hj-p">' + pinHtml() + '</div><button type="button" class="btn ghost sm" style="align-self:flex-start" data-act="hj-sini">I am at the venue now: use this spot</button>' +
      '<div class="row" style="align-items:stretch"><div class="f"><label for="hj-m">Starts</label><input id="hj-m" name="mula" type="time" required value="' + mula + '"></div><div class="f"><label for="hj-t">Ends</label><input id="hj-t" name="tamat" type="time" required value="' + tamat + '"></div></div>' +
      '<div class="f"><label for="hj-j">Counts as arrived within</label><select id="hj-j" name="r">' + [100, 300, 500, 1000].map(n => '<option value="' + n + '"' + (n === (i.r || 300) ? ' selected' : '') + '>' + (n < 1000 ? n + ' m' : '1 km') + '</option>').join('') + '</select></div>' +
      '<p class="small muted" style="margin:0">Alerts go to the event owner and committee, from 2 hours before until it ends. At most 2 rain alerts a day. Thunderstorm warnings are always sent.</p>' +
      '<div class="row" style="justify-content:flex-end"><button type="button" class="btn out" data-act="modal-close">' + (baru ? 'Later' : 'Cancel') + '</button><button class="btn" type="submit">Save</button></div></form>');
  }
  let HASIL = [];
  ACT['hj-cari'] = async () => {
    HASIL = await run('Searching…', () => call('cuacaCari', { q: $('#hj-q').value }));
    $('#hj-r').innerHTML = HASIL.length ? HASIL.map((g, n) => '<button type="button" class="hj-g" data-act="hj-pilih" data-n="' + n + '">' + esc(g.nama) + '</button>').join('') : '<span class="small">Not found. Try the town name too, or use your spot at the venue.</span>';
  };
  ACT['hj-pilih'] = el => { const g = HASIL[Number(el.dataset.n)]; PIN = { lat: g.lat, lng: g.lng, nama: g.nama }; $('#hj-r').innerHTML = ''; $('#hj-p').innerHTML = pinHtml(); };
  ACT['hj-sini'] = async () => { await run('Finding your location…', () => cariPos(true)); if (!H.pos) return toast(H.ralat || 'Could not find your location.', true); PIN = { lat: H.pos.lat, lng: H.pos.lng, nama: '' }; $('#hj-p').innerHTML = pinHtml(); };
  FORMS.hujan = async f => {
    if (!PIN) return toast('Please search for the venue and choose it.', true);
    await run('Saving…', () => call('cuacaSimpan', { id: f.id.value, out: f.out.value === '1', mula: f.mula.value, tamat: f.tamat.value, r: Number(f.r.value), lat: PIN.lat, lng: PIN.lng, nama: PIN.nama }));
    closeModal(); toast('Rain alerts saved.'); H.mod = ''; await muatHujan();
  };

  /* ---------- Add event: notes about the chosen date ---------- */
  const luarDari = e => { const i = H.cw && e && H.cw[e.id]; return !(i && i.lat !== undefined && !i.out); };
  function nota(k, masa, luar) {
    const o = [], r = notaRibut(k, masa), beri = (kelas, t, d) => o.push('<div class="' + kelas + '"><b>' + esc(t) + '</b><br>' + esc(d) + '</div>');
    if (HOL[k]) beri('cw-hol', fmtDate(k) + ' is a public holiday: ' + HOL[k], 'Members may be away. Pick another day?');
    if (luar && r) beri('cw-note', r.split('. ')[0].replace(/\.$/, ''), (r.split('. ')[1] || 'Pick another time') + (/\.$/.test(r) && r.split('. ')[1] ? ' Start then, or book a covered place.' : ', or book a covered place.'));
    if (luar && !ramalan(k) && k >= ymd()) beri('cw-biasa', 'No forecast yet', 'It appears 7 days before the event.');
    if (!o.length && k >= ymd()) beri('cw-ok', 'This date looks fine', luar ? 'It is not a public holiday, and no storms are forecast then.' : 'It is not a public holiday, and the event is indoors.');
    return o.join('');
  }
  function notaBorang() {
    const n = $('#cw-n'); if (!n) return;
    const t = $('#ev-t'), m = $('#ev-m'), l = $('input[name=luar]:checked'), luar = !l || l.value === '1';
    n.innerHTML = nota(t ? t.value : n.dataset.t, m ? m.value : '', luar);
    const f = n.closest('form'), b = f && $('button[type=submit]', f); if (b && !f.id.value) b.textContent = $('.cw-hol,.cw-note', n) ? 'Add anyway' : 'Add to calendar';
  }
  const borang = eventForm;
  window.eventForm = (t, e) => {
    const k = (e && e.tarikh) || t, luar = luarDari(e); let h = borang(t, e);
    const kotak = '<div id="cw-n" class="cw-n" aria-live="polite" data-t="' + esc(k) + '">' + nota(k, e && e.masa, luar) + '</div>';
    segarCuaca(); setTimeout(notaBorang, 0);
    const masa = '<div class="row" style="align-items:stretch"><div class="f"><label for="ev-m">', kaki = '<div class="row" style="justify-content:flex-end">';
    if (!h.includes(masa)) return h.replace('<button type="button" class="btn block" data-act="ev-budget"', x => kotak + x);
    const pil = (v, t, on) => '<label><input type="radio" name="luar" value="' + v + '"' + (on ? ' checked' : '') + '><span>' + t + '</span></label>';
    return h.replace(masa, x => '<fieldset class="cw-seg"><legend>Where</legend><div>' + pil('1', 'Outdoor', luar) + pil('0', 'Indoor', !luar) + '</div></fieldset>' + x)
      .replace(kaki, () => kotak + '<div class="cw-kaki row">').replace(/<\/form>$/, () => '<span class="xs muted cw-nasihat">Warnings only advise. You can still add the event.</span></form>');
  };
  FORMS.event = async f => {
    try {
      const baru = !f.id.value, luar = f.luar.value === '1';
      const e = await run('Saving…', () => call('saveEvent', { id: f.id.value, nama: f.nama.value, tarikh: f.tarikh.value, tarikhAkhir: f.tarikhAkhir.value, masa: f.masa.value, unit: f.unit.value, tempat: f.tempat.value, catatan: f.catatan.value }));
      closeModal(); toast(baru ? 'Event added to the calendar.' : 'Event updated.'); PILIH = e.tarikh; BULAN = e.tarikh.slice(0, 7); await go('kalendar', { ym: BULAN });
      if (luar && H.cw && (baru || !(H.cw[e.id] && H.cw[e.id].lat !== undefined)) && (e.tarikhAkhir || e.tarikh) >= ymd()) tetapHujan(e, true);
    } catch (x) { }
  };
  document.addEventListener('input', e => { if (e.target && (e.target.id === 'ev-t' || e.target.id === 'ev-m' || e.target.name === 'luar')) notaBorang(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.view === 'kalendar') segarCuaca(); });
})();
