{
'use strict';
/* ============ utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const url = u => typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : null;
const clone = o => JSON.parse(JSON.stringify(o ?? null));
const num = v => typeof v === 'number' && isFinite(v) ? v : null;
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || ('ev-' + Date.now());
const hash = s => { let h = 5381; for (const ch of String(s)) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return (h % 2147483646) + 1; };
const TBD = '<span class="tbd">Por confirmar</span>';
const val = v => (v === null || v === undefined || v === '') ? TBD : esc(v);
const short = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; };

/* ============ fechas (siempre locales) ============ */
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DOW = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
const pd = s => { if (typeof s !== 'string') return null; const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const days = (a, b) => Math.round((b - a) / 864e5);
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const monday = d => addD(d, -((d.getDay() + 6) % 7));
const fd = s => { const d = pd(s); return d ? `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}` : null; };
const fds = s => { const d = pd(s); return d ? `${d.getDate()} ${MES[d.getMonth()]}` : null; };
const stamp = () => { const d = new Date(); return `${iso(d)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function range(e) {
  if (!e.start) return 'Fecha por confirmar';
  const a = pd(e.start), b = pd(e.end) || a;
  if (+a === +b) return fd(e.start);
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return `${a.getDate()}–${b.getDate()} ${MES[a.getMonth()]} ${a.getFullYear()}`;
  return `${fds(e.start)} – ${fd(e.end)}`;
}

/* ============ catálogos ============ */
const LINES = { tr: 'Técnico Regular', ge: 'Grupos Empresariales', pf: 'Padres de familia', co: 'Colegios', ci: 'Ciudad y posicionamiento' };
const LSHORT = { tr: 'Técnico', ge: 'Empresariales', pf: 'Padres', co: 'Colegios', ci: 'Ciudad' };
const LHEX = { tr: '#ff2d78', ge: '#19c9a6', pf: '#ffb21e', co: '#4da3ff', ci: '#c4e34a' };
const CATS = { 'feria-educativa': 'Feria educativa', 'feria-colegios': 'Colegios', 'empleo': 'Empleo', 'padres-familia': 'Padres y familia', 'ciudad-cultura': 'Ciudad y cultura', 'empresarial-sector': 'Sector empresarial', 'tecnologia-emprendimiento': 'Tecnología y emprendimiento', 'convocatoria': 'Convocatoria', 'admision': 'Admisiones U. públicas', 'juvenil': 'Festival juvenil y cultura pop', 'presencia-marca': 'Presencia de marca', 'interno': 'Hito interno Cesde' };
const STAGES = [['identificado', 'Identificado'], ['evaluacion', 'En evaluación'], ['aprobado', 'Aprobado'], ['contactado', 'Contactado'], ['gestion', 'En gestión'], ['confirmado', 'Participación confirmada'], ['ejecutado', 'Ejecutado'], ['descartado', 'Descartado']];
const STAGE = Object.fromEntries(STAGES);
const CRIT = [['afinidad', 'Afinidad con buyer persona'], ['captacion', 'Potencial de captación'], ['estrategica', 'Relevancia estratégica'], ['audiencia', 'Calidad y alcance de la audiencia'], ['viabilidad', 'Viabilidad de participación'], ['geografica', 'Pertinencia geográfica'], ['temporal', 'Oportunidad temporal']];
const CRITN = Object.fromEntries(CRIT);
const MANUAL = ['captacion', 'estrategica', 'audiencia', 'viabilidad'];
const DEFW = { afinidad: 35, captacion: 20, estrategica: 15, audiencia: 10, viabilidad: 10, geografica: 5, temporal: 5 };
const RECO = { stand: 'Participar con stand', activacion: 'Activación de marca', orientacion: 'Orientación vocacional', institucional: 'Acercamiento institucional', alianza: 'Generar alianza', comercial: 'Asistir con equipo comercial', padres: 'Asistir con enfoque en padres', empresarial: 'Asistir con enfoque empresarial', volanteo: 'Volanteo en el lugar', estrategica: 'Gestión estratégica', captacion: 'Captación directa', 'no-admitidos': 'Campaña para no admitidos', monitorear: 'Monitorear', 'no-priorizar': 'No priorizar' };
const VSTAT = { confirmado: 'Confirmado', 'por-confirmar': 'Por confirmar', potencial: 'Potencial sin anuncio' };
const OFFORG = ['feriacampusu.com', 'medellin.comicconcolombia.com', 'hayfestival.com', 'colombiatex.com', 'fiestadellibroylacultura.com', 'infolocal.comfenalcoantioquia.com', 'rutanmedellin.org'];
const srcDom = u => String(u || '').replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
const srcType = e => e.verify?.sourceType || (/\.(gov|edu|mil)\.co$/.test(srcDom(e.verify?.sourceUrl)) || OFFORG.includes(srcDom(e.verify?.sourceUrl)) ? 'oficial' : 'secundaria');
const vstat = e => { const st = e.verify?.status; return st === 'confirmado' && srcType(e) !== 'oficial' ? 'por-confirmar' : st; };
const srcChip = e => srcType(e) === 'oficial' ? '<span class="chip src ok" title="Dato tomado de la página de la institución u organizador">Fuente oficial</span>' : '<span class="chip src sec" title="Dato tomado de un medio de comunicación: falta confirmarlo en la página de la institución">Fuente: medio</span>';
const KIND = { evento: 'Evento', hito: 'Hito', potencial: 'Potencial' };
const PRIO = { crit: 'Prioridad crítica', alta: 'Prioridad alta', media: 'Prioridad media', baja: 'Prioridad baja', no: 'No prioritario', pc: 'Datos insuficientes', hito: 'Hito sin calificar' };
const PRANK = { crit: 6, alta: 5, media: 4, pc: 3, baja: 2, no: 1, hito: 0 };
const ATYPE = { nueva: 'Nueva oportunidad', inscripcion: 'Inscripción abierta', cierre: 'Cierre próximo', 'cambio-fecha': 'Cambio de fecha', 'cambio-ubicacion': 'Cambio de ubicación', cancelacion: 'Cancelación', 'sin-gestion': 'Prioritaria sin gestionar', colegios: 'Colegios', verificar: 'Verificar dato', proximo: 'Evento próximo', empleo: 'Jornada de empleo', feria: 'Feria educativa' };
const ASTAT = { nueva: 'Nueva', leida: 'Leída', seguimiento: 'En seguimiento', resuelta: 'Resuelta' };
const LINE_ROUTE = { tecnico: 'tr', empresariales: 'ge', padres: 'pf', colegios: 'co' };
const ROUTES = [['inicio', 'Inicio'], ['calendario', 'Calendario'], ['explorar', 'Explorar eventos'], ['-'], ['tecnico', 'Técnico Regular', 'tr'], ['empresariales', 'Grupos Empresariales', 'ge'], ['padres', 'Padres de familia', 'pf'], ['colegios', 'Colegios', 'co'], ['-'], ['oportunidades', 'Oportunidades'], ['seguimiento', 'Seguimiento'], ['alertas', 'Alertas'], ['informes', 'Informes'], ['-'], ['personas', 'Buyer personas'], ['fuentes', 'Fuentes'], ['configuracion', 'Configuración']];
const PFIELDS = [['mensaje', 'Mensaje clave'], ['pregunta', 'Pregunta para orientar la conversación'], ['conectar', 'Cómo conectar'], ['datos', 'Dato de respaldo'], ['edad', 'Edad'], ['ubicacion', 'Ubicación'], ['intereses', 'Intereses'], ['motivaciones', 'Motivaciones'], ['necesidades', 'Necesidades'], ['aspiraciones', 'Aspiraciones'], ['barreras', 'Barreras'], ['comportamientos', 'Comportamientos'], ['canales', 'Canales'], ['academicos', 'Intereses académicos'], ['laborales', 'Intereses laborales'], ['espacios', 'Espacios que frecuenta']];
const pflag = p => p.provisional === false ? '<span class="flag ok">Validado por Cesde</span>' : p.basis ? `<span class="flag" title="${esc(p.basis)}">${esc(p.basisLabel || 'Insumo de Cesde')} · por validar</span>` : '<span class="flag">Criterios exploratorios por validar</span>';
const AVAIL = ['disponible', 'parcial', 'no disponible', 'no consultada directamente', 'no consultada'];

/* ============ estado ============ */
const defF = () => ({ q: '', muni: '', cat: '', line: '', prio: '', stage: '', conf: '', src: '', mode: '', cost: '', owner: '', capt: '', kind: '', min: 0, from: '', to: '', fav: false, disc: false, sort: 'proximos' });
const S = {
  events: [], alerts: [], sources: [], personas: [], runs: [], config: null, base: null,
  mode: 'boot', db: null, user: null, mcp: null, sample: null, dl: null, canWrite: true, me: null, names: {}, remote: null, dbErr: null, dbSlow: false, seeding: false,
  ui: { route: 'inicio', f: defF(), detail: null, tab: 'resumen', cal: { v: 'month', ref: null, line: 'all' }, cmp: [], rep: 'semanal', chat: [], aview: 'abiertas', claudeOut: {} }
};
const cfg = () => S.config || {};
const W = () => ({ ...DEFW, ...(cfg().weights || {}) });
const canEdit = () => (S.mode === 'db' && S.canWrite) || S.mode === 'local';
const byId = id => S.events.find(e => e.id === id);

/* ============ calificación ============ */
function geoScore(e) {
  if (!e.muni) return null;
  const list = (cfg().municipios || []).map(norm);
  return list.includes(norm(e.muni)) ? 100 : /varios municipios|valle de aburr|oriente antioque/i.test(e.muni) ? 90 : /antioquia/i.test(e.muni) ? 50 : 20;
}
function tempScore(e) {
  if (!e.start) return null;
  const t = today(), s = pd(e.start), en = pd(e.end) || s;
  if (en < t) return 0;
  if (e.deadline && pd(e.deadline) < t && e.kind !== 'hito') return 10;
  const d = days(t, s);
  if (d < 0) return 60; if (d < 7) return 55; if (d < 21) return 85; if (d <= 60) return 100; if (d <= 90) return 80; return 45;
}
function affScore(e) {
  const s = e.scores || {};
  if (num(s.afinidad) !== null) return { v: s.afinidad, p: null, src: 'manual' };
  let best = null, bp = null;
  for (const p of S.personas) {
    if (!(e.lines || []).includes(p.line)) continue;
    const v = num(p.aff?.[e.cat]);
    if (v !== null && (best === null || v > best)) { best = v; bp = p; }
  }
  return { v: best, p: bp, src: bp ? 'persona' : null };
}
function score(e) {
  const w = W(), s = e.scores || {}, a = affScore(e);
  const parts = { afinidad: a.v, captacion: num(s.captacion), estrategica: num(s.estrategica), audiencia: num(s.audiencia), viabilidad: num(s.viabilidad), geografica: geoScore(e), temporal: tempScore(e) };
  const hasManual = MANUAL.some(k => num(s[k]) !== null) || num(s.afinidad) !== null;
  if (!hasManual) return { score: null, cov: 0, parts, aff: a, prio: 'hito' };
  let tot = 0, known = 0, sum = 0;
  for (const [k] of CRIT) { const wk = +w[k] || 0; tot += wk; if (parts[k] !== null) { known += wk; sum += wk * parts[k]; } }
  const cov = tot ? known / tot : 0, sc = known ? Math.round(sum / known) : null;
  const prio = cov < 0.75 ? 'pc' : sc >= 90 ? 'crit' : sc >= 75 ? 'alta' : sc >= 60 ? 'media' : sc >= 40 ? 'baja' : 'no';
  return { score: sc, cov, parts, aff: a, prio };
}
let SC = new Map();
const sc = e => { let r = SC.get(e); if (!r) { r = score(e); SC.set(e, r); } return r; };
const rankVal = e => { const s = sc(e); return (PRANK[s.prio] || 0) * 1000 + (s.score || 0); };

/* ============ consultas ============ */
const active = () => S.events.filter(e => !e.discarded);
const isPast = e => { const en = pd(e.end || e.start); return !!en && en < today(); };
function inWindow(e, n = 90) { if (!e.start) return false; const t = today(), s = pd(e.start), en = pd(e.end) || s; return en >= t && days(t, s) <= n; }
function recommend(list = active()) {
  return list.filter(e => !isPast(e) && e.reco?.type !== 'no-priorizar' && ['crit', 'alta', 'media', 'pc'].includes(sc(e).prio) && e.track?.stage !== 'descartado')
    .sort((a, b) => adj(b) - adj(a));
}
const adj = e => { const s = sc(e); return (s.score || 0) * (s.prio === 'pc' ? 0.88 : 1); };
function filt(list, f) {
  const q = norm(f.q);
  const r = list.filter(e => {
    if (!f.disc && e.discarded) return false;
    if (f.fav && !e.fav) return false;
    if (q) { const hay = norm([e.name, e.org, e.muni, e.place, e.desc, CATS[e.cat], (e.lines || []).map(l => LINES[l]).join(' ')].join(' ')); if (!q.split(/\s+/).every(w => hay.includes(w))) return false; }
    if (f.muni && norm(e.muni) !== norm(f.muni)) return false;
    if (f.cat && e.cat !== f.cat) return false;
    if (f.line && !(e.lines || []).includes(f.line)) return false;
    if (f.kind && e.kind !== f.kind) return false;
    const s = sc(e);
    if (f.prio) { if (f.prio === 'top') { if (!['crit', 'alta'].includes(s.prio)) return false; } else if (s.prio !== f.prio) return false; }
    if (f.min > 0 && !(s.score >= f.min)) return false;
    if (f.stage && (e.track?.stage || 'identificado') !== f.stage) return false;
    if (f.conf && vstat(e) !== f.conf) return false;
    if (f.src && srcType(e) !== f.src) return false;
    if (f.mode && e.mode !== f.mode) return false;
    if (f.cost === 'publicado' && !e.cost) return false;
    if (f.cost === 'sin' && e.cost) return false;
    if (f.owner) { const o = e.track?.owner || ''; if (f.owner === '__none' ? o : o !== f.owner) return false; }
    if (f.capt) { const c = num(e.scores?.captacion); if (c === null) return false; if (f.capt === 'alto' && c < 70) return false; if (f.capt === 'medio' && (c < 40 || c >= 70)) return false; if (f.capt === 'bajo' && c >= 40) return false; }
    if (f.from) { const en = pd(e.end || e.start); if (!en || en < pd(f.from)) return false; }
    if (f.to) { const st = pd(e.start); if (!st || st > pd(f.to)) return false; }
    if (f.dl) { if (!e.deadline) return false; const d = days(today(), pd(e.deadline)); if (d < 0 || d > 30) return false; }
    if (f.month) { if (!e.start) return false; const t = today(), m0 = new Date(t.getFullYear(), t.getMonth(), 1), m1 = new Date(t.getFullYear(), t.getMonth() + 1, 0); const s0 = pd(e.start), s1 = pd(e.end) || s0; if (s1 < m0 || s0 > m1) return false; }
    if (f.newer) { const d = pd(e.verify?.detected); if (!d || days(d, today()) > 7) return false; }
    if (f.stages && !f.stages.includes(e.track?.stage || 'identificado')) return false;
    if (f.cats && !f.cats.includes(e.cat)) return false;
    return true;
  });
  const by = {
    proximos: (a, b) => (pd(a.start) || 9e15) - (pd(b.start) || 9e15),
    prioridad: (a, b) => rankVal(b) - rankVal(a),
    afinidad: (a, b) => (sc(b).aff.v ?? -1) - (sc(a).aff.v ?? -1),
    recientes: (a, b) => (pd(b.verify?.detected) || 0) - (pd(a.verify?.detected) || 0),
    comercial: (a, b) => (num(b.scores?.captacion) ?? -1) - (num(a.scores?.captacion) ?? -1),
    puntaje: (a, b) => (sc(b).score ?? -1) - (sc(a).score ?? -1)
  }[f.sort] || ((a, b) => 0);
  return r.sort(by);
}

/* ============ alertas ============ */
function allAlerts() {
  const stored = new Map(S.alerts.map(a => [a.key || a.id, a]));
  const out = [...S.alerts];
  const add = a => { if (stored.has(a.key)) return; stored.set(a.key, a); out.push({ ...a, id: a.key, status: 'nueva', derived: true }); };
  const t = today();
  for (const e of active()) {
    const s = sc(e), st = e.track?.stage || 'identificado';
    if (e.deadline) {
      const d = days(t, pd(e.deadline));
      if (d >= 0 && d <= 14 && !['ejecutado', 'descartado'].includes(st)) add({ key: `dl-${e.id}-${e.deadline}`, type: 'cierre', title: `Cierre en ${d === 0 ? 'hoy' : d === 1 ? '1 día' : d + ' días'}: ${e.name}`, what: `Fecha límite ${fd(e.deadline)}.`, why: e.why || '', line: (e.lines || [])[0], action: e.next?.[0] || 'Decidir participación antes del cierre.', urgency: d <= 5 ? 'alta' : 'media', eventId: e.id, sourceUrl: e.verify?.sourceUrl, date: iso(t) });
    }
    if (['crit', 'alta'].includes(s.prio) && st === 'identificado' && (!e.start || days(t, pd(e.start)) <= 60) && !isPast(e)) add({ key: `sg-${e.id}`, type: 'sin-gestion', title: `Oportunidad prioritaria sin gestionar: ${e.name}`, what: `${PRIO[s.prio]} (${s.score}/100) y sigue en "Identificado".`, why: e.why || '', line: (e.lines || [])[0], action: e.next?.[0] || 'Asignar responsable.', urgency: 'alta', eventId: e.id, sourceUrl: e.verify?.sourceUrl, date: iso(t) });
    if (!e.start && e.expectedMonth && e.expectedMonth <= iso(t).slice(0, 7) && !['ejecutado', 'descartado'].includes(st)) add({ key: `ex-${e.id}-${e.expectedMonth}`, type: 'verificar', title: `Mes esperado sin fecha confirmada: ${e.name}`, what: `Se esperaba en ${expLabel(e)} y aún no tiene fecha oficial.`, why: 'Si ya se publicó la fecha hay que planear; si no, puede haber cambiado de mes o cancelarse.', line: (e.lines || [])[0], action: 'Buscar la fecha oficial o actualizar el mes esperado.', urgency: e.expectedMonth < iso(t).slice(0, 7) ? 'alta' : 'media', eventId: e.id, sourceUrl: e.verify?.sourceUrl, date: iso(t) });
    if (e.start && !isPast(e)) { const d = days(t, pd(e.start)); if (d >= 0 && d <= 7 && !['confirmado', 'ejecutado', 'descartado'].includes(st) && ['crit', 'alta', 'media'].includes(s.prio)) add({ key: `pr-${e.id}-${e.start}`, type: 'proximo', title: `Empieza en ${d === 0 ? 'hoy' : d + ' días'}: ${e.name}`, what: `${range(e)} · ${e.muni || ''}`, why: e.why || '', line: (e.lines || [])[0], action: 'Confirmar si Cesde participa.', urgency: d <= 3 ? 'alta' : 'media', eventId: e.id, sourceUrl: e.verify?.sourceUrl, date: iso(t) }); }
  }
  const U = { alta: 3, media: 2, baja: 1 };
  return out.sort((a, b) => (a.status === 'resuelta') - (b.status === 'resuelta') || (U[b.urgency] || 0) - (U[a.urgency] || 0) || String(b.date).localeCompare(String(a.date)));
}
const openAlerts = () => allAlerts().filter(a => a.status === 'nueva' || a.status === 'seguimiento');

/* ============ persistencia ============ */
const LSKEY = 'cesde-event-radar:v1';
const pending = new Map(); const chains = new Map(); let flushT = 0;
function put(col, id, data) {
  if (S.mode === 'local') { saveLocal(); return true; }
  if (S.mode !== 'db') { toast(S.mode === 'empty' ? 'Primero carga la investigación inicial en la base compartida.' : 'Conectando con la base compartida… intenta en un momento.'); return false; }
  if (!S.canWrite) { toast('Tienes acceso de lectura: no puedes guardar cambios.'); return false; }
  pending.set(col + '/' + id, data); clearTimeout(flushT); flushT = setTimeout(flush, 450); return true;
}
function flush() {
  for (const [path, data] of pending) {
    const body = clone(data); delete body._derived;
    const p = (chains.get(path) || Promise.resolve()).then(() => S.db.doc(path).set(body)).catch(onWriteErr);
    chains.set(path, p);
  }
  pending.clear();
}
function delDoc(col, id) { if (S.mode === 'local') { saveLocal(); return; } if (S.mode === 'db' && S.canWrite) S.db.doc(col + '/' + id).delete().catch(onWriteErr); }
function onWriteErr(err) {
  const c = err?.code;
  if (c === 'invalid_argument') { S.canWrite = false; toast('Tu nivel de acceso no permite guardar cambios.'); schedule(); }
  else if (c === 'quota_exceeded') toast('La base compartida está llena: ' + (err.message || ''));
  else if (c === 'resource_exhausted') toast('Demasiados cambios seguidos. Espera unos segundos.');
  else toast('No se pudo guardar (' + (c || 'error') + ').');
}
function saveLocal() { try { localStorage.setItem(LSKEY, JSON.stringify({ events: S.events, alerts: S.alerts, sources: S.sources, personas: S.personas, runs: S.runs, config: S.config })); } catch (e) { /* sin almacenamiento */ } }
function loadPreview() {
  let loc = null; try { loc = JSON.parse(localStorage.getItem(LSKEY) || 'null'); } catch (e) { loc = null; }
  const src = (S.mode === 'local' && loc) ? loc : S.base;
  if (!src) return;
  for (const k of ['events', 'alerts', 'sources', 'personas', 'runs']) S[k] = clone(src[k] || []);
  S.config = clone(src.config || {});
}
const saveEv = e => put('events', e.id, e);
const saveCfg = () => put('config', 'main', S.config);
function hist(e, text) { e.track = e.track || {}; e.track.history = [{ at: stamp(), by: S.me || null, text }, ...(e.track.history || [])].slice(0, 80); }

/* ============ arranque ============ */
const use = n => (window.claude && typeof window.claude.use === 'function') ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null);
async function boot() {
  route(); renderAll(true);
  try { const r = await fetch('data/base.json'); S.base = await r.json(); } catch (e) { S.base = null; }
  loadPreview(); renderAll(true);
  use('user').then(async u => { S.user = u; if (!u) return; try { S.me = await u.id(); } catch (e) { } try { if ((await u.can('data.write')) === false) S.canWrite = false; } catch (e) { } schedule(); });
  use('mcp').then(m => { S.mcp = m; schedule(); });
  use('sample').then(s => { S.sample = s; });
  use('downloads').then(d => { S.dl = d; schedule(); });
  const db = await use('db');
  if (!db) { S.mode = 'local'; loadPreview(); renderAll(true); return; }
  S.db = db; connect();
}
function connect() {
  const cols = ['events', 'alerts', 'sources', 'personas', 'runs'];
  const got = {}; S.remote = { events: [], alerts: [], sources: [], personas: [], runs: [], config: null };
  const timer = setTimeout(() => { if (S.mode === 'boot') { S.dbSlow = true; schedule(); } }, 10000);
  const check = () => {
    if (!(cols.every(c => got[c]) && got.config)) return;
    clearTimeout(timer); S.dbSlow = false;
    if (S.mode === 'boot' || S.mode === 'empty') { S.mode = S.remote.events.length ? 'db' : 'empty'; if (S.mode === 'empty' && S.canWrite && !S.autoSeeded) { S.autoSeeded = true; setTimeout(seed, 500); } }
  };
  const apply = () => {
    if (S.mode !== 'db') { schedule(); return; }
    for (const c of cols) S[c] = S.remote[c];
    S.config = S.remote.config || clone(S.base?.config || {});
    schedule();
  };
  const fail = err => { clearTimeout(timer); S.dbErr = err?.code || 'error'; schedule(); };
  for (const c of cols) {
    S.db.collection(c).onSnapshot(snap => {
      S.remote[c] = snap.docs.map(d => Object.assign(clone(d.data()), { id: d.id }));
      if (!snap.metadata.fromCache) got[c] = true;
      check(); apply();
    }, fail);
  }
  S.db.doc('config/main').onSnapshot(snap => {
    S.remote.config = snap.exists ? clone(snap.data()) : null;
    if (!snap.metadata.fromCache) got.config = true;
    check(); apply();
  }, fail);
}
async function seed() {
  if (!S.base || S.mode !== 'empty' || S.seeding) return;
  S.seeding = true; renderAll(true);
  const b = S.base;
  const ops = [['config', 'main', b.config], ...b.personas.map(p => ['personas', p.id, p]), ...b.sources.map(s => ['sources', s.id, s]), ...b.alerts.map(a => ['alerts', a.id, a]), ...b.runs.map(r => ['runs', r.id, r]), ...b.events.map(e => ['events', e.id, e])];
  for (const [c, id, d] of ops) {
    try { await S.db.doc(c + '/' + id).set(clone(d)); } catch (err) { onWriteErr(err); break; }
    await new Promise(r => setTimeout(r, 120));
  }
  S.seeding = false; schedule();
}

/* ============ render ============ */
let rq = 0;
function schedule() { if (rq) return; rq = requestAnimationFrame(() => { rq = 0; renderAll(false); }); }
function renderAll(force) {
  SC = new Map();
  renderNav(); renderBanner();
  const ae = document.activeElement;
  const typing = el => el && el.contains(ae) && ae.matches('input:not([type=checkbox]):not([type=range]),textarea,select');
  if (force || !typing($('#view'))) { renderView(); S.viewDirty = false; } else S.viewDirty = true;
  if (force || !typing($('#drawer'))) renderDrawer(); else S.drawerDirty = true;
  renderCmp(); renderChat(false);
  fillNames();
}
document.addEventListener('focusout', () => setTimeout(() => { if (S.viewDirty || S.drawerDirty) { S.drawerDirty = false; schedule(); } }, 0));
function route() { const h = location.hash.slice(1); S.ui.route = ROUTES.some(r => r[0] === h) ? h : 'inicio'; }
addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); renderAll(true); });

function renderNav() {
  const na = openAlerts().filter(a => a.status === 'nueva').length;
  $('#nav').innerHTML = ROUTES.map(r => {
    if (r[0] === '-') return '<div class="sep"></div>';
    const n = r[0] === 'alertas' && na ? `<span class="n">${na}</span>` : '';
    const dot = r[2] ? `<span class="dot" style="background:${LHEX[r[2]]}"></span>` : '';
    return `<a href="#${r[0]}" class="${S.ui.route === r[0] ? 'on' : ''}" ${S.ui.route === r[0] ? 'aria-current="page"' : ''}>${dot}${esc(r[1])}${n}</a>`;
  }).join('');
  const last = [...S.runs].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
  $('#sideFoot').textContent = last ? `Última investigación: ${fd(last.date) || last.date}` : 'Sin investigaciones registradas';
}
function renderBanner() {
  let h = '';
  if (S.dbErr) h = `<div class="banner warn"><b>Se perdió la conexión con la base compartida</b> (${esc(S.dbErr)}). Recarga la página para volver a conectar.</div>`;
  else if (S.mode === 'boot') h = `<div class="banner">${S.dbSlow ? '<b>La base compartida no responde todavía.</b> Mientras tanto ves la investigación inicial del 7 dic 2026.' : 'Conectando con la base compartida del equipo…'}</div>`;
  else if (S.mode === 'local') h = `<div class="banner warn"><b>Vista sin base compartida.</b> Ves la investigación inicial y tus cambios se guardan solo en este navegador. Abre el artefacto en Claude para trabajar con el equipo.</div>`;
  else if (S.mode === 'empty') h = `<div class="banner warn"><b>La base compartida está vacía.</b> Lo que ves es la investigación inicial sin guardar. ${S.canWrite ? `<button class="btn sm pri" data-act="seed" ${S.seeding ? 'disabled' : ''}>${S.seeding ? 'Cargando la investigación inicial…' : 'Cargar investigación inicial'}</button>` : 'Pide a quien administra el radar que la cargue.'}</div>`;
  else if (S.mode === 'db' && !S.canWrite) h = `<div class="banner">Tienes acceso de lectura: puedes consultar todo, pero no guardar cambios.</div>`;
  $('#banner').innerHTML = h;
}
const VIEWS = {};
function renderView() {
  const v = $('#view'); const r = S.ui.route;
  if (!S.base && !S.events.length && S.mode === 'boot') { v.innerHTML = '<div class="skel">Cargando el radar…</div>'; return; }
  try { v.innerHTML = (VIEWS[r] || VIEWS.inicio)(); }
  catch (err) { v.innerHTML = `<div class="empty"><h3>No se pudo mostrar esta sección</h3><p>${esc(err.message)}</p></div>`; console.error(err); }
  if (r === 'inicio') mountRadar();
}

/* ============ piezas visuales ============ */
const lineChip = l => `<span class="chip line lc-${l}"><i></i>${esc(LINES[l] || l)}</span>`;
const lineChips = e => (e.lines || []).map(lineChip).join('');
function prioChip(s, e) {
  if (s.prio === 'hito') return `<span class="prio hito">${e?.kind === 'hito' ? 'Hito' : 'Sin calificar'}</span>`;
  return `<span class="prio ${s.prio}" title="${esc(PRIO[s.prio])}">${s.prio === 'pc' ? 'Datos insuficientes' : esc(PRIO[s.prio].replace('Prioridad ', 'Prioridad '))}</span>`;
}
const kindChip = e => `<span class="chip">${esc(KIND[e.kind] || 'Evento')}</span>`;
const scoreTxt = s => s.score === null ? '—' : (s.prio === 'pc' ? '~' : '') + s.score;
const ICON = {
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  starF: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
  cmp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>'
};
function cover(e) {
  const l0 = (e.lines || [])[0] || 'ci', c = LHEX[l0] || '#ff2d78', c2 = LHEX[(e.lines || [])[1]] || '#3a3449';
  let h = hash(e.id); const R = () => (h = h * 16807 % 2147483647) / 2147483647;
  const gid = 'cg' + hash(e.id + 'g');
  const m = { 'feria-educativa': 'rings', 'feria-colegios': 'grid', empleo: 'bars', 'ciudad-cultura': 'waves', 'empresarial-sector': 'stripes', 'tecnologia-emprendimiento': 'nodes', convocatoria: 'rings', interno: 'stripes', 'padres-familia': 'dots', admision: 'grid', juvenil: 'nodes', 'presencia-marca': 'waves' }[e.cat] || 'rings';
  let g = '';
  if (m === 'rings') { const x = 200 + R() * 100, y = 20 + R() * 60; for (let i = 1; i <= 7; i++) g += `<circle cx="${x}" cy="${y}" r="${i * 18}" fill="none" stroke="${i % 3 ? c : c2}" stroke-opacity="${0.55 - i * 0.06}" stroke-width="${i % 2 ? 2 : 6}"/>`; }
  if (m === 'grid') { for (let y = 10; y < 132; y += 16) for (let x = 140; x < 330; x += 16) { const on = R() > 0.72; g += `<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="${on ? c : '#fff'}" fill-opacity="${on ? 0.8 : 0.07}"/>`; } }
  if (m === 'bars') { for (let i = 0; i < 16; i++) { const hh = 20 + R() * 100; g += `<rect x="${120 + i * 13}" y="${132 - hh}" width="9" height="${hh}" rx="2" fill="${i % 4 === 0 ? c2 : c}" fill-opacity="${0.35 + R() * 0.5}"/>`; } }
  if (m === 'waves') { for (let i = 0; i < 6; i++) { const y = 20 + i * 18, a = 8 + R() * 14; g += `<path d="M0 ${y} C 80 ${y - a}, 160 ${y + a}, 240 ${y} S 320 ${y - a}, 400 ${y}" fill="none" stroke="${i % 2 ? c : c2}" stroke-opacity="${0.25 + i * 0.08}" stroke-width="${3 + i}"/>`; } }
  if (m === 'stripes') { for (let i = -6; i < 22; i++) g += `<path d="M${i * 22} 132 L${i * 22 + 90} 0" stroke="${i % 3 ? c : c2}" stroke-opacity="${i % 2 ? 0.45 : 0.15}" stroke-width="${i % 2 ? 9 : 4}"/>`; }
  if (m === 'nodes') { const p = Array.from({ length: 11 }, () => [130 + R() * 190, 10 + R() * 112]); p.forEach((a, i) => { const b = p[(i + 3) % p.length]; g += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${c}" stroke-opacity=".35" stroke-width="1.5"/>`; }); p.forEach((a, i) => g += `<circle cx="${a[0]}" cy="${a[1]}" r="${i % 3 ? 4 : 8}" fill="${i % 4 ? c : c2}"/>`); }
  if (m === 'dots') { for (let y = 8; y < 132; y += 14) for (let x = 120; x < 330; x += 14) g += `<circle cx="${x}" cy="${y}" r="${1 + R() * 5}" fill="${c}" fill-opacity=".55"/>`; }
  return `<svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".38"/><stop offset=".65" stop-color="#16131d" stop-opacity="0"/></linearGradient><linearGradient id="${gid}b" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#0e0c13" stop-opacity="0"/><stop offset="1" stop-color="#0e0c13" stop-opacity=".9"/></linearGradient></defs><rect width="320" height="132" fill="#1a1622"/><rect width="320" height="132" fill="url(#${gid})"/>${g}<rect width="320" height="132" fill="url(#${gid}b)"/></svg>`;
}
function dateBig(e) {
  if (!e.start) return e.expectedMonth ? `≈ ${MES[+e.expectedMonth.slice(5, 7) - 1]} ${e.expectedMonth.slice(0, 4)}` : 'Sin fecha';
  const a = pd(e.start), b = pd(e.end) || a;
  if (+a === +b) return `${a.getDate()} ${MES[a.getMonth()]}`;
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${MES[a.getMonth()]}` : `${a.getDate()} ${MES[a.getMonth()]} – ${b.getDate()} ${MES[b.getMonth()]}`;
}
function card(e) {
  const s = sc(e), l = (e.lines || [])[0] || 'ci', id = esc(e.id), inCmp = S.ui.cmp.includes(e.id);
  const pers = s.aff.p ? `<span class="chip">Persona: ${esc(short(s.aff.p.name, 28))}</span>` : '';
  return `<article class="card lc-${l} ${e.discarded ? 'disc' : ''}">
<div class="cover">${cover(e)}<div class="kind">${kindChip(e)}</div><div class="sc"><b>${scoreTxt(s)}</b><span>de 100</span></div><div class="date">${esc(dateBig(e))}<small>${esc(e.muni || 'Municipio por confirmar')}${e.start ? ' · ' + esc(String(pd(e.start).getFullYear())) : ''}</small></div></div>
<div class="cbody"><div class="chips">${prioChip(s, e)}${lineChips(e)}</div><h3>${esc(e.name)}</h3><div class="org">${e.org ? esc(e.org) : 'Organizador por confirmar'} · ${esc(CATS[e.cat] || '')}</div><p class="why">${esc(e.why || e.desc || '')}</p><div class="chips"><span class="chip">${esc(VSTAT[vstat(e)] || 'Sin verificar')}</span>${srcChip(e)}${pers}</div></div>
<div class="cfoot"><button class="btn sm" data-act="open" data-id="${id}">Ver detalle</button>${url(e.regLink) ? `<a class="btn sm pri" href="${esc(url(e.regLink))}" target="_blank" rel="noopener">Inscribirse ↗</a>` : ''}<span class="sp"></span>
<button class="ib ${e.fav ? 'on' : ''}" data-act="fav" data-id="${id}" title="Favorito" aria-label="Favorito" aria-pressed="${!!e.fav}">${e.fav ? ICON.starF : ICON.star}</button>
<button class="ib" data-act="follow" data-id="${id}" title="Hacer seguimiento" aria-label="Hacer seguimiento">${ICON.flag}</button>
<button class="ib ${inCmp ? 'on' : ''}" data-act="cmp" data-id="${id}" title="Comparar" aria-label="Comparar" aria-pressed="${inCmp}">${ICON.cmp}</button>
<button class="ib" data-act="discard" data-id="${id}" title="${e.discarded ? 'Recuperar' : 'Descartar'}" aria-label="${e.discarded ? 'Recuperar' : 'Descartar'}">${e.discarded ? ICON.undo : ICON.x}</button></div></article>`;
}
function whereItem(e) {
  const s = sc(e), l = (e.lines || [])[0] || 'ci', a = s.aff;
  const who = a.p ? a.p.name : (e.lines || []).map(x => LINES[x]).join(', ');
  const step = e.reco?.before?.[0] || e.next?.[0] || '';
  return `<button class="wi lc-${l}" data-act="open" data-id="${esc(e.id)}"><div class="ring ${s.prio === 'pc' ? 'pc' : ''}" style="--v:${s.score || 0}"><b>${scoreTxt(s)}</b></div><div><h3>${esc(e.name)}</h3><div class="meta">${esc(e.start ? range(e) : 'Sin fecha: gestionar ya')} · ${esc(e.muni || 'Municipio por confirmar')} · Afinidad ${a.v === null ? 'por confirmar' : a.v + '%'} con ${esc(who)}</div><p class="mute" style="font-size:13.5px">${esc(e.why || '')}</p><p class="do"><b>${esc(RECO[e.reco?.type] || 'Evaluar')}.</b> ${esc(step)}</p></div></button>`;
}
/* ============ inscripción y anuncios ============ */
function regInfo(e) {
  const r = url(e.regLink), o = url(e.link);
  if (r) return { ok: true, href: r, label: e.regLabel || 'Ir a la inscripción', note: e.regNote || '' };
  return { ok: false, href: o, label: 'Página oficial', note: e.regNote || 'El organizador aún no publica enlace de inscripción.' };
}
function regBlock(e) {
  const r = regInfo(e);
  return `<div class="blk reg ${r.ok ? 'ok' : ''}"><h3>Cómo inscribirse</h3>${r.ok ? `<a class="btn pri" href="${esc(r.href)}" target="_blank" rel="noopener">${esc(r.label)} ↗</a>` : ''}${r.note ? `<p class="${r.ok ? 'mute' : ''}" style="margin-top:${r.ok ? 8 : 0}px">${esc(r.note)}</p>` : ''}${!r.ok && r.href ? `<a class="btn sm" style="margin-top:8px" href="${esc(r.href)}" target="_blank" rel="noopener">${esc(r.label)} ↗</a>` : ''}${e.deadline ? `<p class="mute" style="margin-top:6px">Fecha límite: <b>${esc(fd(e.deadline))}</b></p>` : ''}</div>`;
}
const NEWSKEY = 'cesde-radar-anuncios-vistos';
const seenNews = () => { try { const v = JSON.parse(localStorage.getItem(NEWSKEY) || '[]'); return Array.isArray(v) ? v : []; } catch (x) { return []; } };
const markSeen = ids => { try { localStorage.setItem(NEWSKEY, JSON.stringify([...new Set([...seenNews(), ...ids])].slice(-300))); } catch (x) { /* sin almacenamiento */ } };
const isNewEv = e => { const d = pd(e.verify?.detected); return !!d && days(d, today()) < 7; };
const newsList = (all = false) => { const seen = seenNews(); return active().filter(e => isNewEv(e) && !isPast(e) && e.reco?.type !== 'no-priorizar' && !seen.includes(e.id)).sort((a, b) => (pd(b.verify.detected) - pd(a.verify.detected)) || (rankVal(b) - rankVal(a))).slice(0, all ? 999 : 6); };
function newsBanner() {
  const L = newsList(); if (!L.length) return '';
  const i = Math.min(S.ui.newsI || 0, L.length - 1), e = L[i], s = sc(e), r = regInfo(e), l = (e.lines || [])[0] || 'ci';
  const when = e.start ? `${range(e)} ${pd(e.start).getFullYear()}` : e.expectedMonth ? `Fecha por confirmar · esperado ${expLabel(e)}` : 'Fecha por confirmar';
  return `<section class="news lc-${l}" aria-label="Anuncio: nuevo en el radar" aria-live="polite">
<div class="ntop"><span class="nbadge">Nuevo en el radar</span><span class="dim">Detectado ${esc(fd(e.verify.detected) || '')}${L.length > 1 ? ` · ${i + 1} de ${L.length}` : ''}</span><span class="nctl">${L.length > 1 ? `<button class="ib" data-act="newsnav" data-k="-1" aria-label="Anuncio anterior">‹</button><button class="ib" data-act="newsnav" data-k="1" aria-label="Anuncio siguiente">›</button>` : ''}<button class="ib" data-act="newsseen" data-id="${esc(e.id)}" title="Ocultar este anuncio" aria-label="Ocultar este anuncio">${ICON.x}</button></span></div>
<h2>${esc(e.name)}</h2>
<div class="chips">${prioChip(s, e)}${lineChips(e)}<span class="chip">${esc(when)}</span><span class="chip">${esc(e.muni || 'Municipio por confirmar')}</span></div>
<p class="nwhy">${esc(e.why || e.desc || '')}</p>
${r.ok ? '' : `<p class="nreg"><b>Inscripción:</b> ${esc(r.note)}</p>`}
<div class="acts">${r.href ? `<a class="btn ${r.ok ? 'pri' : ''}" href="${esc(r.href)}" target="_blank" rel="noopener">${esc(r.ok ? r.label : 'Página oficial')} ↗</a>` : ''}<button class="btn ${r.ok ? '' : 'pri'}" data-act="open" data-id="${esc(e.id)}">Ver ficha completa</button>${L.length > 1 ? `<button class="btn ghost" data-act="newsall">Ocultar todos los anuncios</button>` : ''}</div>
</section>`;
}
const empty = (t, p) => `<div class="empty"><h3>${esc(t)}</h3><p>${p}</p></div>`;

/* ============ radar ============ */
let radarRO = null;
function mountRadar() {
  const box = $('#radar'); if (!box) return;
  if (radarRO) radarRO.disconnect();
  radarRO = new ResizeObserver(() => drawRadar()); radarRO.observe(box);
  drawRadar();
}
function drawRadar() {
  const box = $('#radar'); if (!box) return; const svg = box.querySelector('svg');
  const Wd = box.clientWidth, H = box.clientHeight; if (!Wd || !H) return;
  const narrow = Wd < 520, legendH = narrow ? 64 : 40;
  const R = Math.max(70, Math.min(Wd / 2 - 18, (H - legendH) / 2 - 16)), cx = Wd / 2, cy = 16 + R;
  const LS = ['tr', 'ge', 'pf', 'co', 'ci'], a0 = -Math.PI / 2, sw = 2 * Math.PI / 5;
  const rr = d => R * (0.14 + 0.86 * Math.min(Math.max(d, 0), 90) / 90);
  const P = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  let s = `<defs><linearGradient id="swg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff2d78" stop-opacity="0"/><stop offset="1" stop-color="#ff2d78" stop-opacity=".28"/></linearGradient></defs>`;
  LS.forEach((l, i) => { const a = a0 + i * sw, b = a + sw, [x1, y1] = P(R, a), [x2, y2] = P(R, b); s += `<path d="M${cx} ${cy} L${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2} Z" fill="${LHEX[l]}" fill-opacity=".055"/><path d="M${cx} ${cy} L${x1} ${y1}" stroke="#2d2839"/>`; });
  [[7, '7 d'], [30, '30 d'], [60, '60 d'], [90, '90 d']].forEach(([d, t]) => { s += `<circle cx="${cx}" cy="${cy}" r="${rr(d)}" fill="none" stroke="${d === 90 ? '#4a4359' : '#2d2839'}" ${d === 7 ? 'stroke-dasharray="3 4"' : ''}/><text x="${cx + 5}" y="${cy - rr(d) + 13}" font-size="11" fill="#8a849b">${t}</text>`; });
  s += `<circle cx="${cx}" cy="${cy}" r="${rr(0)}" fill="#1f1b28" stroke="#3a3449"/><text x="${cx}" y="${cy + 4}" font-size="11" font-weight="700" text-anchor="middle" fill="#aba5b9">hoy</text>`;
  s += `<g class="sweep" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx + R * Math.sin(0.7)} ${cy - R * Math.cos(0.7)} Z" fill="url(#swg)"/></g>`;
  LS.forEach((l, i) => { const [x, y] = P(R * 0.86, a0 + i * sw + sw / 2); s += `<text x="${x}" y="${y}" font-size="${narrow ? 11 : 12.5}" font-weight="700" text-anchor="middle" fill="${LHEX[l]}">${esc(narrow ? LSHORT[l] : LINES[l].replace(' y posicionamiento', ''))}</text>`; });
  const t = today(); let beyond = 0, nodate = 0; const pts = [];
  for (const e of active()) {
    if (!e.start) { nodate++; continue; }
    const st = pd(e.start), en = pd(e.end) || st; if (en < t) continue;
    const d = days(t, st); if (d > 90) { beyond++; continue; }
    const l = (e.lines || [])[0] || 'ci', i = Math.max(0, LS.indexOf(l)), h = hash(e.id);
    const ang = a0 + i * sw + sw * (0.16 + 0.68 * ((h % 997) / 997));
    const r = d < 0 ? rr(0) + 6 + (h % 9) : rr(d);
    const [x, y] = P(r, ang), s2 = sc(e), size = s2.score === null ? 5 : 5 + s2.score / 100 * 9;
    pts.push({ e, x, y, size, s: s2, l });
  }
  pts.sort((a, b) => a.size - b.size);
  for (const p of pts) {
    const dashed = p.s.prio === 'pc' || p.s.score === null;
    s += `<g class="blip" data-act="open" data-id="${esc(p.e.id)}" tabindex="0" role="button" aria-label="${esc(p.e.name + ', ' + range(p.e))}"><circle cx="${p.x}" cy="${p.y}" r="${p.size + 7}" fill="${LHEX[p.l]}" fill-opacity=".14"/><circle class="c" cx="${p.x}" cy="${p.y}" r="${p.size}" fill="${dashed ? '#0e0c13' : LHEX[p.l]}" stroke="${LHEX[p.l]}" stroke-width="2" ${dashed ? 'stroke-dasharray="3 2"' : ''}/></g>`;
  }
  const top = [...pts].filter(p => Math.hypot(p.x - cx, p.y - cy) > rr(12)).sort((a, b) => (b.s.score || 0) - (a.s.score || 0)).slice(0, narrow ? 3 : 5);
  for (const p of top) { const left = p.x > cx; s += `<text x="${p.x + (left ? -(p.size + 6) : p.size + 6)}" y="${p.y + 4}" font-size="12" font-weight="600" fill="#f6f3fb" text-anchor="${left ? 'end' : 'start'}" pointer-events="none">${esc(short(p.e.name, narrow ? 18 : 28))}</text>`; }
  svg.setAttribute('viewBox', `0 0 ${Wd} ${H}`); svg.innerHTML = s;
  const lg = box.querySelector('.legend');
  if (lg) lg.innerHTML = `<span>Anillos: días desde hoy · Tamaño: puntaje · Borde punteado: datos incompletos</span><span>+${nodate} oportunidades sin fecha</span>${beyond ? `<span>+${beyond} después de 90 días</span>` : ''}`;
}

