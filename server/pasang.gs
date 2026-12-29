/**
 * KSSPL server on Cloud Run: set up, build and release. Uses api_() and FB_PROJECT from Code.gs.
 * Run srvUjian() or srvLive(): safe to run again at any time, it continues from where it stopped.
 * The portal code itself is kept in the Kod... (test) and Live... files of this project (never in GitHub).
 */
const SRV_SEMUA = {
  ujian: { ruang: 'ujian', nama: 'ksspl-ujian', baldi: 'ksspl-app-667fc-ujian', akaun: 'ksspl-ujian', url: 'https://ksspl.web.app/app-test/', kod: ['KodCode', 'KodSso', 'KodApp'], jambatan: 'https://script.google.com/macros/s/AKfycbyPS0cBS1RUELysi6K1lyN2YHlJuyRUm-kLrTeSs97eacCrJ6Z0CZjc7xUr7tL1fQoB/exec' },
  live: { ruang: 'live', nama: 'ksspl', baldi: 'ksspl-app-667fc-live', akaun: 'ksspl-live', url: 'https://ksspl.web.app/', kod: ['LiveCode', 'LiveSso', 'LiveApp'], jambatan: 'https://script.google.com/macros/s/AKfycbxCP25NSyU1iheLGYrCTrSPytUlZ1_qkwlIs4VHOeMjYsN0hBEv3s4LH3fuhTtMSyVApA/exec' }
};
let SRV = null;
function srvPilih_(k) { SRV = Object.assign({ rantau: 'asia-southeast1', binaan: 'ksspl-app-667fc-binaan', pembina: 'ksspl-pembina' }, SRV_SEMUA[k]); }

function srvAda_(fn) { try { return fn(); } catch (e) { if (/-> 409 /.test(e.message)) return null; throw e; } }
function srvTunggu_(url, saat) { for (let i = 0; i < saat / 4; i++) { const o = api_('get', url); if (o.done) { if (o.error) throw new Error(JSON.stringify(o.error).slice(0, 400)); return o; } Utilities.sleep(4000); } throw new Error('Masih berjalan: ' + url); }
function srvEmel_(n) { return n + '@' + FB_PROJECT + '.iam.gserviceaccount.com'; }

function srvSedia_() {
  const P = PropertiesService.getScriptProperties(); const tanda = 'SRV_SEDIA2_' + SRV.ruang; if (P.getProperty(tanda) === '1') return;
  const o = api_('post', 'https://serviceusage.googleapis.com/v1/projects/' + FB_PROJECT + '/services:batchEnable', { serviceIds: ['run.googleapis.com', 'cloudbuild.googleapis.com', 'artifactregistry.googleapis.com', 'storage.googleapis.com', 'firestore.googleapis.com', 'iam.googleapis.com', 'fcm.googleapis.com', 'cloudresourcemanager.googleapis.com'] });
  if (!o.done && o.name && !/DONE/.test(o.name)) srvTunggu_('https://serviceusage.googleapis.com/v1/' + o.name, 200);
  Logger.log('servis hidup');
  [[SRV.akaun, 'KSSPL server ' + SRV.ruang], [SRV.pembina, 'KSSPL pembina server']].forEach(a => srvAda_(() => api_('post', 'https://iam.googleapis.com/v1/projects/' + FB_PROJECT + '/serviceAccounts', { accountId: a[0], serviceAccount: { displayName: a[1] } })));
  [SRV.baldi, SRV.binaan].forEach(b => srvAda_(() => api_('post', 'https://storage.googleapis.com/storage/v1/b?project=' + FB_PROJECT, { name: b, location: SRV.rantau, iamConfiguration: { uniformBucketLevelAccess: { enabled: true }, publicAccessPrevention: 'enforced' } })));
  srvAda_(() => { const r = api_('post', 'https://artifactregistry.googleapis.com/v1/projects/' + FB_PROJECT + '/locations/' + SRV.rantau + '/repositories?repositoryId=server', { format: 'DOCKER' }); srvTunggu_('https://artifactregistry.googleapis.com/v1/' + r.name, 100); });
  Utilities.sleep(8000);
  const ikat = (pol, peranan, ahli) => { pol.bindings = pol.bindings || []; let b = pol.bindings.find(x => x.role === peranan && !x.condition); if (!b) pol.bindings.push(b = { role: peranan, members: [] }); if (b.members.indexOf(ahli) < 0) b.members.push(ahli); };
  const sa = 'serviceAccount:' + srvEmel_(SRV.akaun), sb = 'serviceAccount:' + srvEmel_(SRV.pembina), crm = 'https://cloudresourcemanager.googleapis.com/v1/projects/' + FB_PROJECT;
  const pol = api_('post', crm + ':getIamPolicy', { options: { requestedPolicyVersion: 3 } });
  ikat(pol, 'roles/datastore.user', sa); ikat(pol, 'roles/firebasecloudmessaging.admin', sa); ikat(pol, 'roles/serviceusage.serviceUsageConsumer', sa); ikat(pol, 'roles/logging.logWriter', sb); ikat(pol, 'roles/artifactregistry.writer', sb);
  api_('post', crm + ':setIamPolicy', { policy: pol });
  [[SRV.baldi, 'roles/storage.objectAdmin', sa], [SRV.binaan, 'roles/storage.objectViewer', sb]].forEach(x => { const u = 'https://storage.googleapis.com/storage/v1/b/' + x[0] + '/iam', p = api_('get', u); ikat(p, x[1], x[2]); api_('put', u, p); });
  P.setProperty(tanda, '1'); Logger.log('akaun, storan dan kebenaran siap');
}

