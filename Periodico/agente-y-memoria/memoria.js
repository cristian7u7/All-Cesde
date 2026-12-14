/* Extracto de Cesde Intelligence 2.0 para lectura. Depende del resto de core.js y app.js. */

/* ---------- state ---------- */
const S = { db: null, user: null, uid: null, canWrite: null, canEdit: false, assets: null, mode: 'cargando',
  d: { news: [], competitors: [], sources: [], editions: [], runs: [], alerts: {}, notes: [], acciones: [], cfg: null }, got: {}, snap: null,
  prefs: { read: [], fav: [], readAlerts: [], later: [], savedEds: [], history: {}, interests: { area: '', temas: [], categorias: [], competidores: [], territorios: [] }, lastVisit: '', prevVisit: '', fs: 18 },
  f: {}, chat: [], busy: false, ask: {} };
const cfg = () => { const c = S.d.cfg || S.snap?.config || {}; return { ...DEF_CFG, ...c, weights: { ...DEF_W, ...(c.weights || {}) }, thresholds: { ...DEF_CFG.thresholds, ...(c.thresholds || {}) }, alertas: { ...DEF_CFG.alertas, ...(c.alertas || {}) }, brand: { ...DEF_CFG.brand, ...(c.brand || {}) } }; };
const useDb = () => S.mode === 'db';
const canWrite = () => useDb() && S.canWrite !== false;
const D = k => { if (useDb()) return S.d[k]; const s = S.snap || {}; return ({ news: arr(s.news), competitors: arr(s.competitors), sources: arr(s.sources), editions: arr(s.editions), runs: arr(s.runs), alerts: S.d.alerts || {}, notes: S.d.notes, acciones: S.d.acciones })[k] ?? []; };


/* ---------- personal state ---------- */
const isRead = n => S.prefs.read.includes(n.id), isFav = n => S.prefs.fav.includes(n.id), isLater = n => S.prefs.later.includes(n.id);
function isNew(n) { const since = S.prefs.prevVisit || fmtShift(today(), -2); return String(n.fechaDeteccion || '') > since; }
function fmtShift(d, k) { const x = pd(d); x.setDate(x.getDate() + k); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }


/* ---------- capabilities ---------- */
const use = n => window.claude?.use ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null);
async function loadSnapshot(mode) { try { const r = await fetch(SNAPSHOT); if (!r.ok) throw 0; S.snap = await r.json(); } catch { S.snap = { news: [], competitors: [], sources: [], editions: [], runs: [] }; } if (S.mode !== 'db') S.mode = mode; render(); }
function mergePrefs(p) {
  if (!p) return; const P = S.prefs, u = (a, b) => [...new Set([...arr(a), ...arr(b)])];
  P.read = u(p.read, P.read).slice(-3000); P.readAlerts = u(p.readAlerts, P.readAlerts); P.fav = Array.isArray(p.fav) ? p.fav : P.fav; P.later = Array.isArray(p.later) ? p.later : P.later; P.savedEds = Array.isArray(p.savedEds) ? p.savedEds : P.savedEds;
  P.history = { ...(p.history || {}), ...P.history }; if (p.interests) P.interests = { ...P.interests, ...p.interests };
  P.lastVisit = [P.lastVisit, p.lastVisit].sort().pop() || ''; P.prevVisit = P.prevVisit || p.prevVisit || ''; if (p.fs) P.fs = p.fs;
}
function loadLocalPrefs() { try { mergePrefs(JSON.parse(localStorage.getItem('ci-prefs') || 'null')); } catch { } }
let prefT = null, prefQ = Promise.resolve();
function savePrefs() {
  const h = Object.entries(S.prefs.history).sort((a, b) => String(b[1].at).localeCompare(String(a[1].at))).slice(0, 300); S.prefs.history = Object.fromEntries(h);
  try { localStorage.setItem('ci-prefs', JSON.stringify(S.prefs)); } catch { }
  if (S.db && S.uid) { clearTimeout(prefT); prefT = setTimeout(() => { prefQ = prefQ.then(() => S.db.doc(`data/users/${S.uid}/prefs`).set({ ...JSON.parse(JSON.stringify(S.prefs)), at: nowIso() })).catch(() => { }); }, 800); }
}
function markRead(id) { if (!S.prefs.read.includes(id)) { S.prefs.read = [...S.prefs.read, id]; const a = 'a-' + id; if (!S.prefs.readAlerts.includes(a)) S.prefs.readAlerts = [...S.prefs.readAlerts, a]; } S.prefs.history[id] = { ...(S.prefs.history[id] || {}), at: nowIso() }; savePrefs(); }
function visit() { const t = today(); if (S.prefs.lastVisit !== t) { S.prefs.prevVisit = S.prefs.lastVisit || ''; S.prefs.lastVisit = t; savePrefs(); } }