/* ============ vistas ============ */
VIEWS.inicio = () => {
  const list = active(), t = today();
  const win = list.filter(e => inWindow(e, 90));
  const recs = recommend(list);
  const now = recs.filter(e => e.track?.stage === 'identificado' || !e.track?.stage);
  const al = openAlerts();
  const mname = MESL[t.getMonth()];
  const top = recs[0];
  const kp = [
    ['Eventos identificados', list.length, {}],
    ['Nuevos (7 días)', list.filter(e => { const d = pd(e.verify?.detected); return d && days(d, t) <= 7; }).length, { newer: true }],
    [`Eventos de ${mname}`, list.filter(e => { if (!e.start) return false; const s0 = pd(e.start), s1 = pd(e.end) || s0; return s1 >= new Date(t.getFullYear(), t.getMonth(), 1) && s0 <= new Date(t.getFullYear(), t.getMonth() + 1, 0); }).length, { month: true }],
    ['Prioridad alta o crítica', list.filter(e => ['crit', 'alta'].includes(sc(e).prio)).length, { prio: 'top' }, 1],
    ['Ferias educativas', list.filter(e => ['feria-educativa', 'feria-colegios'].includes(e.cat)).length, { cats: ['feria-educativa', 'feria-colegios'] }],
    ['Jornadas de empleo', list.filter(e => e.cat === 'empleo').length, { cat: 'empleo' }],
    ['Para padres', list.filter(e => (e.lines || []).includes('pf')).length, { line: 'pf' }],
    ['Con colegios', list.filter(e => (e.lines || []).includes('co')).length, { line: 'co' }],
    ['Inscripciones por vencer (30 d)', list.filter(e => e.deadline && days(t, pd(e.deadline)) >= 0 && days(t, pd(e.deadline)) <= 30).length, { dl: true }],
    ['En gestión', list.filter(e => ['aprobado', 'contactado', 'gestion'].includes(e.track?.stage)).length, { stages: ['aprobado', 'contactado', 'gestion'] }],
    ['Confirmados', list.filter(e => e.track?.stage === 'confirmado').length, { stage: 'confirmado' }]
  ];
  const next = list.filter(e => e.start && !isPast(e)).sort((a, b) => pd(a.start) - pd(b.start));
  const rows = [];
  for (let i = 0; i < 21 && rows.length < 7; i++) {
    const d = addD(t, i);
    const evs = next.filter(e => { const s0 = pd(e.start), s1 = pd(e.end) || s0; return +s0 === +d || (i === 0 && s0 < d && s1 >= d); });
    const dls = list.filter(e => e.deadline && +pd(e.deadline) === +d && +pd(e.start) !== +d);
    if (evs.length || dls.length) rows.push(`<div class="mrow"><div class="d"><b>${d.getDate()}</b>${DOW[(d.getDay() + 6) % 7]} ${MES[d.getMonth()]}</div><div class="e">${evs.map(e => `<button class="chip line lc-${(e.lines || [])[0]}" data-act="open" data-id="${esc(e.id)}"><i></i>${esc(short(e.name, 40))}${i === 0 && pd(e.start) < d ? ' (en curso)' : ''}</button>`).join('')}${dls.map(e => `<button class="chip" data-act="open" data-id="${esc(e.id)}">Cierre: ${esc(short(e.name, 34))}</button>`).join('')}</div></div>`);
  }
  const pend = (cfg().inputs || []).filter(i => i.status !== 'recibido');
  return `${newsBanner()}${pend.length ? `<a class="pendbar" href="#configuracion"><b>Faltan ${pend.length} insumos de Cesde</b> para afinar el radar: ${esc(pend.map(i => i.label.replace(/ \(.*\)$/, '')).join(' · '))}. Márcalos como recibidos en Configuración.</a>` : ''}<section class="hero">
  <div class="radar" id="radar"><svg role="img" aria-label="Radar de eventos de los próximos 90 días por línea estratégica"></svg><div class="legend"></div></div>
  <div class="hero-r">
    <h1>${win.length} eventos en el radar de 90 días y ${now.length} oportunidades por gestionar</h1>
    <p class="lead">${top ? `La oportunidad más fuerte es <b>${esc(top.name)}</b> (${scoreTxt(sc(top))}/100). ` : ''}${al.length} alertas abiertas. Todo dato viene de una fuente registrada; lo que no tiene anuncio oficial aparece como potencial.</p>
    <div class="acts"><button class="btn pri" data-act="research">Investigar eventos</button><a class="btn" href="#calendario">Ver calendario</a><button class="btn ghost" data-act="chat">Preguntar al asistente</button>${S.mcp ? '<button class="btn ghost" data-act="weekmail">Agenda semanal por correo</button>' : ''}</div>
    <div class="where">${recs.slice(0, 3).map(whereItem).join('') || empty('Sin recomendaciones', 'No hay eventos con datos suficientes para recomendar.')}</div>
  </div>
</section>
<section class="sec"><div class="h"><h2>¿Dónde debería estar Cesde?</h2><a class="btn sm" href="#oportunidades">Ver ranking completo</a></div>
<p class="mute" style="margin:-6px 0 14px;max-width:75ch">Recomendaciones para ${mname} y lo que conviene gestionar desde ya, ordenadas por puntaje. El porcentaje es la afinidad con el buyer persona más cercano (criterios exploratorios por validar).</p>
<div class="cards">${recs.slice(3, 7).map(card).join('') || ''}</div></section>
<section class="sec"><div class="h"><h2>Indicadores</h2></div><div class="kpis">${kp.map(([l, v, p, hl]) => `<button class="kpi ${hl ? 'hl' : ''}" data-act="kpi" data-p='${esc(JSON.stringify(p))}'><b>${v}</b><span>${esc(l)}</span></button>`).join('')}</div></section>
<section class="sec"><div class="h"><h2>Destacados</h2><a class="btn sm" href="#explorar">Explorar todo</a></div><div class="hscroll">${[...list].filter(e => !isPast(e)).sort((a, b) => rankVal(b) - rankVal(a)).slice(0, 8).map(card).join('')}</div></section>
<section class="sec two">
  <div class="panel"><div class="h" style="display:flex;justify-content:space-between;margin-bottom:6px"><h3>Próximos días</h3><a class="btn sm ghost" href="#calendario">Calendario</a></div><div class="mini">${rows.join('') || '<p class="mute">Sin eventos en las próximas tres semanas.</p>'}</div></div>
  <div class="panel"><div class="h" style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>Alertas recientes</h3><a class="btn sm ghost" href="#alertas">Ver todas</a></div><div class="alerts">${al.slice(0, 4).map(a => alertCard(a, true)).join('') || '<p class="mute">Sin alertas abiertas.</p>'}</div></div>
</section>`;
};

