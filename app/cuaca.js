/* KSSPL Event Calendar: public holidays (2027: Lumut Port gazetted list) + MET Malaysia daily forecast and warnings (Manjung).
   Loaded after app.js. Public data only: nothing about the member or their location is sent. */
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
      ev.map(x => '<button type="button" class="upc" data-act="' + (x.e.kelab ? 'ev-view' : 'kal-ev') + '" data-id="' + esc(x.e.id) + '" data-m="' + (x.e.milik ? 1 : 0) + '"><span class="ic" style="background:' + (x.due ? '#B3432F' : warnaUnit(x.e.unit)) + '">' + esc((x.e.unit || '?').slice(0, 2).toUpperCase()) + '</span><span style="flex:1;display:flex;flex-direction:column;min-width:0"><b style="font-size:14px">' + esc((x.due ? 'Receipts due: ' : '') + x.e.aktiviti) + '</b><span class="xs muted">' + esc([x.due ? '' : x.e.masa, x.due ? '' : x.e.tempat].filter(Boolean).join(' · ')) + '</span></span></button>').join('') +
      (!ev.length ? '<span class="small muted">No events.</span>' : '') +
      (!audit() ? '<button type="button" class="btn out sm" style="align-self:flex-start" data-act="ev-add" data-t="' + k + '">+ Add event on this day</button>' : '');
  }
  function hias(v) {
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
      const e = kalEvent(b.dataset.id); if (!e || /badminton|bowling/i.test(e.unit || '')) return;
      const n = notaRibut(e.tarikh < today ? today : e.tarikh, e.masa); if (n) b.insertAdjacentHTML('afterend', '<div class="cw-note">If outdoors: ' + esc(n) + '</div>');
    });
    const lg = $$('.calside .lg', v).pop();
    if (lg && !$('.cw-lg', v)) lg.insertAdjacentHTML('afterend', '<span class="lg cw-lg"><i style="background:#FDE7E3;border:1px solid #F0B5AC"></i>PH: public holiday</span><span class="lg">' + ikon(true) + 'Storms forecast</span><span class="lg">' + ikon(false) + 'Rain forecast</span>');
    $$('.cw-warn', v).forEach(x => x.remove());
    const jam = t => new Date(ms(t)).toLocaleString('en-GB', { timeZone: 'Asia/Kuala_Lumpur', weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
    $('.calwrap', v).insertAdjacentHTML('beforebegin', amaranKini().map(x => '<details class="cw-warn" role="status"><summary><b>' + esc(x.t) + '</b><span>Until ' + esc(jam(x.b)) + '. MET Malaysia.' + (/thunder/i.test(x.t) ? ' Outdoor event? Move everyone into a building or a car.' : '') + '</span></summary><p>' + esc(x.x) + '</p></details>').join(''));
  }
  const asal = VIEWS.kalendar;
  VIEWS.kalendar = async (v, p) => {
    await asal(v, p);
    const today = ymd(), ym = p.ym || today.slice(0, 7);
    if (ym !== BULAN || !PILIH) { BULAN = ym; PILIH = ym === today.slice(0, 7) ? today : ym + '-01'; }
    hias(v); segarCuaca();
  };
  ACT['cw-pick'] = el => {
    PILIH = el.dataset.t; const v = $('#view');
    $$('.cw-pick', v).forEach(b => { const on = b.dataset.t === PILIH; b.setAttribute('aria-pressed', on); b.closest('.cday').classList.toggle('sel', on); });
    $('#cw-day', v).innerHTML = panel(PILIH);
  };

  /* ---------- Add event: notes about the chosen date ---------- */
  function nota(k, masa) {
    const o = [], r = notaRibut(k, masa);
    if (HOL[k]) o.push('<div class="cw-hol"><b>' + esc(fmtDate(k)) + ' is a public holiday: ' + esc(HOL[k]) + '</b><br>Members may be away.</div>');
    if (r) o.push('<div class="cw-note"><b>If outdoors:</b> ' + esc(r) + '</div>');
    return o.join('');
  }
  function notaBorang() { const n = $('#cw-n'); if (!n) return; const t = $('#ev-t'), m = $('#ev-m'); n.innerHTML = nota(t ? t.value : n.dataset.t, m ? m.value : ''); }
  const borang = eventForm;
  window.eventForm = (t, e) => {
    const k = (e && e.tarikh) || t, h = borang(t, e), kotak = '<div id="cw-n" class="cw-n" aria-live="polite" data-t="' + esc(k) + '">' + nota(k, e && e.masa) + '</div>';
    const di = h.includes('<div class="f"><label for="ev-v">') ? '<div class="f"><label for="ev-v">' : '<button type="button" class="btn block" data-act="ev-budget"';
    segarCuaca();
    return h.replace(di, () => kotak + di);
  };
  document.addEventListener('input', e => { if (e.target && (e.target.id === 'ev-t' || e.target.id === 'ev-m')) notaBorang(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.view === 'kalendar') segarCuaca(); });
})();