async function boot() {
  loadLocalPrefs(); visit(); TTS.init(); render();
  const [db, user, assets] = await Promise.all([use('db'), use('user'), use('assets')]);
  S.user = user; S.assets = assets;
  if (user) { try { S.canWrite = await user.can?.('data.write'); } catch { S.canWrite = null; } try { S.canEdit = !!(await user.canEdit?.()); } catch { } try { S.uid = await user.id?.(); } catch { } }
  if (!db) { await loadSnapshot('snapshot'); return; }
  S.db = db;
  const T = setTimeout(() => { if (S.mode === 'cargando') loadSnapshot('lento'); }, 10000);
  const col = (name, key, map) => db.collection(name).onSnapshot(s => { S.d[key] = map ? map(s) : s.docs.map(d => ({ ...d.data(), id: d.data().id || d.id, _v: d.id })); S.got[key] = S.got[key] || !s.metadata.fromCache || s.docs.length > 0; settle(T); }, e => { if (e.code !== 'revoked') console.warn(name, e.code); S.got[key] = true; settle(T, true); });
  col('news', 'news'); col('competitors', 'competitors'); col('sources', 'sources'); col('editions', 'editions'); col('runs', 'runs'); col('notes', 'notes'); col('acciones', 'acciones');
  col('alerts', 'alerts', s => Object.fromEntries(s.docs.map(d => [d.id, d.data()])));
  db.doc('config/main').onSnapshot(s => { S.d.cfg = s.exists ? s.data() : null; S.got.cfg = true; settle(T); }, () => { S.got.cfg = true; });
  if (S.uid) db.doc(`data/users/${S.uid}/prefs`).onSnapshot(s => { if (s.exists && !s.metadata.hasPendingWrites) { mergePrefs(s.data()); renderChrome(); } }, () => { });
}
let rT = null;
function settle(T, err) {
  if (S.got.news) { clearTimeout(T); if (S.d.news.length) S.mode = 'db'; else if (S.mode !== 'vacio') { S.mode = err ? 'error' : 'vacio'; loadSnapshot(S.mode); return; } }
  const ae = document.activeElement; if (ae && $('#main').contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) { renderChrome(); return; }
  clearTimeout(rT); rT = setTimeout(render, 80);
}

/* ---------- writes ---------- */
const q = {}; function w(path, fn) { q[path] = (q[path] || Promise.resolve()).then(fn); return q[path]; }
async function guard(p, ok) { try { await p; if (ok) toast(ok); return true; } catch (e) { toast(e?.code === 'quota_exceeded' ? 'La base de datos está llena: elimina registros antiguos.' : e?.code === 'invalid_argument' ? 'No tienes permiso para escribir aquí o el dato no es válido.' : 'No se pudo guardar. Intenta de nuevo.'); if (e?.code === 'invalid_argument') S.canWrite = false; return false; } }
const clean = o => JSON.parse(JSON.stringify(o));
const slugify = s => String(s).toLowerCase().normalize('NFD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
function dedupeKey(n) { const u = arr(n.fuentes)[0]?.url || ''; return u.replace(/[?#].*$/, '').replace(/\/$/, '').toLowerCase(); }
async function importData(obj, st) {
  if (!S.db) throw new Error('Sin base');
  const have = new Set(S.d.news.map(n => n.id)), keys = new Set(S.d.news.map(dedupeKey).filter(Boolean)); let nw = 0, dup = 0, bad = 0;
  for (const n of arr(obj.news)) {
    if (!n || !n.id || !n.titular || !/^[\w.~:@+-]+$/.test(n.id) || !arr(n.fuentes).some(s => url(s.url))) { bad++; continue; }
    const k = dedupeKey(n); if (have.has(n.id) || (k && keys.has(k))) { dup++; continue; }
    await S.db.doc('news/' + n.id).set(clean(n)); have.add(n.id); keys.add(k); nw++; if (st) st.textContent = `Importando… ${nw} nuevas`;
  }
  for (const c of ['editions', 'competitors', 'sources', 'runs']) for (const x of arr(obj[c])) if (x && x.id && /^[\w.~:@+-]+$/.test(x.id) && !D(c).some(y => y.id === x.id)) await S.db.doc(c + '/' + x.id).set(clean(x));
  if (obj.config && !S.d.cfg) await S.db.doc('config/main').set(clean(obj.config));
  return { nw, dup, bad };
}
async function saveFile(name, data, okMsg) {
  const dl = await use('downloads');
  if (dl) { try { await dl.save({ filename: name, data }); toast(okMsg || 'Archivo listo'); return true; } catch { } }
  try { await navigator.clipboard.writeText(typeof data === 'string' ? data : ''); toast('Descarga no disponible en este visor: contenido copiado al portapapeles'); } catch { toast('Este visor no permite descargar ni copiar el archivo'); }
  return false;
}
function exportRows(list) { return list.map(n => ({ id: n.id, titular: n.titular, titularCorto: n.titularCorto || '', categoria: CATS[n.categoria]?.n || n.categoria, naturaleza: NAT[n.naturaleza] || n.naturaleza, importancia: scoreInfo(n).v ?? '', calificacionCompleta: incomplete(n) ? 'no' : 'sí', nivel: lvName(level(score(n))), confianza: n.confianza, institucion: n.institucion, territorio: n.territorio, fechaEvento: n.fechaEvento, fechaPublicacion: n.fechaPublicacion, fechaDeteccion: n.fechaDeteccion, fuente: n.fuente, url: arr(n.fuentes)[0]?.url || '', resumen: n.resumen, impactoCesde: n.impactoCesde, acciones: arr(n.acciones).join(' | ') })); }
async function exportData(fmt, list) {
  let data, name = `cesde-intelligence-${today()}`;
  if (fmt === 'csv') { const rows = exportRows(list), h = Object.keys(rows[0] || { id: '' }); data = '﻿' + [h.join(';'), ...rows.map(r => h.map(k => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(';'))].join('\n'); name += '.csv'; }
  else { data = JSON.stringify(fmt === 'full' ? list : exportRows(list), null, 2); name += '.json'; }
  return saveFile(name, data);
}
async function inlineImages(svg) {
  const hrefs = [...new Set([...svg.matchAll(/href="([^"]+)"/g)].map(m => m[1]).filter(h => /^(img\/|\/_blob\/)/.test(h)))];
  for (const h of hrefs) { try { const b = await (await fetch(h)).blob(); const d = await new Promise((ok, ko) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = ko; fr.readAsDataURL(b); }); svg = svg.split(`href="${h}"`).join(`href="${d}"`); } catch { } }
  return svg;
}