function resultsBy() {
  const g = {};
  for (const e of S.events) { const r = e.track?.results; if (!r || !['leads', 'matriculas', 'costo', 'asistentes'].some(k => r[k] != null)) continue; const k = typeOf(e); (g[k] = g[k] || []).push(e); }
  return Object.entries(g).map(([k, L]) => { const sum = f => L.reduce((a, e) => a + (+e.track.results[f] || 0), 0); const leads = sum('leads'), mat = sum('matriculas'), cost = sum('costo'); return { k, n: L.length, asis: sum('asistentes'), leads, mat, cost, cpl: leads ? Math.round(cost / leads) : null, cpm: mat ? Math.round(cost / mat) : null, L }; }).sort((a, b) => b.mat - a.mat || b.leads - a.leads);
}
const cop = n => n == null ? 'sin dato' : '$' + Math.round(n).toLocaleString('es-CO');
const KEYDATE = e => !!e.keyDate || e.cat === 'admision';
const relevant = e => !e.discarded && e.reco?.type !== 'no-priorizar' && (['crit', 'alta'].includes(sc(e).prio) || KEYDATE(e));
const spanDays = e => e.start ? days(pd(e.start), pd(e.end) || pd(e.start)) + 1 : 0;
const isLong = e => spanDays(e) > 4;
const expLabel = e => e.expectedLabel || (e.expectedMonth ? `${MESL[+e.expectedMonth.slice(5, 7) - 1]} ${e.expectedMonth.slice(0, 4)}` : '');
const TYPES = { adm: ['ADM', 'Admisiones U. públicas', '#e11d48'], edu: ['EDU', 'Ferias educativas y colegios', '#2563eb'], emp: ['EMP', 'Empleo', '#059669'], mar: ['MAR', 'Presencia de marca', '#d946ef'], juv: ['JUV', 'Juvenil y cultura pop', '#f97316'], bec: ['BEC', 'Becas y convocatorias', '#ca8a04'], neg: ['NEG', 'Empresas y emprendimiento', '#0891b2'], pad: ['PAD', 'Padres de familia', '#a16207'], ces: ['CES', 'Fechas internas Cesde', '#64748b'] };
const typeOf = e => ({ admision: 'adm', 'feria-educativa': 'edu', 'feria-colegios': 'edu', empleo: 'emp', 'presencia-marca': 'mar', 'ciudad-cultura': 'mar', juvenil: 'juv', convocatoria: 'bec', 'empresarial-sector': 'neg', 'tecnologia-emprendimiento': 'neg', 'padres-familia': 'pad', interno: 'ces' }[e.cat] || 'mar');
const tbadge = e => { const [c, l, col] = TYPES[typeOf(e)]; return `<i class="tb" style="--tc:${col}" title="${esc(l)}">${c}</i>`; };
const unconf = e => vstat(e) !== 'confirmado' ? 'unc' : '';
VIEWS.calendario = () => {
  const c = S.ui.cal; if (!c.ref) c.ref = today(); if (c.rel === undefined) c.rel = true;
  const t = today(), q = norm(S.ui.f.q);
  const pass = e => {
    if (c.rel && !relevant(e)) return false;
    if (c.line !== 'all' && !(e.lines || []).includes(c.line)) return false;
    if (c.type && typeOf(e) !== c.type) return false;
    if (q && !norm(e.name + ' ' + e.org + ' ' + e.muni).includes(q)) return false;
    if (S.ui.f.conf && vstat(e) !== S.ui.f.conf) return false;
    return true;
  };
  const all = active().filter(pass);
  const list = all.filter(e => e.start);
  const shortL = list.filter(e => !isLong(e)), longL = list.filter(isLong);
  const totalAll = active().filter(e => e.start || e.expectedMonth).length, shown = list.length + all.filter(e => !e.start && e.expectedMonth).length;
  const lc = e => (e.lines || [])[0] || 'ci';
  const hi = e => ['crit', 'alta'].includes(sc(e).prio) ? 'hi' : '';
  const onDay = d => shortL.filter(e => { const s0 = pd(e.start), en = pd(e.end) || s0; return s0 <= d && d <= en; }).sort((a, b) => rankVal(b) - rankVal(a));
  const marks = d => longL.filter(e => +pd(e.start) === +d || +(pd(e.end) || pd(e.start)) === +d);
  const dlOn = d => all.filter(e => e.deadline && +pd(e.deadline) === +d && (!e.start || +pd(e.start) !== +d));
  const chip = (e, d) => { const s0 = +pd(e.start) === +d; return `<button class="ev lc-${lc(e)} ${s0 ? '' : 'cont'} ${hi(e)} ${unconf(e)}" data-act="open" data-id="${esc(e.id)}" title="${esc(TYPES[typeOf(e)][1] + ' · ' + e.name + (unconf(e) ? ' (por confirmar)' : ''))}">${tbadge(e)}${s0 ? '' : '↳ '}${esc(e.name)}</button>`; };
  const mchip = (e, d) => `<button class="ev cont lc-${lc(e)} ${unconf(e)}" data-act="open" data-id="${esc(e.id)}" title="${esc(TYPES[typeOf(e)][1] + ' · ' + e.name)}">${tbadge(e)}${+pd(e.start) === +d ? 'Inicia' : 'Termina'}: ${esc(e.name)}</button>`;
  const dchip = e => `<button class="ev dl lc-${lc(e)}" data-act="open" data-id="${esc(e.id)}" title="Cierre de inscripción">${tbadge(e)}Cierre: ${esc(e.name)}</button>`;
  const cellItems = d => [...dlOn(d).map(dchip), ...onDay(d).map(e => chip(e, d)), ...marks(d).map(e => mchip(e, d))];
  const band = (title, items, note) => items.length ? `<div class="band"><h3>${esc(title)}${note ? ` <span class="dim">${esc(note)}</span>` : ''}</h3><div class="bitems">${items.join('')}</div></div>` : '';
  const bitem = (e, sub) => `<button class="bi lc-${lc(e)} ${hi(e)}" data-act="open" data-id="${esc(e.id)}">${tbadge(e)}<b>${esc(e.name)}</b><span>${esc(sub)}</span>${prioChip(sc(e), e)}</button>`;
  const periodsIn = (a0, a1) => longL.filter(e => pd(e.start) <= a1 && (pd(e.end) || pd(e.start)) >= a0).sort((x, y) => pd(x.start) - pd(y.start)).map(e => bitem(e, range(e)));
  const expectedIn = ym => all.filter(e => !e.start && e.expectedMonth === ym).sort((x, y) => rankVal(y) - rankVal(x)).map(e => bitem(e, `Fecha por confirmar · ${e.expectedLabel || 'según ediciones anteriores'}`));
  const ymOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  let title = '', body = '', bands = '';
  if (c.v === 'month') {
    const m0 = new Date(c.ref.getFullYear(), c.ref.getMonth(), 1), m1 = new Date(c.ref.getFullYear(), c.ref.getMonth() + 1, 0);
    title = `${MESL[m0.getMonth()][0].toUpperCase() + MESL[m0.getMonth()].slice(1)} ${m0.getFullYear()}`;
    bands = band('Periodos y temporadas del mes', periodsIn(m0, m1), 'solo se marcan el día que inician y el que terminan') + band('Esperados este mes', expectedIn(ymOf(m0)), 'sin fecha confirmada');
    let d = monday(m0); const cells = [];
    while (d <= m1 || cells.length % 7) {
      const it = cellItems(d);
      cells.push(`<div class="day ${d.getMonth() !== m0.getMonth() ? 'out' : ''} ${+d === +t ? 'today' : ''}"><span class="dn">${d.getDate()}</span>${it.slice(0, 3).join('')}${it.length > 3 ? `<button class="more" data-act="calday" data-d="${iso(d)}">+${it.length - 3} más</button>` : ''}</div>`);
      d = addD(d, 1);
    }
    body = `<div class="scroll"><div class="month" style="min-width:560px">${DOW.map(x => `<div class="dh">${x}</div>`).join('')}${cells.join('')}</div></div>`;
  } else if (c.v === 'week') {
    const w0 = monday(c.ref), w6 = addD(w0, 6);
    title = `Semana del ${w0.getDate()} ${MES[w0.getMonth()]} al ${w6.getDate()} ${MES[w6.getMonth()]}`;
    bands = band('Periodos en curso esta semana', periodsIn(w0, w6));
    body = `<div class="week">${Array.from({ length: 7 }, (_, i) => { const d = addD(w0, i), it = cellItems(d); return `<div class="wcol ${+d === +t ? 'today' : ''}"><h3>${DOW[i]} ${d.getDate()}</h3>${it.join('') || '<span class="dim" style="font-size:13px">Sin eventos</span>'}</div>`; }).join('')}</div>`;
  } else {
    const from = c.ref < t ? c.ref : t, to = addD(from, 90);
    title = `Agenda: ${fds(iso(from))} – ${fd(iso(to))}`;
    bands = band('Periodos en curso', periodsIn(from, from));
    const groups = {};
    for (const e of list) { const s0 = pd(e.start); if (s0 >= from && s0 <= to) (groups[e.start] = groups[e.start] || []).push(e); }
    for (const e of all) if (e.deadline && pd(e.deadline) >= from && pd(e.deadline) <= to && e.deadline !== e.start) (groups[e.deadline] = groups[e.deadline] || []).push({ ...e, _dl: true });
    const item = e => `<button class="ai lc-${lc(e)}" data-act="open" data-id="${esc(e.id)}">${tbadge(e)}<span class="t">${e._dl ? 'Cierre: ' : ''}${esc(e.name)}</span><span class="mute nw">${esc(e.muni || '')}</span>${prioChip(sc(e), e)}<span class="chip">${esc(VSTAT[vstat(e)] || '')}</span></button>`;
    const keys = Object.keys(groups).sort();
    const exp = {};
    for (const e of all) if (!e.start && e.expectedMonth) (exp[e.expectedMonth] = exp[e.expectedMonth] || []).push(e);
    const expKeys = Object.keys(exp).sort();
    body = `<div class="agenda">${keys.map(k => { const d = pd(k); return `<div class="ag"><div class="d">${d.getDate()} ${MES[d.getMonth()]}<small>${DOW[(d.getDay() + 6) % 7]} · ${d.getFullYear()}</small></div><div class="items">${groups[k].map(item).join('')}</div></div>`; }).join('') || empty('Sin eventos en este periodo', 'Cambia los filtros o investiga nuevos eventos.')}${expKeys.length ? `<h2 style="margin:22px 0 10px;font-size:20px">Esperados, sin fecha confirmada</h2>${expKeys.map(k => `<div class="ag"><div class="d">${esc(MESL[+k.slice(5, 7) - 1])}<small>${k.slice(0, 4)} · estimado</small></div><div class="items">${exp[k].map(item).join('')}</div></div>`).join('')}` : ''}</div>`;
  }
  const seg = (opts, cur, act) => `<div class="seg">${opts.map(([k, l, col]) => `<button class="${cur === k ? 'on' : ''}" data-act="${act}" data-k="${k}">${col ? `<i style="background:${col}"></i>` : ''}${esc(l)}</button>`).join('')}</div>`;
  return `<div class="head"><div><h1>Calendario</h1><p>${c.rel ? `Mostrando solo lo más relevante para Cesde (${shown} de ${totalAll}): prioridad alta o crítica, fechas de admisión de universidades públicas y fechas clave.` : `Mostrando todos los eventos (${shown}).`} Los periodos largos van en la franja de arriba y los eventos sin fecha confirmada aparecen en el mes esperado.</p></div></div>
<div class="calbar"><button class="btn sm" data-act="calnav" data-k="-1" aria-label="Anterior">‹</button><button class="btn sm" data-act="calnav" data-k="0">Hoy</button><button class="btn sm" data-act="calnav" data-k="1" aria-label="Siguiente">›</button><h2>${esc(title)}</h2><span style="flex:1"></span>${seg([['month', 'Mes'], ['week', 'Semana'], ['agenda', 'Agenda']], c.v, 'calv')}</div>
<div class="calbar">${seg([['1', 'Relevantes para Cesde'], ['0', 'Todos']], c.rel ? '1' : '0', 'calrel')}${seg([['all', 'Todas las líneas'], ['tr', 'Técnico Regular', LHEX.tr], ['ge', 'Grupos Empresariales', LHEX.ge], ['pf', 'Padres', LHEX.pf], ['co', 'Colegios', LHEX.co]], c.line, 'calline')}<select data-f="conf" aria-label="Confirmación" style="background:var(--s1);border:1px solid var(--line);border-radius:10px;min-height:40px;padding:0 10px"><option value="">Toda confirmación</option>${Object.entries(VSTAT).map(([k, v]) => `<option value="${k}" ${S.ui.f.conf === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
<div class="tlegend" role="group" aria-label="Tipo de evento"><span class="dim">Tipo:</span>${Object.entries(TYPES).map(([k, [cd, l, col]]) => `<button class="${c.type === k ? 'on' : ''}" data-act="caltype" data-k="${k}" aria-pressed="${c.type === k}"><i class="tb" style="--tc:${col}">${cd}</i>${esc(l)}</button>`).join('')}${c.type ? '<button data-act="caltype" data-k="">Ver todos los tipos</button>' : ''}<span class="dim">Borde punteado: fecha por confirmar. Color del borde: línea estratégica.</span></div>
${bands}${body}`;
};

function opts(map, cur, all) { return `<option value="">${esc(all)}</option>` + Object.entries(map).map(([k, v]) => `<option value="${esc(k)}" ${String(cur) === String(k) ? 'selected' : ''}>${esc(v)}</option>`).join(''); }
function filterBar(f, hide = []) {
  const munis = [...new Set([...(cfg().municipios || []), ...S.events.map(e => e.muni).filter(Boolean)])];
  const modes = [...new Set(S.events.map(e => e.mode).filter(Boolean))];
  const owners = [...new Set(S.events.map(e => e.track?.owner).filter(Boolean))];
  const sel = (k, map, all) => hide.includes(k) ? '' : `<select data-f="${k}" aria-label="${esc(all)}">${opts(map, f[k], all)}</select>`;
  const saved = cfg().savedFilters || [];
  return `<div class="filters">
${sel('sort', { proximos: 'Más próximos', prioridad: 'Mayor prioridad', afinidad: 'Mayor afinidad', recientes: 'Más recientes', comercial: 'Mejor oportunidad comercial', puntaje: 'Mayor puntaje' }, 'Ordenar').replace('<option value="">Ordenar</option>', '')}
${sel('line', LINES, 'Toda línea')}${sel('cat', CATS, 'Toda categoría')}${sel('muni', Object.fromEntries(munis.map(m => [m, m])), 'Todo municipio')}
${sel('prio', { top: 'Alta o crítica', crit: 'Crítica', alta: 'Alta', media: 'Media', baja: 'Baja', no: 'No prioritario', pc: 'Datos insuficientes', hito: 'Hito sin calificar' }, 'Toda prioridad')}
${sel('stage', STAGE, 'Todo estado')}${sel('conf', VSTAT, 'Toda confirmación')}${sel('src', { oficial: 'Fuente oficial', secundaria: 'Fuente: medio' }, 'Toda fuente')}${sel('kind', KIND, 'Todo tipo')}
${sel('mode', Object.fromEntries(modes.map(m => [m, m])), 'Toda modalidad')}${sel('cost', { publicado: 'Costo publicado', sin: 'Costo sin publicar' }, 'Todo costo')}
${sel('capt', { alto: 'Captación alta (70+)', medio: 'Captación media', bajo: 'Captación baja' }, 'Todo potencial de captación')}
${sel('owner', { __none: 'Sin responsable', ...Object.fromEntries(owners.map(o => [o, o])) }, 'Todo responsable')}
<label class="range">Desde <input type="date" data-f="from" value="${esc(f.from)}"></label><label class="range">Hasta <input type="date" data-f="to" value="${esc(f.to)}"></label>
<label class="range">Puntaje mín. <input type="range" min="0" max="90" step="5" data-f="min" value="${f.min}" aria-label="Puntaje mínimo"><b id="minv">${f.min}</b></label>
<label class="range"><input type="checkbox" data-f="fav" ${f.fav ? 'checked' : ''}> Favoritos</label><label class="range"><input type="checkbox" data-f="disc" ${f.disc ? 'checked' : ''}> Ver descartados</label>
<button class="btn sm ghost" data-act="clearf">Limpiar filtros</button><button class="btn sm ghost" data-act="savefilter">Guardar filtro</button>
${saved.length ? `<div class="chips" style="flex-basis:100%">${saved.map((s, i) => `<span class="chip"><button class="btn sm ghost" style="min-height:26px;padding:0 4px" data-act="applyfilter" data-i="${i}">${esc(s.name)}</button><button class="btn sm ghost" style="min-height:26px;padding:0 4px" data-act="delfilter" data-i="${i}" aria-label="Eliminar filtro">×</button></span>`).join('')}</div>` : ''}
</div>`;
}
VIEWS.explorar = () => {
  const f = S.ui.f, list = filt(S.events, f);
  return `<div class="head"><div><h1>Explorar eventos</h1><p>${list.length} resultados de ${S.events.length}. Busca arriba, combina filtros, guarda los que uses seguido y compara hasta tres eventos.</p></div></div>
${filterBar(f)}<div class="cards">${list.map(card).join('')}</div>${list.length ? '' : empty('Ningún evento coincide', 'Quita algún filtro o usa «Limpiar filtros».')}`;
};
function lineView(L) {
  const f = { ...S.ui.f, line: L }, list = filt(S.events, f);
  const recs = recommend(active().filter(e => (e.lines || []).includes(L))).slice(0, 3);
  const ps = S.personas.filter(p => p.line === L);
  const intro = {
    tr: 'Ferias educativas y vocacionales, ferias de colegios, eventos para 10.º y 11.º, actividades juveniles, culturales, tecnológicas y de emprendimiento con afinidad para potenciales estudiantes.',
    ge: 'Festivales y jornadas de empleo, ferias laborales, encuentros de talento humano, actividades de alcaldías, Comfama, fundaciones y ONG, y espacios para personas que estudian y trabajan.',
    pf: 'Días de la familia, encuentros y escuelas de padres, jornadas de orientación y actividades comunitarias donde están quienes influyen en la decisión educativa.',
    co: 'Ferias institucionales, eventos vocacionales, jornadas de orientación profesional, actividades académicas y de grado con potencial de relacionamiento.'
  }[L];
  const gap = {
    pf: 'No se encontraron eventos públicos verificados dirigidos a padres en la ventana. Estos espacios los organiza cada colegio y casi nunca se publican: la vía es pedir la agenda de escuelas de padres a los colegios después del regreso a clases.',
    co: 'Las ferias y jornadas de colegio rara vez se publican en agendas abiertas: hay que pedirlas a cada colegio. El regreso a clases abre esa ventana.'
  }[L];
  return `<div class="lhead lc-${L}"><div><span class="chip line lc-${L}"><i></i>Línea estratégica</span><h1 style="margin-top:10px">${esc(LINES[L])}</h1><p>${esc(intro)}</p></div>
<div><h3>Buyer persona${ps.length > 1 ? 's' : ''}</h3>${ps.map(p => `<p style="margin-top:8px"><b>${esc(p.name)}</b> ${pflag(p)}<br><span class="mute" style="font-size:13.5px">${esc(short(p.motivaciones || p.intereses || '', 140))}</span>${p.mensaje ? `<br><span style="font-size:13.5px">Mensaje: ${esc(p.mensaje)}</span>` : ''}</p>`).join('') || '<p class="mute">Sin buyer persona definido. <a href="#personas">Crear uno</a>.</p>'}</div></div>
<section><div class="h" style="display:flex;justify-content:space-between;margin-bottom:12px"><h2>Mejores oportunidades</h2></div><div class="where">${recs.map(whereItem).join('') || empty('Sin oportunidades calificadas', gap || 'No hay eventos de esta línea con datos suficientes.')}</div>${gap && recs.length ? `<p class="mute" style="margin-top:12px;max-width:80ch">${esc(gap)}</p>` : ''}</section>
<section class="sec"><div class="h"><h2>Todos los de la línea</h2><span class="mute">${list.length} resultados</span></div>${filterBar(f, ['line'])}<div class="cards">${list.map(card).join('')}</div>${list.length ? '' : empty('Sin resultados', 'Quita algún filtro.')}</section>`;
}
VIEWS.tecnico = () => lineView('tr');
VIEWS.empresariales = () => lineView('ge');
VIEWS.padres = () => lineView('pf');
VIEWS.colegios = () => lineView('co');

VIEWS.oportunidades = () => {
  const recs = recommend();
  const pot = active().filter(e => e.kind === 'potencial' && (sc(e).score || 0) >= 55 && (e.track?.stage || 'identificado') === 'identificado').sort((a, b) => adj(b) - adj(a));
  const low = active().filter(e => !recs.includes(e) && !isPast(e) && sc(e).prio !== 'hito');
  const reco = e => { const r = e.reco || {}; return `<details class="panel lc-${(e.lines || [])[0] || 'ci'}" style="border-left:4px solid var(--lc)"><summary style="cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;gap:10px;align-items:center"><b style="font-family:var(--disp);font-stretch:115%;font-size:22px;min-width:48px">${scoreTxt(sc(e))}</b><span style="flex:1 1 260px"><b>${esc(e.name)}</b><br><span class="mute" style="font-size:13.5px">${esc(e.start ? range(e) : 'Sin fecha')} · ${esc(RECO[r.type] || 'Evaluar')}</span></span>${prioChip(sc(e), e)}${lineChips(e)}</summary>
<dl class="kv" style="margin-top:14px"><dt>Por qué participar</dt><dd>${val(r.why || e.why)}</dd><dt>Público que impacta</dt><dd>${val(r.public)}</dd><dt>Objetivo</dt><dd>${val(r.objective)}</dd><dt>Recursos</dt><dd>${val(r.resources)}</dd><dt>Antes del evento</dt><dd>${(r.before || []).length ? `<ul class="list">${r.before.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : TBD}</dd><dt>Cómo medir</dt><dd>${val(r.measure)}</dd></dl><div class="acts" style="margin-top:12px"><button class="btn sm" data-act="open" data-id="${esc(e.id)}">Abrir ficha</button><button class="btn sm" data-act="follow" data-id="${esc(e.id)}">Pasar a evaluación</button></div></details>`; };
  return `<div class="head"><div><h1>Oportunidades</h1><p>Ranking de dónde debería estar Cesde, con recomendación accionable para cada una. «Datos insuficientes» significa que falta más del 25 % del peso de la calificación: el puntaje es provisional.</p></div></div>
<div class="grid">${recs.map(reco).join('') || empty('Sin oportunidades', 'Investiga eventos para alimentar el radar.')}</div>
<section class="sec"><div class="h"><h2>Lo que podríamos estar dejando pasar</h2></div><p class="mute" style="margin:-6px 0 14px;max-width:80ch">Oportunidades recurrentes con buen puntaje que aún no tienen anuncio para 2027 y nadie está gestionando. Se pierden si no se contacta al organizador con tiempo.</p><div class="cards">${pot.map(card).join('') || '<p class="mute">Nada pendiente aquí.</p>'}</div></section>
<section class="sec"><div class="h"><h2>Evaluados y no prioritarios</h2></div><div class="cards">${low.map(card).join('') || '<p class="mute">Ninguno.</p>'}</div></section>`;
};

VIEWS.seguimiento = () => {
  const cols = STAGES.map(([k, l]) => {
    const items = S.events.filter(e => (e.track?.stage || 'identificado') === k).sort((a, b) => rankVal(b) - rankVal(a));
    return `<div class="kcol" data-stage="${k}"><h3><span>${esc(l)}</span><span class="mute">${items.length}</span></h3>${items.map(e => { const t = e.track || {}, open = (t.tasks || []).filter(x => !x.done).length; return `<div class="kc lc-${(e.lines || [])[0] || 'ci'}" draggable="true" data-drag="${esc(e.id)}"><button class="t" data-act="opentrack" data-id="${esc(e.id)}">${esc(e.name)}</button><span class="m">${esc(e.start ? range(e) : 'Sin fecha')} · ${scoreTxt(sc(e))}/100</span><span class="m">${t.owner ? 'Responsable: ' + esc(t.owner) : 'Sin responsable'}${open ? ` · ${open} tarea${open > 1 ? 's' : ''}` : ''}</span>${t.nextStep ? `<span class="m">Próximo paso: ${esc(t.nextStep)}</span>` : ''}<select data-stagesel="${esc(e.id)}" aria-label="Mover a">${STAGES.map(([sk, sl]) => `<option value="${sk}" ${sk === k ? 'selected' : ''}>${esc(sl)}</option>`).join('')}</select></div>`; }).join('')}</div>`;
  }).join('');
  return `<div class="head"><div><h1>Seguimiento</h1><p>Arrastra las tarjetas entre columnas o usa el selector. Abre una tarjeta para asignar responsable, tareas, comentarios y decisiones.</p></div></div><div class="kanban">${cols}</div>`;
};

function alertCard(a, compact) {
  const ev = a.eventId ? byId(a.eventId) : null, src = url(a.sourceUrl);
  return `<div class="al ${esc(a.urgency)} ${a.status === 'resuelta' ? 'res' : ''}"><div class="u"></div><div><div class="chips" style="margin-bottom:6px"><span class="chip">${esc(ATYPE[a.type] || a.type || 'Alerta')}</span>${a.line ? lineChip(a.line) : ''}<span class="chip">Urgencia ${esc(a.urgency || 'media')}</span><span class="chip">${esc(ASTAT[a.status] || 'Nueva')}</span></div><h3>${esc(a.title)}</h3>
${compact ? `<p class="mute" style="font-size:13.5px;margin-top:4px">${esc(a.action || '')}</p>` : `<div class="g"><div><b>Qué ocurrió.</b> ${esc(a.what || '')}</div><div><b>Por qué importa.</b> ${esc(a.why || '')}</div><div><b>Acción a evaluar.</b> ${esc(a.action || '')}</div><div><b>Fuente.</b> ${src ? `<a href="${esc(src)}" target="_blank" rel="noopener">Abrir fuente</a>` : 'Por confirmar'}</div></div>`}
<div class="acts">${ev ? `<button class="btn sm" data-act="open" data-id="${esc(ev.id)}">Ver evento</button>` : ''}${compact ? '' : ['leida', 'seguimiento', 'resuelta'].map(s => `<button class="btn sm ${a.status === s ? 'pri' : 'ghost'}" data-act="alert" data-k="${esc(a.key || a.id)}" data-s="${s}">${esc(ASTAT[s])}</button>`).join('')}</div></div></div>`;
}
VIEWS.alertas = () => {
  const all = allAlerts(), v = S.ui.aview;
  const list = all.filter(a => v === 'todas' ? true : v === 'abiertas' ? ['nueva', 'seguimiento'].includes(a.status) : a.status === v);
  const segs = [['abiertas', 'Abiertas'], ['nueva', 'Nuevas'], ['seguimiento', 'En seguimiento'], ['leida', 'Leídas'], ['resuelta', 'Resueltas'], ['todas', 'Todas']];
  return `<div class="head"><div><h1>Alertas</h1><p>Se combinan las alertas que deja cada investigación con las que el radar calcula solo: cierres de inscripción a 14 días, eventos que empiezan en una semana y oportunidades prioritarias sin gestionar. No se repiten.</p></div></div>
<div class="calbar"><div class="seg">${segs.map(([k, l]) => `<button class="${v === k ? 'on' : ''}" data-act="aview" data-k="${k}">${esc(l)} <span class="dim">${all.filter(a => k === 'todas' ? true : k === 'abiertas' ? ['nueva', 'seguimiento'].includes(a.status) : a.status === k).length}</span></button>`).join('')}</div></div>
<div class="alerts">${list.map(a => alertCard(a)).join('') || empty('Sin alertas aquí', 'Todo al día en este filtro.')}</div>`;
};

VIEWS.personas = () => {
  const inputs = cfg().inputs || [];
  const ed = canEdit();
  const pcard = p => `<div class="panel lc-${esc(p.line)}" style="border-top:4px solid var(--lc)">
<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">${pflag(p)}<label class="range"><input type="checkbox" data-pp="provisional" data-pid="${esc(p.id)}" ${p.provisional === false ? 'checked' : ''} ${ed ? '' : 'disabled'}> Validado oficialmente</label></div>
<div class="field"><label for="pn-${esc(p.id)}">Nombre del segmento</label><input id="pn-${esc(p.id)}" data-pp="name" data-pid="${esc(p.id)}" value="${esc(p.name)}" ${ed ? '' : 'disabled'}></div>
<div class="field"><label for="pl-${esc(p.id)}">Línea</label><select id="pl-${esc(p.id)}" data-pp="line" data-pid="${esc(p.id)}" ${ed ? '' : 'disabled'}>${Object.entries(LINES).map(([k, v]) => `<option value="${k}" ${p.line === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
<details><summary style="cursor:pointer;font-weight:600;margin-bottom:10px">Perfil (${PFIELDS.length} campos)</summary>${PFIELDS.map(([k, l]) => `<div class="field"><label for="pf-${esc(p.id)}-${k}">${esc(l)}</label><textarea id="pf-${esc(p.id)}-${k}" data-pp="${k}" data-pid="${esc(p.id)}" ${ed ? '' : 'disabled'}>${esc(p[k] || '')}</textarea></div>`).join('')}</details>
<details open><summary style="cursor:pointer;font-weight:600;margin:6px 0 10px">Afinidad con tipos de evento (0–100)</summary>${Object.entries(CATS).filter(([k]) => k !== 'interno').map(([k, l]) => `<div class="edit"><span>${esc(l)}</span><input type="range" min="0" max="100" step="5" value="${num(p.aff?.[k]) ?? 0}" data-paff="${k}" data-pid="${esc(p.id)}" aria-label="Afinidad con ${esc(l)}" ${ed ? '' : 'disabled'}><b class="v" id="pa-${esc(p.id)}-${k}">${num(p.aff?.[k]) ?? 0}</b></div>`).join('')}</details>
${ed ? `<button class="btn sm ghost" data-act="delpersona" data-id="${esc(p.id)}" style="margin-top:10px">Eliminar perfil</button>` : ''}</div>`;
  return `<div class="head"><div><h1>Buyer personas</h1><p>${S.personas.some(p => p.basis) ? 'Técnico Regular usa los <b>cinco perfiles estratégicos de Cesde</b>: cuatro de estudiantes, con datos de la encuesta de percepción y decisión (oct. 2026, 2.945 respuestas), y el padre, madre o acudiente decisor. Cesde los define como perfiles orientadores, no segmentos estadísticos, así que siguen marcados como por validar. Grupos Empresariales y Colegios siguen con <b>criterios exploratorios</b>.' : 'No hay buyer personas oficiales cargados: estos perfiles son <b>criterios exploratorios por validar</b>, armados solo con lo que Cesde publica en su sitio.'} La afinidad de cada evento sale de aquí (en los perfiles de encuesta es una inferencia del radar a partir de la motivación), así que al ajustarla cambian los puntajes. No se guardan datos personales ni de menores de edad.</p></div>${ed ? '<button class="btn" data-act="addpersona">Agregar perfil</button>' : ''}</div>
<div class="panel" style="margin-bottom:18px"><h3 style="margin-bottom:10px">Insumos institucionales solicitados</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${inputs.map(i => `<label class="task ${i.status === 'recibido' ? 'done' : ''}"><input type="checkbox" data-input="${esc(i.id)}" ${i.status === 'recibido' ? 'checked' : ''} ${ed ? '' : 'disabled'}><span>${esc(i.label)}</span></label>`).join('')}</div><p class="mute" style="font-size:13.5px;margin-top:8px">Marca cada insumo cuando el equipo lo entregue. Con los buyer personas oficiales se reemplazan estos criterios.</p></div>
<div class="pgrid">${S.personas.map(pcard).join('')}</div>`;
};

VIEWS.fuentes = () => {
  const ed = canEdit();
  const row = s => `<div class="panel"><div class="row2"><div class="field"><label>Fuente</label><input data-src="name" data-sid="${esc(s.id)}" value="${esc(s.name)}" ${ed ? '' : 'disabled'}></div><div class="field"><label>Tipo</label><input data-src="type" data-sid="${esc(s.id)}" value="${esc(s.type || '')}" ${ed ? '' : 'disabled'}></div></div>
<div class="field"><label>Enlace</label><input data-src="url" data-sid="${esc(s.id)}" value="${esc(s.url || '')}" placeholder="https://" ${ed ? '' : 'disabled'}></div>
<div class="row2"><div class="field"><label>Fecha de consulta</label><input type="date" data-src="lastCheck" data-sid="${esc(s.id)}" value="${esc(s.lastCheck || '')}" ${ed ? '' : 'disabled'}></div><div class="field"><label>Disponibilidad</label><select data-src="availability" data-sid="${esc(s.id)}" ${ed ? '' : 'disabled'}>${AVAIL.map(a => `<option ${s.availability === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></div></div>
<div class="field"><label>Resultado</label><textarea data-src="result" data-sid="${esc(s.id)}" ${ed ? '' : 'disabled'}>${esc(s.result || '')}</textarea></div>
<div class="field"><label>Observaciones</label><textarea data-src="notes" data-sid="${esc(s.id)}" ${ed ? '' : 'disabled'}>${esc(s.notes || '')}</textarea></div>
<div class="acts">${url(s.url) ? `<a class="btn sm" href="${esc(url(s.url))}" target="_blank" rel="noopener">Abrir fuente</a>` : ''}${ed ? `<button class="btn sm" data-act="srctoday" data-id="${esc(s.id)}">Consultada hoy</button><button class="btn sm ghost" data-act="delsrc" data-id="${esc(s.id)}">Eliminar</button>` : ''}</div></div>`;
  const by = a => ({ disponible: 0, parcial: 1, 'no consultada directamente': 2, 'no disponible': 3, 'no consultada': 4 }[a] ?? 5);
  const list = [...S.sources].sort((a, b) => by(a.availability) - by(b.availability));
  const pend = list.filter(s => s.availability === 'no consultada').length;
  return `<div class="head"><div><h1>Fuentes</h1><p>${list.length} fuentes, ${pend} sin consultar todavía. Cada investigación debe actualizar fecha, resultado y disponibilidad. Se prioriza siempre información oficial y verificable.</p></div>${ed ? '<button class="btn" data-act="addsrc">Agregar fuente</button>' : ''}</div><div class="pgrid">${list.map(row).join('')}</div>`;
};

/* ============ informes ============ */
function report(kind) {
  const t = today(), L = [], H = [];
  const sec = (h, items) => { L.push(`## ${h}`, ...(items.length ? items.map(i => `- ${i}`) : ['- Sin elementos.']), ''); H.push(`<h3>${esc(h)}</h3>${items.length ? `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '<p>Sin elementos.</p>'}`); };
  const line = e => `${e.name}: ${e.start ? range(e) : 'sin fecha'}${e.muni ? ', ' + e.muni : ''} · ${scoreTxt(sc(e))}/100 (${PRIO[sc(e).prio]}) · ${VSTAT[vstat(e)] || ''}`;
  let title = '';
  const act = active();
  if (kind === 'semanal') {
    const end = addD(t, 7); title = `Agenda semanal: ${fds(iso(t))} – ${fd(iso(end))}`;
    sec('Próximos eventos (7 días)', act.filter(e => e.start && pd(e.start) <= end && (pd(e.end) || pd(e.start)) >= t).sort((a, b) => pd(a.start) - pd(b.start)).map(line));
    sec('Oportunidades prioritarias', recommend().slice(0, 5).map(line));
    sec('Inscripciones por vencer (21 días)', act.filter(e => e.deadline && days(t, pd(e.deadline)) >= 0 && days(t, pd(e.deadline)) <= 21).map(e => `${e.name}: cierre ${fd(e.deadline)}`));
    sec('Acciones recomendadas', recommend().slice(0, 5).map(e => `${e.name}: ${RECO[e.reco?.type] || 'Evaluar'}. ${e.reco?.before?.[0] || e.next?.[0] || ''}`));
  } else if (kind === 'mensual') {
    const m0 = new Date(t.getFullYear(), t.getMonth(), 1), m1 = new Date(t.getFullYear(), t.getMonth() + 1, 0); title = `Calendario mensual: ${MESL[t.getMonth()]} ${t.getFullYear()}`;
    const inM = act.filter(e => e.start && pd(e.start) <= m1 && (pd(e.end) || pd(e.start)) >= m0).sort((a, b) => pd(a.start) - pd(b.start));
    sec('Eventos del mes', inM.map(line));
    sec('Participación confirmada', inM.filter(e => ['confirmado', 'ejecutado'].includes(e.track?.stage)).map(line));
    sec('Oportunidades destacadas', recommend().slice(0, 5).map(line));
    sec('Distribución por línea estratégica', Object.entries(LINES).map(([k, v]) => `${v}: ${inM.filter(e => (e.lines || []).includes(k)).length}`));
    sec('Prioridades del mes', inM.filter(e => ['crit', 'alta', 'media'].includes(sc(e).prio)).map(e => `${e.name}: ${PRIO[sc(e).prio]}`));
  } else if (kind === 'oportunidades') {
    title = 'Informe de oportunidades';
    for (const [k, v] of Object.entries(LINES)) sec(`Mejores oportunidades: ${v}`, recommend(act.filter(e => (e.lines || []).includes(k))).slice(0, 4).map(e => `${line(e)}. ${RECO[e.reco?.type] || ''}: ${e.reco?.why || e.why || ''}`));
  } else if (kind === 'resultados') {
    title = 'Resultados por tipo de evento';
    const R = resultsBy();
    sec('Comparativo por tipo', R.map(x => `${TYPES[x.k][1]}: ${x.n} evento(s), ${x.asis} personas atendidas, ${x.leads} leads, ${x.mat} matrículas, costo ${cop(x.cost)}, costo por lead ${cop(x.cpl)}, costo por matrícula ${cop(x.cpm)}`));
    sec('Detalle por evento', R.flatMap(x => x.L.map(e => { const r = e.track.results; return `${e.name} (${TYPES[x.k][0]}): ${r.leads ?? 'sin dato'} leads, ${r.matriculas ?? 'sin dato'} matrículas, costo ${cop(r.costo)}${r.notas ? '. ' + r.notas : ''}`; })));
    if (!R.length) sec('Cómo empezar', ['Cuando un evento pase a «Ejecutado», abre su ficha → Seguimiento → «Resultados del evento» y registra leads, matrículas y costo.']);
  } else {
    title = 'Informe de gestión';
    sec('Embudo de seguimiento', STAGES.map(([k, l]) => `${l}: ${S.events.filter(e => (e.track?.stage || 'identificado') === k).length}`));
    for (const [k, l] of STAGES.slice(1)) { const it = S.events.filter(e => e.track?.stage === k); if (it.length) sec(l, it.map(e => `${e.name}${e.track?.owner ? ' · ' + e.track.owner : ''}${e.track?.nextStep ? ' · Próximo paso: ' + e.track.nextStep : ''}`)); }
  }
  const head = `Generado el ${fd(iso(t))} desde CESDE EVENT RADAR. Datos con fuente registrada; los marcados «Por confirmar» o «Potencial» no son eventos confirmados.`;
  return { title, md: `# ${title}\n\n${head}\n\n${L.join('\n')}`, html: `<h2>${esc(title)}</h2><p>${esc(head)}</p>${H.join('')}` };
}
VIEWS.informes = () => {
  const k = S.ui.rep, r = report(k);
  return `<div class="head"><div><h1>Informes</h1><p>Se generan con los datos actuales del radar. Cópialos, descárgalos o créalos como borrador en Outlook.</p></div></div>
<div class="calbar"><div class="seg">${[['semanal', 'Agenda semanal'], ['mensual', 'Calendario mensual'], ['oportunidades', 'Oportunidades'], ['gestion', 'Gestión'], ['resultados', 'Resultados']].map(([a, b]) => `<button class="${k === a ? 'on' : ''}" data-act="rep" data-k="${a}">${b}</button>`).join('')}</div><span style="flex:1"></span><button class="btn sm" data-act="repcopy">Copiar texto</button>${S.dl ? '<button class="btn sm" data-act="repdl">Descargar .md</button>' : ''}${S.mcp ? '<button class="btn sm" data-act="repmail">Borrador en Outlook</button>' : ''}</div>
<div class="report">${r.html}</div>`;
};

/* ============ configuración ============ */
VIEWS.configuracion = () => {
  const w = W(), tot = Object.values(w).reduce((a, b) => a + (+b || 0), 0), ed = canEdit(), c = cfg();
  const last = [...S.runs].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const st = (ok, t) => `<span class="chip" style="color:${ok === true ? 'var(--ok)' : ok === false ? 'var(--bad)' : 'var(--warn)'}">${esc(t)}</span>`;
  return `<div class="head"><div><h1>Configuración</h1><p>Pesos de la calificación, alcance geográfico, equipo, automatización e integraciones. Todo se guarda en la base compartida.</p></div></div>
<div class="two">
<div class="panel"><h2 style="margin-bottom:6px">Pesos de la calificación</h2><p class="mute" style="font-size:14px;margin-bottom:12px">Puntaje de 0 a 100 = promedio ponderado de los criterios con dato. Si falta más del 25 % del peso, la prioridad queda en «Datos insuficientes» en lugar de inventar un valor. Afinidad sale de los buyer personas; pertinencia geográfica, del listado de municipios; oportunidad temporal, de la fecha (mejor entre 3 y 8 semanas antes).</p>
${CRIT.map(([k, l]) => `<div class="edit"><span>${esc(l)}</span><input type="range" min="0" max="60" step="1" value="${w[k]}" data-w="${k}" aria-label="Peso de ${esc(l)}" ${ed ? '' : 'disabled'}><b class="v" id="w-${k}">${w[k]} %</b></div>`).join('')}
<div class="wsum" style="margin-top:10px">Total: <b class="${tot === 100 ? 'ok' : 'bad'}" id="wtot">${tot} %</b>${ed ? '<span style="flex:1"></span><button class="btn sm" data-act="wnorm">Normalizar a 100</button><button class="btn sm ghost" data-act="wreset">Restaurar</button>' : ''}</div>
<h3 style="margin-top:18px">Clasificación</h3><p class="mute" style="font-size:14px">90–100 crítica · 75–89 alta · 60–74 media · 40–59 baja · 0–39 no prioritario.</p></div>
<div class="panel"><h2 style="margin-bottom:10px">Alcance geográfico</h2><div class="chips">${(c.municipios || []).map((m, i) => `<span class="chip">${esc(m)}${ed ? ` <button class="btn sm ghost" style="min-height:22px;padding:0 4px" data-act="delmuni" data-i="${i}" aria-label="Quitar ${esc(m)}">×</button>` : ''}</span>`).join('')}</div>${ed ? '<div class="inl" style="margin-top:10px"><input id="newMuni" placeholder="Agregar municipio o zona"><button class="btn sm" data-act="addmuni">Agregar</button></div>' : ''}
<h2 style="margin:20px 0 10px">Equipo responsable</h2><div class="chips">${(c.team || []).map((m, i) => `<span class="chip">${esc(m)}${ed ? ` <button class="btn sm ghost" style="min-height:22px;padding:0 4px" data-act="delteam" data-i="${i}" aria-label="Quitar">×</button>` : ''}</span>`).join('')}</div>${ed ? '<div class="inl" style="margin-top:10px"><input id="newTeam" placeholder="Equipo o rol (sin datos personales)"><button class="btn sm" data-act="addteam">Agregar</button></div>' : ''}</div>
</div>
<section class="sec"><h2 style="margin-bottom:12px">Automatización e integraciones: estado real</h2><div class="scroll"><table><thead><tr><th>Componente</th><th>Estado</th><th>Detalle</th></tr></thead><tbody>
<tr><td>Base compartida del equipo</td><td>${st(S.mode === 'db', S.mode === 'db' ? 'Conectada' : S.mode === 'local' ? 'Solo este navegador' : S.mode === 'empty' ? 'Vacía' : 'Conectando')}</td><td>Eventos, seguimiento, alertas, fuentes, personas y configuración se guardan para todo el equipo.</td></tr>
<tr><td>Investigación programada</td><td>${st(c.triggerId ? null : false, c.triggerId ? 'Tarea creada' : 'No configurada')}</td><td>${c.triggerId ? `${esc(c.automation?.schedule || '')} Cada ejecución investiga en una sesión nueva de Claude. Si esa sesión puede escribir en esta base, los resultados aparecen solos; si no, deja un JSON que se importa desde «Investigar eventos». Recibes aviso en el teléfono al terminar. <button class="btn sm" data-act="checktrigger">Ver estado</button>` : 'Sin tarea programada.'}<div id="trigOut" class="mute" style="font-size:13px;margin-top:6px"></div></td></tr>
<tr><td>Botón «Investigar eventos»</td><td>${st(S.mcp && c.triggerId ? true : null, S.mcp && c.triggerId ? 'Puede lanzar la tarea' : 'Manual')}</td><td>Lanza la tarea programada a demanda (conector Claude Code Remote) o da el prompt para pedirlo en el chat e importar el JSON.</td></tr>
<tr><td>Asistente</td><td>${st(S.sample ? true : null, S.sample ? 'Claude disponible' : 'Reglas locales')}</td><td>Responde con los datos del radar mediante herramientas; sin Claude usa reglas fijas.</td></tr>
<tr><td>Outlook (Microsoft 365)</td><td>${st(S.mcp ? null : false, S.mcp ? 'Vía tu conector' : 'No disponible en esta vista')}</td><td>Crear el evento en tu calendario y crear borradores de correo para compartir oportunidades. No envía correos solo.</td></tr>
<tr><td>Exportar agenda (.ics)</td><td>${st(S.dl ? true : null, S.dl ? 'Disponible' : 'Copiar texto')}</td><td>Archivo de calendario con los eventos aprobados o confirmados, importable en Outlook o Google Calendar.</td></tr>
<tr><td>Teams y SharePoint</td><td>${st(false, 'No implementado')}</td><td>No se conectaron. Se puede compartir el enlace del artefacto en Teams manualmente.</td></tr>
<tr><td>Recordatorios automáticos por correo</td><td>${st(false, 'No implementado')}</td><td>El radar genera alertas internas; no envía recordatorios por correo.</td></tr>
</tbody></table></div>
<h3 style="margin-top:18px">Historial de investigaciones</h3><div class="log" style="margin-top:8px">${last.map(r => `<div class="it"><b>${esc(fd(r.date) || r.date)}</b> · ${esc(r.kind || '')} · ${esc(r.summary || '')}<small>${esc(r.by || '')}${r.found != null ? ` · ${r.found} encontrados, ${r.new || 0} nuevos, ${r.changed || 0} con cambios` : ''}</small></div>`).join('') || '<p class="mute">Sin registros.</p>'}</div></section>
<section class="sec"><h2 style="margin-bottom:12px">Datos</h2><div class="acts">${ed ? '<button class="btn" data-act="importopen">Importar resultados (JSON)</button>' : ''}<button class="btn" data-act="export">Exportar todo (JSON)</button><button class="btn" data-act="ics">Exportar agenda (.ics)</button></div></section>`;
};

/* ============ ficha de detalle ============ */
function renderDrawer() {
  const d = $('#drawer'), id = S.ui.detail, e = id && byId(id);
  if (!e) { d.classList.remove('on'); d.innerHTML = ''; syncScrim(); return; }
  const s = sc(e), tab = S.ui.tab, ed = canEdit(), src = url(e.verify?.sourceUrl), link = url(e.link), reg = url(e.regLink);
  const tabs = [['resumen', 'Resumen'], ['analisis', 'Análisis'], ['seguimiento', 'Seguimiento'], ['verificacion', 'Verificación']];
  let body = '';
  if (tab === 'resumen') {
    body = `<p>${esc(e.desc || '')}</p>
${regBlock(e)}
<div class="blk"><h3>Información general</h3><dl class="kv"><dt>Categoría</dt><dd>${val(CATS[e.cat])}</dd><dt>Organizador</dt><dd>${val(e.org)}</dd><dt>Fechas</dt><dd>${e.start ? esc(range(e)) : e.expectedMonth ? `${TBD} · esperado en ${esc(expLabel(e))}${e.expectedLabel ? '' : ' (según ediciones anteriores)'}` : TBD}</dd><dt>Horario</dt><dd>${val(e.time)}</dd><dt>Municipio</dt><dd>${val(e.muni)}</dd><dt>Ubicación</dt><dd>${val(e.place)}</dd><dt>Modalidad</dt><dd>${val(e.mode)}</dd><dt>Enlace oficial</dt><dd>${link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(short(link.replace('https://', ''), 48))}</a>` : TBD}</dd><dt>Imagen</dt><dd class="dim">Las imágenes externas no se cargan aquí; la portada es generada por categoría.</dd></dl></div>
<div class="blk"><h3>Información comercial</h3><dl class="kv"><dt>Público objetivo</dt><dd>${val(e.audience)}</dd><dt>Línea estratégica</dt><dd><div class="chips">${lineChips(e)}</div></dd><dt>Buyer persona compatible</dt><dd>${s.aff.p ? esc(s.aff.p.name) + (s.aff.p.provisional !== false ? (s.aff.p.basis ? ` <span class="dim">(${esc(s.aff.p.basisLabel || 'Insumo de Cesde')}, por validar)</span>` : ' <span class="dim">(exploratorio)</span>') : '') : TBD}</dd>${s.aff.p?.mensaje ? `<dt>Mensaje clave</dt><dd>«${esc(s.aff.p.mensaje)}»</dd>` : ''}${s.aff.p?.pregunta ? `<dt>Pregunta para abrir conversación</dt><dd>«${esc(s.aff.p.pregunta)}»</dd>` : ''}<dt>Nivel de afinidad</dt><dd>${s.aff.v === null ? TBD : s.aff.v + ' / 100'}</dd><dt>Potencial de captación</dt><dd>${num(e.scores?.captacion) === null ? TBD : e.scores.captacion + ' / 100'}</dd><dt>Potencial de posicionamiento</dt><dd>${num(e.scores?.estrategica) === null ? TBD : e.scores.estrategica + ' / 100'}</dd><dt>Potencial de relacionamiento</dt><dd>${val(e.relacionamiento)}</dd><dt>Asistencia estimada</dt><dd>${val(e.attendance)}</dd><dt>Costo de participación</dt><dd>${val(e.cost)}</dd><dt>Fecha límite de inscripción</dt><dd>${e.deadline ? esc(fd(e.deadline)) : TBD}</dd><dt>Inscripción</dt><dd>${reg ? `<a href="${esc(reg)}" target="_blank" rel="noopener">${esc(e.regLabel || 'Formulario oficial')}</a>` : e.regNote ? esc(e.regNote) : TBD}</dd><dt>Contacto del organizador</dt><dd>${val(e.contact)}</dd></dl></div>`;
  } else if (tab === 'analisis') {
    const w = W();
    const bars = CRIT.map(([k, l]) => { const v = s.parts[k], src2 = k === 'afinidad' ? (s.aff.src === 'manual' ? 'manual' : s.aff.src === 'persona' ? 'buyer persona' : 'sin dato') : k === 'geografica' || k === 'temporal' ? 'calculado' : v === null ? 'sin dato' : 'evaluado'; return `<div class="bar ${v === null ? 'na' : ''}"><span>${esc(l)} <span class="dim">(${w[k]} %, ${src2})</span></span><span class="tr"><i style="width:${v || 0}%;background:${v === null ? 'transparent' : 'var(--acc)'}"></i></span><span class="v">${v === null ? 'sin dato' : v}</span></div>`; }).join('');
    const r = e.reco || {}, co = { alta: 'Alta', media: 'Media', baja: 'Baja' }[e.verify?.confidence] || 'Por confirmar';
    const editRow = (k, l) => { const v = num(e.scores?.[k]); return `<div class="edit"><span>${esc(l)}</span><input type="range" min="0" max="100" step="5" value="${v ?? 50}" data-sc="${k}" ${v === null ? 'style="opacity:.4"' : ''} aria-label="${esc(l)}" ${ed ? '' : 'disabled'}><label class="range"><input type="checkbox" data-scn="${k}" ${v === null ? 'checked' : ''} ${ed ? '' : 'disabled'}>sin dato</label></div>`; };
    body = `<div class="meters"><div class="meter"><b>${scoreTxt(s)}</b><span>Puntaje de oportunidad</span></div><div class="meter"><b>${s.aff.v ?? '—'}</b><span>Afinidad</span></div><div class="meter"><b>${s.parts.estrategica ?? '—'}</b><span>Relevancia estratégica</span></div><div class="meter"><b>${s.parts.viabilidad ?? '—'}</b><span>Viabilidad</span></div><div class="meter"><b style="font-size:15px">${esc(PRIO[s.prio].replace('Prioridad ', ''))}</b><span>Prioridad</span></div><div class="meter"><b style="font-size:15px">${esc(co)}</b><span>Confianza del dato</span></div></div>
<p class="mute" style="font-size:13.5px;margin-top:10px">Relevancia mide qué tanto le sirve a la estrategia de Cesde; afinidad, qué tanto encaja con el buyer persona; viabilidad, qué tan fácil es participar; prioridad combina todo; confianza dice qué tan verificado está el dato. Cobertura de datos: ${Math.round(s.cov * 100)} % del peso.</p>
<div class="blk"><h3>Cómo se compone</h3>${bars}</div>
${(() => { const h = resultsBy().find(x => x.k === typeOf(e)); return h ? `<div class="blk"><h3>Resultados de eventos parecidos</h3><p>En ${h.n} evento${h.n === 1 ? '' : 's'} de tipo «${esc(TYPES[typeOf(e)][1])}» ya ejecutado${h.n === 1 ? '' : 's'}: ${h.leads} leads, ${h.mat} matrículas, costo por lead ${esc(cop(h.cpl))}. Datos registrados por el equipo.</p></div>` : ''; })()}
${ed ? `<details class="blk"><summary style="cursor:pointer;font-weight:700">Ajustar evaluación</summary><div style="margin-top:10px">${editRow('captacion', 'Captación')}${editRow('estrategica', 'Relevancia')}${editRow('audiencia', 'Audiencia')}${editRow('viabilidad', 'Viabilidad')}<div class="edit"><span>Afinidad manual</span><input type="range" min="0" max="100" step="5" value="${num(e.scores?.afinidad) ?? 50}" data-sc="afinidad" ${num(e.scores?.afinidad) === null ? 'style="opacity:.4"' : ''} aria-label="Afinidad manual"><label class="range"><input type="checkbox" data-scn="afinidad" ${num(e.scores?.afinidad) === null ? 'checked' : ''}>usar personas</label></div></div></details>` : ''}
<div class="blk"><h3>Justificación</h3><p>${val(e.why)}</p></div>
<div class="blk"><h3>Beneficios y barreras</h3><dl class="kv"><dt>Beneficios</dt><dd>${(e.benefits || []).length ? `<ul class="list">${e.benefits.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : TBD}</dd><dt>Barreras</dt><dd>${(e.barriers || []).length ? `<ul class="list">${e.barriers.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : TBD}</dd></dl></div>
<div class="blk"><h3>Recomendación: ${esc(RECO[r.type] || 'Por definir')}</h3><dl class="kv"><dt>Por qué</dt><dd>${val(r.why)}</dd><dt>Público</dt><dd>${val(r.public)}</dd><dt>Objetivo</dt><dd>${val(r.objective)}</dd><dt>Recursos</dt><dd>${val(r.resources)}</dd><dt>Antes del evento</dt><dd>${(r.before || []).length ? `<ul class="list">${r.before.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : TBD}</dd><dt>Medición</dt><dd>${val(r.measure)}</dd><dt>Próximos pasos</dt><dd>${(e.next || []).length ? `<ul class="list">${e.next.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : TBD}</dd></dl></div>
<div class="blk"><h3>Propuesta de activación con Claude</h3>${S.sample ? `<button class="btn sm" data-act="claudeact" data-id="${esc(e.id)}">Pedir propuesta</button>` : '<p class="mute">Claude no está disponible en esta vista.</p>'}<div id="claudeOut" class="mute" style="white-space:pre-wrap;margin-top:10px">${esc(S.ui.claudeOut[e.id] || '')}</div></div>`;
  } else if (tab === 'seguimiento') {
    const t = e.track || {};
    body = `<div class="row2"><div class="field"><label for="tStage">Estado</label><select id="tStage" data-ed="stage" ${ed ? '' : 'disabled'}>${STAGES.map(([k, l]) => `<option value="${k}" ${(t.stage || 'identificado') === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="tOwner">Responsable</label><input id="tOwner" list="teamList" data-ed="owner" value="${esc(t.owner || '')}" placeholder="Equipo o rol" ${ed ? '' : 'disabled'}><datalist id="teamList">${(cfg().team || []).map(x => `<option value="${esc(x)}">`).join('')}</datalist></div></div>
<div class="row2"><div class="field"><label for="tFollow">Fecha de seguimiento</label><input id="tFollow" type="date" data-ed="followUp" value="${esc(t.followUp || '')}" ${ed ? '' : 'disabled'}></div><div class="field"><label for="tNext">Próximo paso</label><input id="tNext" data-ed="nextStep" value="${esc(t.nextStep || '')}" ${ed ? '' : 'disabled'}></div></div>
<div class="blk"><h3>Resultados del evento</h3><p class="mute" style="font-size:13.5px;margin-bottom:8px">Llénalo cuando el evento pase a «Ejecutado». Con esto el informe de resultados compara qué tipo de evento rinde más.</p><div class="row2">${[['asistentes', 'Personas atendidas'], ['leads', 'Leads (datos de contacto)'], ['matriculas', 'Matrículas atribuidas'], ['costo', 'Costo total (COP)']].map(([k, l]) => `<div class="field"><label for="r-${k}">${l}</label><input id="r-${k}" type="number" min="0" step="1" inputmode="numeric" data-res="${k}" value="${esc(t.results?.[k] ?? '')}" ${ed ? '' : 'disabled'}></div>`).join('')}</div><div class="field"><label for="r-notas">Aprendizajes</label><input id="r-notas" data-res="notas" value="${esc(t.results?.notas || '')}" placeholder="Qué funcionó y qué no" ${ed ? '' : 'disabled'}></div></div>
<div class="blk"><h3>Tareas</h3>${(t.tasks || []).map((x, i) => `<label class="task ${x.done ? 'done' : ''}"><input type="checkbox" data-task="${i}" ${x.done ? 'checked' : ''} ${ed ? '' : 'disabled'}><span>${esc(x.text)}</span></label>`).join('') || '<p class="mute">Sin tareas.</p>'}${ed ? '<div class="inl" style="margin-top:8px"><input id="newTask" placeholder="Nueva tarea"><button class="btn sm" data-act="addtask">Agregar</button></div>' : ''}</div>
<div class="blk"><h3>Decisiones</h3><div class="log">${(t.decisions || []).map(x => `<div class="it">${esc(x.text)}<small>${esc(x.at)} · <span data-uid="${esc(x.by || '')}"></span></small></div>`).join('') || '<p class="mute">Sin decisiones registradas.</p>'}</div>${ed ? '<div class="inl" style="margin-top:8px"><input id="newDec" placeholder="Registrar decisión"><button class="btn sm" data-act="adddec">Registrar</button></div>' : ''}</div>
<div class="blk"><h3>Comentarios</h3><div class="log">${(t.comments || []).map(x => `<div class="it">${esc(x.text)}<small>${esc(x.at)} · <span data-uid="${esc(x.by || '')}"></span></small></div>`).join('') || '<p class="mute">Sin comentarios.</p>'}</div>${ed ? '<div class="inl" style="margin-top:8px"><input id="newCom" placeholder="Escribe un comentario"><button class="btn sm" data-act="addcom">Comentar</button></div>' : ''}</div>
<div class="blk"><h3>Historial</h3><div class="log">${(t.history || []).map(x => `<div class="it">${esc(x.text)}<small>${esc(x.at)} · <span data-uid="${esc(x.by || '')}"></span></small></div>`).join('') || '<p class="mute">Sin movimientos.</p>'}</div></div>`;
  } else {
    const v = e.verify || {};
    body = `<dl class="kv"><dt>Fuente original</dt><dd>${val(v.source)}</dd><dt>Enlace de la fuente</dt><dd>${src ? `<a href="${esc(src)}" target="_blank" rel="noopener">${esc(short(src.replace('https://', ''), 50))}</a>` : TBD}</dd><dt>Fecha de publicación</dt><dd>${v.published ? esc(fd(v.published) || v.published) : TBD}</dd><dt>Fecha de detección</dt><dd>${v.detected ? esc(fd(v.detected)) : TBD}</dd><dt>Última verificación</dt><dd>${v.verified ? esc(fd(v.verified)) : TBD}</dd><dt>Tipo de fuente</dt><dd>${srcType(e) === 'oficial' ? '<b style="color:var(--ok)">Oficial</b>: página de la institución u organizador' : '<b style="color:var(--warn)">Secundaria</b>: medio de comunicación. Falta confirmar el dato en la página de la institución; mientras tanto no cuenta como confirmado.'}</dd><dt>Estado de confirmación</dt><dd>${val(VSTAT[vstat(e)])}</dd><dt>Nivel de confianza</dt><dd><span class="conf ${esc(v.confidence)}">${val({ alta: 'Alta', media: 'Media', baja: 'Baja' }[v.confidence])}</span></dd></dl>
<p class="mute" style="font-size:13.5px;margin-top:12px">Confirmado: lo publica el organizador o una entidad oficial. Por confirmar: aparece en medios o agregadores, o hay datos en conflicto. Potencial: ocurrió en años anteriores, pero no hay anuncio para esta edición.</p>
${ed ? `<div class="acts" style="margin-top:12px"><button class="btn sm" data-act="verify" data-id="${esc(e.id)}">Marcar verificado hoy</button></div>` : ''}`;
  }
  d.innerHTML = `<div class="dhead"><div class="row"><div class="chips">${kindChip(e)}${prioChip(s, e)}${lineChips(e)}</div><button class="ib" data-act="close" aria-label="Cerrar">${ICON.x}</button></div>
<h2>${esc(e.name)}</h2><p class="mute">${esc(e.start ? range(e) : 'Fecha por confirmar')} · ${esc(e.muni || 'Municipio por confirmar')} · ${esc(e.org || 'Organizador por confirmar')} · <b style="color:var(--ink)">${scoreTxt(s)}/100</b></p>
<div class="acts">${src ? `<a class="btn sm" href="${esc(src)}" target="_blank" rel="noopener">Fuente</a>` : ''}<button class="btn sm ${e.fav ? 'pri' : ''}" data-act="fav" data-id="${esc(e.id)}">${e.fav ? 'En favoritos' : 'Favorito'}</button>${S.mcp && e.start ? `<button class="btn sm" data-act="outlook" data-id="${esc(e.id)}">Agregar a Outlook</button>` : ''}${S.mcp ? `<button class="btn sm" data-act="share" data-id="${esc(e.id)}">Compartir por correo</button>` : `<button class="btn sm" data-act="sharecopy" data-id="${esc(e.id)}">Copiar resumen</button>`}<button class="btn sm ghost" data-act="discard" data-id="${esc(e.id)}">${e.discarded ? 'Recuperar' : 'Descartar'}</button></div>
<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-act="tab" data-k="${k}">${esc(l)}</button>`).join('')}</div></div>
<div class="dbody">${body}</div>`;
  d.classList.add('on'); syncScrim();
}
function syncScrim() { $('#scrim').classList.toggle('on', !!S.ui.detail || $('#chat').classList.contains('on')); }
function fillNames() {
  const els = $$('[data-uid]'); if (!els.length) return;
  const ids = [...new Set(els.map(x => x.dataset.uid).filter(Boolean))];
  const paint = () => els.forEach(x => { const id = x.dataset.uid; x.textContent = !id ? 'Equipo' : id === S.me ? 'Tú' : (S.names[id] || 'Miembro del equipo'); });
  paint();
  const miss = ids.filter(i => !(i in S.names) && i !== S.me);
  if (miss.length && S.user?.profiles) S.user.profiles(miss).then(ps => { for (const i of miss) S.names[i] = ps?.[i]?.name || 'Miembro del equipo'; paint(); }).catch(() => { });
}

/* ============ comparación ============ */
function renderCmp() {
  const b = $('#cmpbar'), n = S.ui.cmp.length;
  b.classList.toggle('on', n > 0);
  b.innerHTML = n ? `<span>${n} para comparar</span><button class="btn sm pri" data-act="cmpopen" ${n < 2 ? 'disabled' : ''}>Comparar</button><button class="btn sm ghost" data-act="cmpclear">Limpiar</button>` : '';
}
function cmpModal() {
  const es = S.ui.cmp.map(byId).filter(Boolean);
  const rows = [['Fecha', e => e.start ? range(e) : 'Por confirmar'], ['Municipio', e => e.muni || 'Por confirmar'], ['Organizador', e => e.org || 'Por confirmar'], ['Líneas', e => (e.lines || []).map(l => LINES[l]).join(', ')], ['Puntaje', e => scoreTxt(sc(e))], ['Prioridad', e => PRIO[sc(e).prio]], ...CRIT.map(([k, l]) => [l, e => { const v = sc(e).parts[k]; return v === null ? 'sin dato' : String(v); }]), ['Confirmación', e => VSTAT[vstat(e)] || ''], ['Confianza', e => e.verify?.confidence || 'Por confirmar'], ['Costo', e => e.cost || 'Por confirmar'], ['Recomendación', e => RECO[e.reco?.type] || 'Por definir']];
  modal(`<h2 style="margin-bottom:14px">Comparación</h2><div class="scroll"><table><thead><tr><th></th>${es.map(e => `<th>${esc(e.name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([l, f]) => `<tr><th>${esc(l)}</th>${es.map(e => `<td>${esc(f(e))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
}

/* ============ modal y toast ============ */
function modal(html) { $('#mbox').innerHTML = `<button class="ib x" data-act="mclose" aria-label="Cerrar">${ICON.x}</button>${html}`; $('#modal').classList.add('on'); }
function mclose() { $('#modal').classList.remove('on'); $('#mbox').innerHTML = ''; }
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3800); }
async function copy(text) { try { await navigator.clipboard.writeText(text); toast('Copiado.'); } catch (e) { modal(`<h2>Copiar</h2><p class="mute" style="margin:8px 0">Selecciona el texto y cópialo.</p><pre class="code">${esc(text)}</pre>`); } }
async function save(filename, data) {
  if (!S.dl) { copy(data); return; }
  try { await S.dl.save({ filename, data }); toast('Archivo listo.'); }
  catch (err) { if (err?.code === 'declined') return; if (['unavailable', 'host_unavailable', 'not_granted', 'capability_disabled'].includes(err?.code)) copy(data); else toast('No se pudo descargar (' + (err?.code || 'error') + ').'); }
}

/* ============ investigación ============ */
function researchPrompt() {
  const m = cfg().municipios || [];
  return `Actúa como el agente de investigación de CESDE EVENT RADAR. Hoy es ${iso(today())} (zona America/Bogota).
1. Busca eventos de los próximos 90 días en ${m.join(', ')} relevantes para Cesde: ferias educativas y universitarias, ferias de colegios (como Campus U), fechas de exámenes y resultados de admisión de universidades públicas (UdeA, UNAL, ITM, Pascual Bravo, Colmayor, TdeA) para volanteo, festivales juveniles y de cultura pop (Comic Con, Medayoung, Biz Fest), eventos masivos de presencia de marca donde se concentran jóvenes o familias (Feria de las Flores, Fiesta del Libro, Altavoz, fiestas municipales, F-AIR, Colombiamoda, Gamers MED), olimpiadas escolares, días de la familia y escuelas de padres, festivales y jornadas de empleo (como Empleo Fest), eventos de Comfama, alcaldías, Gobernación, Cámara de Comercio, SENA, Servicio Público de Empleo, Plaza Mayor, Ruta N, fundaciones y medios locales.
2. Solo incluye eventos con fuente verificable (URL https). No inventes fechas, enlaces, organizadores, costos ni aforos: usa null si no existe el dato.
3. Marca verify.status como "confirmado" (fuente oficial), "por-confirmar" (medios o agregadores) o "potencial" (edición anterior sin anuncio).
Para cada evento busca el enlace oficial de inscripción (de expositores o aliados si Cesde participaría con stand; de asistentes si es para invitar público) y ponlo en regLink con regLabel. Si no hay formulario, explica en regNote cómo inscribirse o a quién contactar. Nunca inventes enlaces.
4. Califica captacion, estrategica, audiencia y viabilidad de 0 a 100 solo si tienes base; si no, null.
5. Devuelve SOLO un JSON con esta forma:
{"run":{"kind":"investigación","summary":"..."},"events":[{"id":"slug-unico","kind":"evento|hito|potencial","name":"","desc":"","cat":"feria-educativa|feria-colegios|empleo|padres-familia|ciudad-cultura|empresarial-sector|tecnologia-emprendimiento|convocatoria|admision|juvenil|presencia-marca","expectedMonth":"YYYY-MM si no hay fecha confirmada","expectedLabel":null,"lines":["tr|ge|pf|co|ci"],"org":null,"start":"YYYY-MM-DD","end":"YYYY-MM-DD","time":null,"muni":"","place":null,"mode":"Presencial","link":"https://...","regLink":"https://... (formulario oficial de inscripción de expositores o asistentes, solo si existe)","regLabel":"Inscripción de expositores | Registro de asistentes","regNote":"cómo inscribirse si no hay formulario (a quién contactar, cuándo abre)","cost":null,"deadline":null,"audience":null,"attendance":null,"contact":null,"scores":{"captacion":null,"estrategica":null,"audiencia":null,"viabilidad":null},"why":"","benefits":[],"barriers":[],"reco":{"type":"stand|activacion|orientacion|institucional|alianza|comercial|padres|empresarial|volanteo|no-admitidos|monitorear|no-priorizar","why":"","public":"","objective":"","resources":"","before":[],"measure":""},"next":[],"verify":{"source":"","sourceUrl":"https://...","published":null,"status":"confirmado","confidence":"alta|media|baja"}}],"sources":[{"id":"","name":"","url":"","lastCheck":"YYYY-MM-DD","result":"","availability":"disponible|parcial|no disponible"}]}
Si un evento ya existe con otra fecha o lugar, devuélvelo con el mismo id y los datos nuevos: el radar detecta el cambio y crea la alerta.`;
}
function researchModal() {
  const c = cfg(), last = [...S.runs].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
  const canFire = S.mcp && c.triggerId;
  modal(`<h2>Investigar eventos</h2><p class="mute" style="margin-top:6px">Última investigación: ${last ? `<b style="color:var(--ink)">${esc(fd(last.date) || last.date)}</b> · ${esc(last.summary || '')}` : 'ninguna'}.</p>
<p class="mute" style="margin-top:8px">Esta página no puede navegar la web por sí sola. La investigación la hace Claude: en una tarea programada que escribe directo en la base del radar, o desde el chat, pegando aquí el resultado.</p>
<div class="steps">
<div class="step"><div><h3>Lanzar la tarea programada ahora</h3><p class="mute">${c.triggerId ? esc(c.automation?.schedule || 'Tarea programada configurada.') : 'No hay tarea programada configurada.'}</p>${canFire ? '<button class="btn pri" data-act="fire" style="margin-top:8px">Ejecutar investigación</button>' : `<p class="dim" style="font-size:13px;margin-top:6px">${c.triggerId ? 'Para lanzarla desde aquí hace falta el conector Claude Code Remote en esta vista.' : ''}</p>`}</div></div>
<div class="step"><div><h3>O pídeselo a Claude en el chat</h3><p class="mute">Copia el prompt, pégalo en una conversación con Claude que tenga búsqueda web y trae el JSON de respuesta.</p><div class="acts" style="margin-top:8px"><button class="btn" data-act="copyprompt">Copiar prompt</button></div></div></div>
<div class="step"><div><h3>Importa el resultado</h3><p class="mute">El radar compara con lo existente, elimina duplicados, detecta cambios de fecha o lugar, recalcula y crea alertas.</p>${canEdit() ? '<button class="btn" data-act="importopen" style="margin-top:8px">Importar JSON</button>' : '<p class="dim">Necesitas permiso de edición.</p>'}</div></div>
</div>`);
}
function importModal() {
  modal(`<h2>Importar resultados</h2><p class="mute" style="margin:6px 0 10px">Pega el JSON que devolvió la investigación (objeto con <code>events</code>, o una lista de eventos).</p><div class="field"><textarea id="impText" style="min-height:220px;font-family:ui-monospace,monospace;font-size:13px" aria-label="JSON a importar"></textarea></div><div id="impErr" style="color:var(--bad);font-size:14px"></div><div class="acts"><button class="btn pri" data-act="doimport">Importar</button></div>`);
}
function normEvent(raw, id) {
  const t = iso(today());
  const e = { id, kind: ['evento', 'hito', 'potencial'].includes(raw.kind) ? raw.kind : (raw.start ? 'evento' : 'potencial'), name: String(raw.name).slice(0, 200), desc: raw.desc || '', cat: CATS[raw.cat] ? raw.cat : 'ciudad-cultura', lines: (Array.isArray(raw.lines) ? raw.lines : []).filter(l => LINES[l]), org: raw.org ?? null, start: pd(raw.start) ? raw.start.slice(0, 10) : null, end: pd(raw.end) ? raw.end.slice(0, 10) : (pd(raw.start) ? raw.start.slice(0, 10) : null), time: raw.time ?? null, muni: raw.muni ?? null, place: raw.place ?? null, mode: raw.mode ?? null, link: url(raw.link), regLink: url(raw.regLink), regLabel: raw.regLabel ? String(raw.regLabel).slice(0, 80) : null, regNote: raw.regNote ? String(raw.regNote).slice(0, 400) : null, cost: raw.cost ?? null, deadline: pd(raw.deadline) ? raw.deadline.slice(0, 10) : null, audience: raw.audience ?? null, attendance: raw.attendance ?? null, contact: raw.contact ?? null, scores: {}, why: raw.why || '', benefits: Array.isArray(raw.benefits) ? raw.benefits.map(String) : [], barriers: Array.isArray(raw.barriers) ? raw.barriers.map(String) : [], reco: raw.reco && typeof raw.reco === 'object' ? raw.reco : { type: 'monitorear' }, next: Array.isArray(raw.next) ? raw.next.map(String) : [], track: { stage: 'identificado', owner: '', followUp: null, nextStep: '', comments: [], tasks: [], decisions: [], history: [] }, verify: { source: raw.verify?.source || '', sourceUrl: url(raw.verify?.sourceUrl) || url(raw.link), published: raw.verify?.published ?? null, detected: t, verified: t, status: VSTAT[raw.verify?.status] ? raw.verify.status : 'por-confirmar', sourceType: ['oficial', 'secundaria'].includes(raw.verify?.sourceType) ? raw.verify.sourceType : undefined, confidence: ['alta', 'media', 'baja'].includes(raw.verify?.confidence) ? raw.verify.confidence : 'media' }, fav: false, discarded: false };
  if (/^\d{4}-\d{2}$/.test(raw.expectedMonth || '')) e.expectedMonth = raw.expectedMonth; if (raw.expectedLabel) e.expectedLabel = String(raw.expectedLabel).slice(0, 120); if (raw.keyDate) e.keyDate = true;
  if (!e.lines.length) e.lines = ['ci'];
  for (const k of [...MANUAL, 'afinidad']) if (num(raw.scores?.[k]) !== null) e.scores[k] = Math.max(0, Math.min(100, raw.scores[k]));
  return e;
}
function importData(obj) {
  const evs = Array.isArray(obj) ? obj : (obj.events || []);
  let nw = 0, ch = 0; const t = iso(today());
  const addAlert = a => { const k = a.key; if (S.alerts.some(x => (x.key || x.id) === k)) return; const al = { id: k, status: 'nueva', date: t, ...a }; S.alerts.push(al); put('alerts', k, al); };
  for (const raw of evs) {
    if (!raw || typeof raw !== 'object' || !raw.name) continue;
    const id = slug(raw.id || `${raw.name}-${raw.start || ''}`);
    const ex = byId(id) || S.events.find(e => norm(e.name) === norm(raw.name) && (e.start || '') === (raw.start || ''));
    const n = normEvent(raw, ex ? ex.id : id);
    if (ex) {
      const changes = ['start', 'end', 'place', 'muni', 'deadline', 'time'].filter(k => raw[k] !== undefined && (n[k] ?? null) !== (ex[k] ?? null));
      const m = { ...ex, ...Object.fromEntries(Object.entries(n).filter(([k, v]) => !['track', 'fav', 'discarded', 'scores', 'verify', 'id'].includes(k) && v !== null && v !== '' && !(Array.isArray(v) && !v.length))), scores: { ...ex.scores, ...n.scores }, verify: { ...ex.verify, ...n.verify, detected: ex.verify?.detected || t } };
      if (changes.length) {
        ch++; hist(m, 'Investigación: cambió ' + changes.join(', '));
        if (changes.some(k => ['start', 'end'].includes(k))) addAlert({ key: `cf-${m.id}-${n.start}`, type: 'cambio-fecha', title: `Cambio de fecha: ${m.name}`, what: `Antes ${ex.start ? range(ex) : 'sin fecha'}; ahora ${range(m)}.`, why: 'Revisar la planeación.', line: (m.lines || [])[0], action: 'Ajustar agenda y responsables.', urgency: 'media', eventId: m.id, sourceUrl: m.verify?.sourceUrl });
        if (changes.some(k => ['place', 'muni'].includes(k))) addAlert({ key: `cu-${m.id}-${slug(n.place || n.muni || '')}`, type: 'cambio-ubicacion', title: `Cambio de ubicación: ${m.name}`, what: `Ahora: ${m.place || m.muni || 'por confirmar'}.`, why: 'Revisar logística.', line: (m.lines || [])[0], action: 'Confirmar logística.', urgency: 'media', eventId: m.id, sourceUrl: m.verify?.sourceUrl });
      }
      if (n.regLink && n.regLink !== ex.regLink) addAlert({ key: `ins-${m.id}`, type: 'inscripcion', title: `Inscripción abierta: ${m.name}`, what: m.regLabel || 'Se publicó el enlace de inscripción.', why: 'Inscribirse a tiempo asegura cupo o stand.', line: (m.lines || [])[0], action: 'Abrir el enlace y gestionar la inscripción.', urgency: 'alta', eventId: m.id, sourceUrl: m.regLink });
      if (raw.cancelled || raw.status === 'cancelado') addAlert({ key: `cx-${m.id}`, type: 'cancelacion', title: `Cancelado: ${m.name}`, what: 'La fuente reporta la cancelación.', why: 'Liberar recursos asignados.', line: (m.lines || [])[0], action: 'Mover a Descartado.', urgency: 'alta', eventId: m.id, sourceUrl: m.verify?.sourceUrl });
      Object.assign(ex, m); saveEv(ex);
    } else {
      S.events.push(n); saveEv(n); nw++;
      const type = n.cat === 'empleo' ? 'empleo' : ['feria-educativa', 'feria-colegios'].includes(n.cat) ? 'feria' : 'nueva';
      addAlert({ key: `nw-${n.id}`, type, title: `${ATYPE[type]}: ${n.name}`, what: `${range(n)} · ${n.muni || ''}`, why: n.why || '', line: n.lines[0], action: n.next?.[0] || 'Evaluar participación.', urgency: ['crit', 'alta'].includes(score(n).prio) ? 'alta' : 'media', eventId: n.id, sourceUrl: n.verify.sourceUrl });
    }
  }
  for (const s of (obj.sources || [])) {
    if (!s || !s.name) continue;
    const ex = S.sources.find(x => x.id === s.id || norm(x.name) === norm(s.name));
    if (ex) { Object.assign(ex, { lastCheck: s.lastCheck || t, result: s.result ?? ex.result, availability: s.availability || ex.availability }); put('sources', ex.id, ex); }
    else { const ns = { id: slug(s.id || s.name), name: s.name, type: s.type || '', url: url(s.url), lastCheck: s.lastCheck || t, result: s.result || '', availability: s.availability || 'disponible', notes: s.notes || '' }; S.sources.push(ns); put('sources', ns.id, ns); }
  }
  const run = { id: 'run-' + Date.now(), date: t, kind: obj.run?.kind || 'importación', by: 'Importación desde la página', summary: obj.run?.summary || `${evs.length} registros importados.`, found: evs.length, new: nw, changed: ch };
  S.runs.push(run); put('runs', run.id, run);
  return { nw, ch, total: evs.length };
}

/* ============ asistente ============ */
const QS = ['¿Dónde debería estar Cesde este mes?', '¿Cuáles son los mejores eventos para Técnico Regular?', '¿Qué jornadas de empleo hay esta semana?', '¿Qué eventos sirven para Grupos Empresariales?', '¿Qué oportunidades hay con colegios?', '¿Dónde puede encontrar Cesde a padres de familia?', '¿Qué oportunidades tienen mayor afinidad?', '¿Qué eventos están pendientes de gestionar?', '¿Qué inscripciones están por vencer?', '¿Qué activación recomiendas para este evento?'];
const brief = e => ({ id: e.id, nombre: e.name, tipo: KIND[e.kind], fechas: e.start ? range(e) : 'sin fecha', municipio: e.muni, organizador: e.org, lineas: (e.lines || []).map(l => LINES[l]), categoria: CATS[e.cat], puntaje: sc(e).score, prioridad: PRIO[sc(e).prio], afinidad: sc(e).aff.v, persona: sc(e).aff.p?.name || null, mensaje_persona: sc(e).aff.p?.mensaje || null, pregunta_persona: sc(e).aff.p?.pregunta || null, etapa: STAGE[e.track?.stage || 'identificado'], cierre: e.deadline, confirmacion: VSTAT[vstat(e)], fuente: e.verify?.source, recomendacion: RECO[e.reco?.type], por_que: e.why });
const TOOLS = [
  { name: 'buscar_eventos', description: 'Lista eventos, hitos y oportunidades del radar con puntaje, prioridad, afinidad, etapa y fuente.', inputSchema: { type: 'object', properties: { linea: { type: 'string', enum: Object.keys(LINES) }, categoria: { type: 'string', enum: Object.keys(CATS) }, desde: { type: 'string', description: 'YYYY-MM-DD' }, hasta: { type: 'string', description: 'YYYY-MM-DD' }, solo_prioritarios: { type: 'boolean' }, texto: { type: 'string' } } }, execute: i => filt(S.events, { ...defF(), line: i.linea || '', cat: i.categoria || '', from: i.desde || '', to: i.hasta || '', prio: i.solo_prioritarios ? 'top' : '', q: i.texto || '', sort: 'prioridad' }).slice(0, 25).map(brief) },
  { name: 'detalle_evento', description: 'Ficha completa de un evento por id, incluida la recomendación.', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] }, execute: ({ id }) => { const e = byId(id); if (!e) throw new Error('No existe'); return { ...brief(e), descripcion: e.desc, lugar: e.place, horario: e.time, costo: e.cost, publico: e.audience, recomendacion_detalle: e.reco, proximos_pasos: e.next, beneficios: e.benefits, barreras: e.barriers, fuente_url: e.verify?.sourceUrl }; } },
  { name: 'alertas_abiertas', description: 'Alertas abiertas del radar.', inputSchema: { type: 'object', properties: {} }, execute: () => openAlerts().slice(0, 20).map(a => ({ titulo: a.title, urgencia: a.urgency, accion: a.action, evento: a.eventId })) },
  { name: 'estado_seguimiento', description: 'Cuántos eventos hay por etapa y cuáles están sin gestionar.', inputSchema: { type: 'object', properties: {} }, execute: () => ({ etapas: Object.fromEntries(STAGES.map(([k, l]) => [l, S.events.filter(e => (e.track?.stage || 'identificado') === k).length])), sin_gestionar: recommend().filter(e => (e.track?.stage || 'identificado') === 'identificado').map(brief) }) }
];
function localAnswer(q) {
  const n = norm(q), t = today(), L = (arr, f) => arr.length ? arr.map(f).join('\n') : 'No hay registros que cumplan esto en el radar.';
  const it = e => `• ${e.name} (${e.start ? range(e) : 'sin fecha'}) · ${scoreTxt(sc(e))}/100 · ${RECO[e.reco?.type] || 'Evaluar'} · ${VSTAT[vstat(e)] || ''}`;
  const lineTop = l => recommend(active().filter(e => (e.lines || []).includes(l))).slice(0, 5);
  if (/activacion|este evento/.test(n)) { const e = byId(S.ui.detail); if (!e) return 'Abre la ficha de un evento y vuelve a preguntar.'; const r = e.reco || {}; return `${e.name}: ${RECO[r.type] || 'Por definir'}.\nPor qué: ${r.why || 'Por confirmar'}\nPúblico: ${r.public || 'Por confirmar'}\nRecursos: ${r.resources || 'Por confirmar'}\nAntes del evento: ${(r.before || []).join('; ') || 'Por confirmar'}\nMedición: ${r.measure || 'Por confirmar'}`; }
  if (/empleo|laboral/.test(n)) { const wk = active().filter(e => e.cat === 'empleo' && e.start && days(t, pd(e.start)) >= 0 && days(t, pd(e.start)) <= 7); return (wk.length ? 'Jornadas de empleo esta semana:\n' + L(wk, it) : 'No hay jornadas de empleo confirmadas esta semana.') + '\n\nOportunidades de empleo recurrentes sin fecha 2027:\n' + L(active().filter(e => e.cat === 'empleo' && !e.start), it); }
  if (/tecnico/.test(n)) return 'Mejores para Técnico Regular:\n' + L(lineTop('tr'), it);
  if (/empresarial/.test(n)) return 'Mejores para Grupos Empresariales:\n' + L(lineTop('ge'), it);
  if (/colegio/.test(n)) return 'Oportunidades con colegios:\n' + L(lineTop('co'), it);
  if (/padre|familia/.test(n)) return 'Con padres de familia:\n' + L(lineTop('pf'), it) + '\n\nNo hay eventos públicos verificados para padres en la ventana: la vía es pedir a los colegios la agenda de escuelas de padres tras el regreso a clases.';
  if (/afinidad/.test(n)) return 'Mayor afinidad:\n' + L(filt(active(), { ...defF(), sort: 'afinidad' }).slice(0, 6), e => `• ${e.name}: afinidad ${sc(e).aff.v ?? 'por confirmar'} con ${sc(e).aff.p?.name || 'sin persona'}`);
  if (/pendiente|gestionar/.test(n)) return 'Prioritarios sin gestionar (en Identificado):\n' + L(recommend().filter(e => (e.track?.stage || 'identificado') === 'identificado').slice(0, 8), it);
  if (/inscrip|vencer|cierre/.test(n)) return 'Cierres próximos (30 días):\n' + L(active().filter(e => e.deadline && days(t, pd(e.deadline)) >= 0 && days(t, pd(e.deadline)) <= 30), e => `• ${e.name}: cierre ${fd(e.deadline)}`);
  return 'Dónde debería estar Cesde:\n' + L(recommend().slice(0, 6), it);
}
function renderChat(force) {
  const c = $('#chat'); if (!c.classList.contains('on') && !force) return;
  const msgs = S.ui.chat;
  c.innerHTML = `<div class="dhead"><div class="row"><div><h2>Asistente del radar</h2><p class="mute" style="font-size:13.5px;margin-top:4px">${S.sample ? 'Claude responde solo con los datos del radar.' : 'Responde con reglas fijas sobre los datos del radar.'}</p></div><button class="ib" data-act="chatclose" aria-label="Cerrar">${ICON.x}</button></div></div>
<div class="dbody"><div class="chat">${msgs.map(m => `<div class="msg ${m.r}">${esc(m.t || (m.r === 'a' ? 'Pensando…' : ''))}${m.src ? `<small>${esc(m.src)}</small>` : ''}</div>`).join('')}</div>${msgs.length ? '' : ''}<div class="qchips" style="margin-top:14px">${QS.map((q, i) => `<button data-act="q" data-i="${i}">${esc(q)}</button>`).join('')}</div></div>
<form class="cinput" id="chatForm"><input id="chatIn" placeholder="Pregunta sobre eventos y oportunidades" autocomplete="off" aria-label="Pregunta"><button class="btn pri" type="submit">Enviar</button></form>`;
  const b = c.querySelector('.dbody'); b.scrollTop = b.scrollHeight;
}
async function ask(q) {
  if (!q.trim()) return;
  S.ui.chat.push({ r: 'u', t: q }); const m = { r: 'a', t: '', src: '' }; S.ui.chat.push(m); renderChat();
  const local = localAnswer(q);
  if (!S.sample) { m.t = local; m.src = 'Reglas del radar (Claude no disponible en esta vista).'; renderChat(); return; }
  const sys = `Eres el asistente de CESDE EVENT RADAR para el equipo de Mercadeo y Comercial de Cesde (Medellín). Hoy es ${iso(today())}. Responde en español, breve y directo, en texto plano con viñetas «•». Usa SOLO lo que devuelvan las herramientas. No inventes eventos, fechas, enlaces, organizadores, costos ni aforos; si falta un dato di «Por confirmar». Distingue eventos confirmados, por confirmar y potenciales. Justifica cada recomendación y nombra la fuente.${S.ui.detail ? ` El evento abierto ahora tiene id «${S.ui.detail}».` : ''}`;
  const hist = S.ui.chat.slice(0, -1).slice(-8).map(x => ({ role: x.r === 'u' ? 'user' : 'assistant', content: x.t || '' })).filter(x => x.content);
  if (hist.length && hist[0].role === 'user') hist[0] = { role: 'user', content: sys + '\n\n' + hist[0].content };
  else hist.unshift({ role: 'user', content: sys });
  while (hist.length && hist[0].role !== 'user') hist.shift();
  try {
    const res = await S.sample(hist, { tools: TOOLS, cache: false, onText: ({ text }) => { m.t = text; renderChat(); } });
    m.t = res.text || local; m.src = 'Claude, con datos del radar';
  } catch (err) {
    if (err?.code === 'not_granted') S.sample = null;
    m.t = local; m.src = `Claude no respondió (${err?.code || 'error'}): respuesta con reglas del radar.`;
  }
  renderChat();
}
async function claudeActivation(e) {
  if (!S.sample) return;
  S.ui.claudeOut[e.id] = 'Pensando…'; const out = () => { const el = $('#claudeOut'); if (el) el.textContent = S.ui.claudeOut[e.id]; }; out();
  const prompt = `Propón una activación concreta para que Cesde (institución de formación técnica laboral, filial de Comfama, Medellín) participe en este evento. Usa solo estos datos; si algo falta, dilo. Responde en español en texto plano, máximo 12 líneas: formato, mensaje central, público, recursos, acciones antes, el día y después, y cómo medir.\n\n${JSON.stringify({ ...brief(e), descripcion: e.desc, lugar: e.place, publico: e.audience, recomendacion: e.reco })}`;
  try { const r = await S.sample(prompt, { onText: ({ text }) => { S.ui.claudeOut[e.id] = text; out(); } }); S.ui.claudeOut[e.id] = r.text; }
  catch (err) { S.ui.claudeOut[e.id] = `Claude no respondió (${err?.code || 'error'}).`; if (err?.code === 'not_granted') S.sample = null; }
  out();
}

/* ============ conectores ============ */
function mcpErr(err, server) {
  const c = err?.code;
  const m = { server_not_connected: `Agrega el conector ${server} en claude.ai → Configuración → Conectores.`, needs_reauth: `Vuelve a conectar ${server} en claude.ai → Configuración → Conectores.`, not_in_manifest: `El conector ${server} no está permitido para esta página.`, approval_required: 'Hace falta tu aprobación para usar el conector. Inténtalo de nuevo y acepta.', blocked_by_policy: 'La política de tu organización bloquea esta acción.', selection_required: `Elige qué conector ${server} usar en el aviso de claude.ai.`, tool_error: 'El conector respondió con un error.', server_unavailable: 'El conector no responde. Revisa en tu aplicación antes de reintentar.', upstream_error: 'El conector no respondió. Revisa en tu aplicación antes de reintentar.' };
  toast(m[c] || `No se pudo completar (${c || 'error'}).`);
}
async function toOutlook(e) {
  if (!S.mcp || !e.start) return;
  const body = `${e.name}\n${range(e)} · ${e.place || e.muni || 'Lugar por confirmar'}\nHorario: ${e.time || 'por confirmar (bloque de 8:00 a 17:00 como referencia)'}\nRecomendación: ${RECO[e.reco?.type] || 'Por definir'}. ${e.reco?.why || ''}\nFuente: ${e.verify?.sourceUrl || 'por confirmar'}\nCESDE EVENT RADAR`;
  try {
    await S.mcp.callTool('Microsoft 365', 'outlook_create_event', { subject: `[Cesde] ${e.name}`.slice(0, 255), start: { dateTime: `${e.start}T08:00:00`, timeZone: 'America/Bogota' }, end: { dateTime: `${e.end || e.start}T17:00:00`, timeZone: 'America/Bogota' }, location: String(e.place || e.muni || '').slice(0, 500), body, showAs: 'tentative' });
    hist(e, 'Agregado a un calendario de Outlook'); saveEv(e); toast('Evento creado en tu calendario de Outlook (como provisional).');
  } catch (err) { mcpErr(err, 'Microsoft 365'); }
}
function summaryText(e) { const s = sc(e); return `${e.name}\n${e.start ? range(e) : 'Fecha por confirmar'} · ${e.muni || ''}\nPuntaje ${scoreTxt(s)}/100 · ${PRIO[s.prio]} · ${VSTAT[vstat(e)] || ''}\nPor qué: ${e.why || ''}\nRecomendación: ${RECO[e.reco?.type] || 'Por definir'}. ${e.reco?.why || ''}\nFuente: ${e.verify?.sourceUrl || 'Por confirmar'}`; }
async function shareMail(e) {
  const s = sc(e), src = url(e.verify?.sourceUrl);
  const html = `<h3>${esc(e.name)}</h3><p><b>${esc(e.start ? range(e) : 'Fecha por confirmar')}</b> · ${esc(e.muni || '')}</p><p>Puntaje ${esc(scoreTxt(s))}/100 · ${esc(PRIO[s.prio])} · ${esc(VSTAT[vstat(e)] || '')}</p><p><b>Por qué:</b> ${esc(e.why || '')}</p><p><b>Recomendación:</b> ${esc(RECO[e.reco?.type] || 'Por definir')}. ${esc(e.reco?.why || '')}</p>${(e.reco?.before || []).length ? `<ul>${e.reco.before.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${src ? `<p><a href="${esc(src)}">Fuente</a></p>` : ''}<p>Enviado desde CESDE EVENT RADAR.</p>`;
  try { await S.mcp.callTool('Microsoft 365', 'outlook_create_draft', { subject: `Oportunidad: ${e.name}`.slice(0, 255), body: html, bodyType: 'html' }); toast('Borrador creado en Outlook. Agrega destinatarios y envíalo desde allí.'); }
  catch (err) { mcpErr(err, 'Microsoft 365'); }
}
function ics(list) {
  const d = s => s.replace(/-/g, '');
  const escI = s => String(s || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const ev = list.filter(e => e.start).map(e => ['BEGIN:VEVENT', `UID:${e.id}@cesde-event-radar`, `DTSTAMP:${d(iso(today()))}T000000Z`, `DTSTART;VALUE=DATE:${d(e.start)}`, `DTEND;VALUE=DATE:${d(iso(addD(pd(e.end || e.start), 1)))}`, `SUMMARY:${escI('[Cesde] ' + e.name)}`, `LOCATION:${escI(e.place || e.muni || '')}`, `DESCRIPTION:${escI(summaryText(e))}`, 'END:VEVENT'].join('\r\n'));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cesde//Event Radar//ES', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
}
async function fireTrigger() {
  const id = cfg().triggerId; if (!S.mcp || !id) return;
  try { await S.mcp.callTool('Claude Code Remote', 'fire_trigger', { trigger_id: id }); mclose(); toast('Investigación lanzada. Los resultados llegan al radar en unos minutos.'); }
  catch (err) { mcpErr(err, 'Claude Code Remote'); }
}
async function checkTrigger() {
  const out = $('#trigOut'), id = cfg().triggerId; if (!out) return;
  if (!S.mcp) { out.textContent = 'El conector Claude Code Remote no está disponible en esta vista.'; return; }
  out.textContent = 'Consultando…';
  try {
    const r = await S.mcp.callTool('Claude Code Remote', 'get_trigger', { trigger_id: id }).catch(() => S.mcp.callTool('Claude Code Remote', 'list_triggers', { limit: 50 }));
    const p = r?.payload; const arr = Array.isArray(p) ? p : (p?.triggers || p?.data || (p?.trigger ? [p.trigger] : p ? [p] : []));
    const tr = arr.find(x => x && (x.id === id || x.trigger_id === id)) || null;
    out.textContent = tr ? `Activa: ${tr.enabled === false ? 'no' : 'sí'} · próxima ejecución: ${tr.next_run_at || 'sin dato'} · última: ${tr.last_run?.status || 'sin registro'}${tr.last_run?.fired_at ? ' (' + tr.last_run.fired_at + ')' : ''}` : 'No se encontró la tarea con este conector.';
  } catch (err) { out.textContent = 'No se pudo consultar: ' + (err?.code || 'error'); }
}

/* ============ eventos de interfaz ============ */
function setStage(e, st) {
  const old = e.track?.stage || 'identificado'; if (old === st) return;
  e.track = e.track || {}; e.track.stage = st; e.discarded = st === 'descartado';
  hist(e, `Estado: ${STAGE[old]} → ${STAGE[st]}`); saveEv(e); renderAll(true);
}
function edit(e, fn) { if (!canEdit()) { put('events', e.id, e); return; } fn(e); saveEv(e); }
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act, id = t.dataset.id, e = id ? byId(id) : null;
  switch (a) {
    case 'open': S.ui.detail = id; S.ui.tab = 'resumen'; renderDrawer(); fillNames(); break;
    case 'opentrack': S.ui.detail = id; S.ui.tab = 'seguimiento'; renderDrawer(); fillNames(); break;
    case 'close': S.ui.detail = null; renderDrawer(); break;
    case 'tab': S.ui.tab = t.dataset.k; renderDrawer(); fillNames(); break;
    case 'fav': if (e) edit(e, x => { x.fav = !x.fav; }); renderAll(true); break;
    case 'follow': if (e) { if ((e.track?.stage || 'identificado') === 'identificado' && canEdit()) setStage(e, 'evaluacion'); S.ui.detail = id; S.ui.tab = 'seguimiento'; renderAll(true); } break;
    case 'discard': if (e && canEdit()) setStage(e, e.discarded ? 'identificado' : 'descartado'); else if (e) put('events', e.id, e); break;
    case 'cmp': { const i = S.ui.cmp.indexOf(id); if (i >= 0) S.ui.cmp.splice(i, 1); else if (S.ui.cmp.length < 3) S.ui.cmp.push(id); else toast('Puedes comparar hasta tres eventos.'); renderAll(true); break; }
    case 'cmpclear': S.ui.cmp = []; renderAll(true); break;
    case 'cmpopen': cmpModal(); break;
    case 'kpi': { let p = {}; try { p = JSON.parse(t.dataset.p); } catch (x) { } S.ui.f = { ...defF(), ...p }; if (location.hash === '#explorar') renderAll(true); else location.hash = 'explorar'; break; }
    case 'calnav': { const c = S.ui.cal, k = +t.dataset.k; if (!k) c.ref = today(); else if (c.v === 'month') c.ref = new Date(c.ref.getFullYear(), c.ref.getMonth() + k, 1); else c.ref = addD(c.ref, k * (c.v === 'week' ? 7 : 30)); renderAll(true); break; }
    case 'calv': S.ui.cal.v = t.dataset.k; renderAll(true); break;
    case 'calline': S.ui.cal.line = t.dataset.k; renderAll(true); break;
    case 'caltype': S.ui.cal.type = S.ui.cal.type === t.dataset.k ? '' : t.dataset.k; renderAll(true); break;
    case 'calrel': S.ui.cal.rel = t.dataset.k === '1'; renderAll(true); break;
    case 'calday': S.ui.cal.v = 'week'; S.ui.cal.ref = pd(t.dataset.d); renderAll(true); break;
    case 'aview': S.ui.aview = t.dataset.k; renderAll(true); break;
    case 'alert': {
      if (!canEdit()) { put('alerts', 'x', {}); break; }
      const k = t.dataset.k, s = t.dataset.s; let al = S.alerts.find(x => (x.key || x.id) === k);
      if (!al) { const d = allAlerts().find(x => x.key === k); if (!d) break; al = { ...d, id: k }; delete al.derived; S.alerts.push(al); }
      al.status = al.status === s ? 'nueva' : s; put('alerts', al.id, al); renderAll(true); break;
    }
    case 'seed': seed(); break;
    case 'research': researchModal(); break;
    case 'newsnav': { const n = newsList().length; S.ui.newsI = ((S.ui.newsI || 0) + (+t.dataset.k) + n) % Math.max(n, 1); renderAll(true); break; }
    case 'newsseen': markSeen([t.dataset.id]); S.ui.newsI = 0; renderAll(true); break;
    case 'newsall': markSeen(newsList(true).map(e => e.id)); S.ui.newsI = 0; renderAll(true); break;
    case 'fire': fireTrigger(); break;
    case 'copyprompt': copy(researchPrompt()); break;
    case 'importopen': importModal(); break;
    case 'doimport': {
      const txt = $('#impText')?.value || ''; let obj;
      try { obj = JSON.parse(txt.replace(/^```(json)?|```$/gm, '').trim()); } catch (x) { $('#impErr').textContent = 'El texto no es un JSON válido.'; break; }
      if (!canEdit()) { $('#impErr').textContent = 'No tienes permiso para guardar.'; break; }
      const r = importData(obj); mclose(); renderAll(true); toast(`Importados ${r.total}: ${r.nw} nuevos, ${r.ch} con cambios.`); break;
    }
    case 'export': save('cesde-event-radar.json', JSON.stringify({ exported: iso(today()), events: S.events, alerts: S.alerts, sources: S.sources, personas: S.personas, runs: S.runs, config: S.config }, null, 2)); break;
    case 'ics': { const l = active().filter(x => ['aprobado', 'contactado', 'gestion', 'confirmado'].includes(x.track?.stage)); const list = l.length ? l : active().filter(x => x.start && !isPast(x)); if (!l.length) toast('No hay aprobados aún: se exportan todos los eventos con fecha.'); save('cesde-event-radar.ics', ics(list)); break; }
    case 'outlook': if (e) toOutlook(e); break;
    case 'share': if (e) shareMail(e); break;
    case 'sharecopy': if (e) copy(summaryText(e)); break;
    case 'verify': if (e) { edit(e, x => { x.verify = { ...x.verify, verified: iso(today()) }; hist(x, 'Verificado manualmente'); }); renderDrawer(); } break;
    case 'addtask': case 'adddec': case 'addcom': {
      const ex = byId(S.ui.detail); const inp = $({ addtask: '#newTask', adddec: '#newDec', addcom: '#newCom' }[a]); const v = inp?.value.trim(); if (!ex || !v) break;
      edit(ex, x => { x.track = x.track || {}; const item = { text: v.slice(0, 600), at: stamp(), by: S.me || null }; if (a === 'addtask') x.track.tasks = [...(x.track.tasks || []), { text: item.text, done: false }]; if (a === 'adddec') { x.track.decisions = [item, ...(x.track.decisions || [])]; hist(x, 'Decisión: ' + item.text); } if (a === 'addcom') x.track.comments = [item, ...(x.track.comments || [])]; });
      renderDrawer(); fillNames(); break;
    }
    case 'savefilter': modal(`<h2>Guardar filtro</h2><div class="field" style="margin-top:12px"><label for="fname">Nombre</label><input id="fname" placeholder="Ej. Empleo prioritario"></div><button class="btn pri" data-act="dosavefilter">Guardar</button>`); setTimeout(() => $('#fname')?.focus(), 30); break;
    case 'dosavefilter': { const n = $('#fname')?.value.trim(); if (!n) break; S.config = S.config || {}; S.config.savedFilters = [...(S.config.savedFilters || []), { name: n.slice(0, 60), f: { ...S.ui.f } }]; saveCfg(); mclose(); renderAll(true); break; }
    case 'applyfilter': { const s = (cfg().savedFilters || [])[+t.dataset.i]; if (s) { S.ui.f = { ...defF(), ...s.f }; $('#q').value = S.ui.f.q || ''; renderAll(true); } break; }
    case 'delfilter': S.config.savedFilters = (cfg().savedFilters || []).filter((_, i) => i !== +t.dataset.i); saveCfg(); renderAll(true); break;
    case 'clearf': S.ui.f = defF(); $('#q').value = ''; renderAll(true); break;
    case 'rep': S.ui.rep = t.dataset.k; renderAll(true); break;
    case 'repcopy': copy(report(S.ui.rep).md); break;
    case 'repdl': { const r = report(S.ui.rep); save(slug(r.title) + '.md', r.md); break; }
    case 'weekmail': { const r = report('semanal'); S.mcp.callTool('Microsoft 365', 'outlook_create_draft', { subject: r.title.slice(0, 255), body: r.html.replace(/<h2>/g, '<h3>').replace(/<\/h2>/g, '</h3>'), bodyType: 'html' }).then(() => toast('Borrador de la agenda semanal creado en Outlook. Agrega al equipo como destinatario y envíalo.')).catch(err => mcpErr(err, 'Microsoft 365')); break; }
    case 'repmail': { const r = report(S.ui.rep); S.mcp.callTool('Microsoft 365', 'outlook_create_draft', { subject: r.title.slice(0, 255), body: r.html.replace(/<h2>/g, '<h3>').replace(/<\/h2>/g, '</h3>'), bodyType: 'html' }).then(() => toast('Borrador creado en Outlook.')).catch(err => mcpErr(err, 'Microsoft 365')); break; }
    case 'wnorm': { const w = W(), tot = Object.values(w).reduce((x, y) => x + (+y || 0), 0) || 1; const nw = {}; let acc = 0; CRIT.forEach(([k], i) => { nw[k] = i === CRIT.length - 1 ? 100 - acc : Math.round(w[k] * 100 / tot); acc += nw[k]; }); S.config.weights = nw; saveCfg(); renderAll(true); break; }
    case 'wreset': S.config.weights = { ...DEFW }; saveCfg(); renderAll(true); break;
    case 'addmuni': case 'addteam': { const k = a === 'addmuni' ? 'municipios' : 'team', v = $(a === 'addmuni' ? '#newMuni' : '#newTeam')?.value.trim(); if (!v) break; S.config[k] = [...(S.config[k] || []), v.slice(0, 80)]; saveCfg(); renderAll(true); break; }
    case 'delmuni': case 'delteam': { const k = a === 'delmuni' ? 'municipios' : 'team'; S.config[k] = (S.config[k] || []).filter((_, i) => i !== +t.dataset.i); saveCfg(); renderAll(true); break; }
    case 'addsrc': { const s = { id: 'src-' + Date.now(), name: 'Nueva fuente', type: '', url: '', lastCheck: null, result: '', availability: 'no consultada', notes: '' }; S.sources.push(s); put('sources', s.id, s); renderAll(true); break; }
    case 'delsrc': S.sources = S.sources.filter(s => s.id !== id); delDoc('sources', id); renderAll(true); break;
    case 'srctoday': { const s = S.sources.find(x => x.id === id); if (s) { s.lastCheck = iso(today()); if (s.availability === 'no consultada') s.availability = 'disponible'; put('sources', s.id, s); renderAll(true); } break; }
    case 'addpersona': { const p = { id: 'p-' + Date.now(), line: 'tr', name: 'Nuevo segmento', provisional: true, aff: {} }; S.personas.push(p); put('personas', p.id, p); renderAll(true); break; }
    case 'delpersona': S.personas = S.personas.filter(p => p.id !== id); delDoc('personas', id); renderAll(true); break;
    case 'chat': $('#chat').classList.add('on'); renderChat(true); syncScrim(); setTimeout(() => $('#chatIn')?.focus(), 50); break;
    case 'chatclose': $('#chat').classList.remove('on'); syncScrim(); break;
    case 'q': ask(QS[+t.dataset.i]); break;
    case 'claudeact': if (e) claudeActivation(e); break;
    case 'checktrigger': checkTrigger(); break;
    case 'mclose': mclose(); break;
  }
});
$('#askBtn').addEventListener('click', () => { $('#chat').classList.add('on'); renderChat(true); syncScrim(); setTimeout(() => $('#chatIn')?.focus(), 50); });
$('#researchBtn').addEventListener('click', researchModal);
$('#scrim').addEventListener('click', () => { S.ui.detail = null; renderDrawer(); $('#chat').classList.remove('on'); syncScrim(); });
$('#modal').addEventListener('click', ev => { if (ev.target.id === 'modal') mclose(); });
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') { if ($('#modal').classList.contains('on')) mclose(); else if (S.ui.detail) { S.ui.detail = null; renderDrawer(); } else { $('#chat').classList.remove('on'); syncScrim(); } }
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList?.contains('blip')) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
document.addEventListener('submit', ev => { if (ev.target.id === 'chatForm') { ev.preventDefault(); const i = $('#chatIn'); const q = i.value; i.value = ''; ask(q); } });
let qT = 0;
$('#q').addEventListener('input', ev => { clearTimeout(qT); qT = setTimeout(() => { S.ui.f.q = ev.target.value; if (!['explorar', 'calendario', 'tecnico', 'empresariales', 'padres', 'colegios'].includes(S.ui.route)) location.hash = 'explorar'; else renderAll(true); }, 200); });
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset.f === 'min') { const b = $('#minv'); if (b) b.textContent = t.value; }
  if (t.dataset.w) { const b = $('#w-' + t.dataset.w); if (b) b.textContent = t.value + ' %'; const tot = $$('[data-w]').reduce((s, x) => s + +x.value, 0); const tb = $('#wtot'); if (tb) { tb.textContent = tot + ' %'; tb.className = tot === 100 ? 'ok' : 'bad'; } }
  if (t.dataset.paff) { const b = $(`#pa-${t.dataset.pid}-${t.dataset.paff}`); if (b) b.textContent = t.value; }
});
document.addEventListener('change', ev => {
  const t = ev.target, d = t.dataset;
  if (d.f) { S.ui.f[d.f] = t.type === 'checkbox' ? t.checked : t.type === 'range' ? +t.value : t.value; renderAll(true); return; }
  if (d.stagesel) { const e = byId(d.stagesel); if (e) { if (canEdit()) setStage(e, t.value); else { put('events', e.id, e); renderAll(true); } } return; }
  const e = byId(S.ui.detail);
  if (d.ed && e) { if (d.ed === 'stage') { if (canEdit()) setStage(e, t.value); else put('events', e.id, e); return; } edit(e, x => { x.track = x.track || {}; const old = x.track[d.ed]; x.track[d.ed] = t.value; if (d.ed === 'owner' && old !== t.value) hist(x, `Responsable: ${t.value || 'sin asignar'}`); }); return; }
  if (d.res && e) { edit(e, x => { x.track = x.track || {}; const r = { ...(x.track.results || {}) }; if (d.res === 'notas') r.notas = t.value.slice(0, 1000); else { const v = t.value === '' ? null : Math.max(0, Math.round(+t.value)); if (v === null || isNaN(v)) delete r[d.res]; else r[d.res] = v; } x.track.results = r; hist(x, 'Resultados actualizados'); }); return; }
  if (d.task !== undefined && e) { edit(e, x => { const k = x.track.tasks[+d.task]; if (k) { k.done = t.checked; if (k.done) hist(x, 'Tarea completada: ' + k.text); } }); renderDrawer(); fillNames(); return; }
  if ((d.sc || d.scn) && e) { const k = d.sc || d.scn; edit(e, x => { x.scores = x.scores || {}; if (d.scn) { if (t.checked) delete x.scores[k]; else x.scores[k] = 50; } else x.scores[k] = +t.value; hist(x, `Evaluación ajustada: ${CRITN[k]}`); }); renderAll(true); return; }
  if (d.pp) { const p = S.personas.find(x => x.id === d.pid); if (!p) return; if (d.pp === 'provisional') p.provisional = !t.checked; else p[d.pp] = t.value.slice(0, 2000); put('personas', p.id, p); if (['provisional', 'line', 'name'].includes(d.pp)) renderAll(true); return; }
  if (d.paff) { const p = S.personas.find(x => x.id === d.pid); if (!p) return; p.aff = { ...(p.aff || {}), [d.paff]: +t.value }; put('personas', p.id, p); return; }
  if (d.src) { const s = S.sources.find(x => x.id === d.sid); if (!s) return; s[d.src] = d.src === 'url' ? (url(t.value.trim()) || '') : t.value.slice(0, 2000); put('sources', s.id, s); return; }
  if (d.w) { S.config.weights = { ...W(), [d.w]: +t.value }; saveCfg(); renderAll(true); return; }
  if (d.input) { S.config.inputs = (cfg().inputs || []).map(i => i.id === d.input ? { ...i, status: t.checked ? 'recibido' : 'pendiente' } : i); saveCfg(); renderAll(true); return; }
});
document.addEventListener('dragstart', ev => { const k = ev.target.closest?.('[data-drag]'); if (k) { ev.dataTransfer.setData('text/plain', k.dataset.drag); ev.dataTransfer.effectAllowed = 'move'; } });
document.addEventListener('dragover', ev => { const c = ev.target.closest?.('.kcol'); if (c) { ev.preventDefault(); $$('.kcol.over').forEach(x => x !== c && x.classList.remove('over')); c.classList.add('over'); } });
document.addEventListener('dragleave', ev => { const c = ev.target.closest?.('.kcol'); if (c && !c.contains(ev.relatedTarget)) c.classList.remove('over'); });
document.addEventListener('drop', ev => { const c = ev.target.closest?.('.kcol'); if (!c) return; ev.preventDefault(); c.classList.remove('over'); const e = byId(ev.dataTransfer.getData('text/plain')); if (e && canEdit()) setStage(e, c.dataset.stage); else if (e) put('events', e.id, e); });

boot();
}