function srvAdaFail_(b, n) { const r = UrlFetchApp.fetch('https://storage.googleapis.com/storage/v1/b/' + b + '/o/' + encodeURIComponent(n), { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true }); return r.getResponseCode() === 200; }

/** One-time upload address for the exported test data. It only allows writing this one file. */
function srvAlamatImpor_() {
  const r = UrlFetchApp.fetch('https://storage.googleapis.com/upload/storage/v1/b/' + SRV.baldi + '/o?uploadType=resumable&name=' + encodeURIComponent('impor/data.json'), { method: 'post', contentType: 'application/json', payload: '{}', headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': 'application/json' }, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('impor ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 200));
  return r.getHeaders().Location || r.getHeaders().location;
}

function srvBina_() {
  const ambil = f => UrlFetchApp.fetch(SUMBER + 'server/' + f + '?t=' + Date.now()).getContentText(), kod = f => HtmlService.createTemplateFromFile(f).getRawContent();
  const bl = (t, n) => Utilities.newBlob(t, 'text/plain', n), tag = 'v' + Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyyMMdd-HHmmss');
  const k = SRV.kod.map(kod); if (k[0].indexOf('function api(') < 0 || k[1].indexOf('function ssoPost_(') < 0 || k[2].indexOf("const APP_URL = '" + SRV.url + "'") < 0) throw new Error('Kod tidak lengkap');
  const z = Utilities.zip([bl(ambil('server.mjs'), 'server.mjs'), bl(ambil('Dockerfile'), 'Dockerfile'), bl(k[0], 'kod/1-code.js'), bl(k[1], 'kod/2-sso.js'), bl(k[2], 'kod/3-app.js')], tag + '.zip');
  const u = UrlFetchApp.fetch('https://storage.googleapis.com/upload/storage/v1/b/' + SRV.binaan + '/o?uploadType=media&name=' + tag + '.zip', { method: 'post', contentType: 'application/zip', payload: z.getBytes(), headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
  if (u.getResponseCode() !== 200) throw new Error('zip ' + u.getContentText().slice(0, 300));
  const img = SRV.rantau + '-docker.pkg.dev/' + FB_PROJECT + '/server/' + SRV.nama + ':' + tag;
  const op = api_('post', 'https://cloudbuild.googleapis.com/v1/projects/' + FB_PROJECT + '/locations/' + SRV.rantau + '/builds', { source: { storageSource: { bucket: SRV.binaan, object: tag + '.zip' } }, steps: [{ name: 'gcr.io/cloud-builders/docker', args: ['build', '-t', img, '.'] }], images: [img], timeout: '600s', serviceAccount: 'projects/' + FB_PROJECT + '/serviceAccounts/' + srvEmel_(SRV.pembina), options: { logging: 'CLOUD_LOGGING_ONLY' } });
  Logger.log('bina ' + tag); const bid = op.metadata.build.id;
  for (let i = 0; i < 65; i++) { const b = api_('get', 'https://cloudbuild.googleapis.com/v1/projects/' + FB_PROJECT + '/locations/' + SRV.rantau + '/builds/' + bid); if (b.status === 'SUCCESS') return img; if (!/^(PENDING|QUEUED|WORKING)$/.test(b.status)) throw new Error('Bina ' + b.status + ' ' + JSON.stringify(b.failureInfo || b.statusDetail || '').slice(0, 300)); Utilities.sleep(4000); }
  throw new Error('Binaan belum siap');
}

function srvPasang_(img) {
  const induk = 'https://run.googleapis.com/v2/projects/' + FB_PROJECT + '/locations/' + SRV.rantau + '/services', env = { PROJEK: FB_PROJECT, RUANG: SRV.ruang, BALDI: SRV.baldi, URL_PORTAL: SRV.url, JAMBATAN: SRV.jambatan };
  const isi = { ingress: 'INGRESS_TRAFFIC_ALL', template: { serviceAccount: srvEmel_(SRV.akaun), timeout: '60s', maxInstanceRequestConcurrency: 40, scaling: { minInstanceCount: 0, maxInstanceCount: 1 }, containers: [{ image: img, env: Object.keys(env).map(k => ({ name: k, value: env[k] })), resources: { limits: { cpu: '1', memory: '512Mi' }, cpuIdle: true, startupCpuBoost: true } }] } };
  let ada = true; try { api_('get', induk + '/' + SRV.nama); } catch (e) { if (!/-> 404 /.test(e.message)) throw e; ada = false; }
  const op = ada ? api_('patch', induk + '/' + SRV.nama, isi) : api_('post', induk + '?serviceId=' + SRV.nama, isi);
  srvTunggu_('https://run.googleapis.com/v2/' + op.name, 160);
  api_('post', induk + '/' + SRV.nama + ':setIamPolicy', { policy: { bindings: [{ role: 'roles/run.invoker', members: ['allUsers'] }] } });   // sign-in is checked by the portal code, as in the present web app
  return api_('get', induk + '/' + SRV.nama).uri;
}

/** Waits until the new data is loaded and returns the counts. */
function srvSihat_(uri) { for (let i = 0; i < 25; i++) { const r = JSON.parse(UrlFetchApp.fetch(uri, { muteHttpExceptions: true }).getContentText()); if (r.sedia) return JSON.stringify(r); Utilities.sleep(2000); } return 'BELUM SEDIA'; }
/** Reading receipt photos: Google Cloud Vision. */
function srvVision_() {
  const P = PropertiesService.getScriptProperties(); if (P.getProperty('SRV_VISION') === '1') return;
  const o = api_('post', 'https://serviceusage.googleapis.com/v1/projects/' + FB_PROJECT + '/services/vision.googleapis.com:enable', {});
  if (!o.done && o.name && !/DONE/.test(o.name)) srvTunggu_('https://serviceusage.googleapis.com/v1/' + o.name, 100);
  P.setProperty('SRV_VISION', '1'); Logger.log('vision hidup');
}
function srvTerus_(ruang) {
  srvPilih_(ruang); srvVision_(); const P = PropertiesService.getScriptProperties(), f = 'SRV_IMPOR2_' + ruang; srvSedia_();
  if (P.getProperty(f) !== '1') { if (!srvAdaFail_(SRV.baldi, 'impor/data.json')) { Logger.log('PERLU IMPOR ' + srvAlamatImpor_() + ' TAMAT'); return; } P.setProperty(f, '1'); }
  const uri = srvPasang_(srvBina_()); Logger.log('SERVER SIAP ' + uri + ' ' + srvSihat_(uri) + ' TAMAT');
}
/** Deletes all TEST data in Firestore so that a new copy can be imported. Never touches live. */
function srvKosongUjian_() {
  const D = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT + '/databases/(default)/documents'; let n = 0;
  ['meta', 'baris', 'prop', 'cache', 'fail', 'emel'].forEach(k => { for (;;) { const j = api_('get', D + '/ruang/ujian/' + k + '?pageSize=300&mask.fieldPaths=t'), d = j.documents || []; if (!d.length) break; d.forEach(x => { if (x.name.indexOf('/documents/ruang/ujian/') < 0) throw new Error('bukan ujian'); }); api_('post', D + ':commit', { writes: d.map(x => ({ delete: x.name })) }); n += d.length; } });
  PropertiesService.getScriptProperties().deleteProperty('SRV_IMPOR2_ujian'); Logger.log('UJIAN KOSONG ' + n);
}
function srvUjian() { srvTerus_('ujian'); }
function srvUjianSemula() { srvKosongUjian_(); srvTerus_('ujian'); }
function srvLive() { srvTerus_('live'); }
