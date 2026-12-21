/* Cesde Intelligence 2.0 · núcleo: datos, memoria, calificación, alertas, imágenes, voz e IA.
   Compatible con los registros de la versión 1: los campos nuevos son opcionales. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const url = u => /^https:\/\//i.test(String(u || '')) ? String(u) : '';
const arr = v => Array.isArray(v) ? v : [];
const TZ = 'America/Bogota', SNAPSHOT = 'data/edicion-inicial.json', SLUG = 'ad555142-e284-436f-8116-96ae6cc14a2c';
const SHARE = 'https://claude.ai/artifact/NQRpqo2gvCnsCxYGQrfoAB';
const CATS = {
  competencia: { n: 'Competencia', c: '#DB2771', d: 'Lanzamientos, cupos, precios, campañas y alianzas de quienes compiten con Cesde.' },
  mercado: { n: 'Mercado educativo', c: '#652D90', d: 'Educación técnica, ETDH, financiación y nuevos modelos de formación.' },
  tendencias: { n: 'Tendencias', c: '#1C9AD6', d: 'Señales de formación, tecnología y trabajo que vale la pena seguir.' },
  estudiantes: { n: 'Estudiantes', c: '#E0532A', d: 'Qué buscan, qué les preocupa y qué barreras enfrentan aspirantes y familias.' },
  empleabilidad: { n: 'Empleabilidad', c: '#2F9E76', d: 'Mercado laboral, empleo juvenil, perfiles demandados y salarios.' },
  reformas: { n: 'Reformas', c: '#4B5563', d: 'Normas y políticas públicas. Distinguimos anuncio, proyecto, norma aprobada y vigente.' },
  marketing: { n: 'Marketing', c: '#C0399B', d: 'Campañas, mensajes y formatos de captación observables públicamente.' },
  innovacion: { n: 'Innovación', c: '#5C7A00', d: 'IA aplicada a la formación, nuevas tecnologías y modelos internacionales.' },
  oportunidades: { n: 'Oportunidades', c: '#E0532A', d: 'Hallazgos que pueden convertirse en acciones de Cesde, y su seguimiento.' },
};
const NAT = { oportunidad: 'Oportunidad', amenaza: 'Amenaza', tendencia: 'Tendencia', movimiento: 'Movimiento competitivo', regulatorio: 'Cambio regulatorio', general: 'Información general' };
const NORMA = { anuncio: 'Anuncio de gobierno', proyecto: 'Proyecto o proceso en trámite', aprobada: 'Norma aprobada', vigente: 'Norma vigente' };
const CONF = { alta: 'Alta', media: 'Media', baja: 'Baja' };
const CRIT = [['impacto', 'Impacto potencial en Cesde'], ['competitiva', 'Relevancia competitiva'], ['comercial', 'Impacto comercial'], ['urgencia', 'Urgencia de respuesta'], ['pertinencia', 'Pertinencia educativa'], ['novedad', 'Novedad de la información']];
const LV = [['critica', 'Crítica'], ['alta', 'Alta'], ['media', 'Media'], ['baja', 'Baja'], ['informativa', 'Informativa']];
const TIPOS_ED = { diaria: 'Edición diaria', semanal: 'Edición semanal', mensual: 'Edición mensual', especial: 'Edición especial' };
const AREAS = ['Mercadeo', 'Comercial', 'Dirección', 'Innovación', 'Empleabilidad', 'Comunicaciones'];
const ESTADOS_ACC = ['Por evaluar', 'En evaluación', 'Aprobada', 'En ejecución', 'Completada', 'Descartada'];
/* ---------- competencia ---------- */
const TIPOS_MOV = { oferta: ['Nuevo programa u oferta', '#DB2771'], curso: ['Curso corto o diplomado', '#0E8A8A'], precio: ['Precio, beca o financiación', '#E0532A'], convocatoria: ['Convocatoria y cupos', '#652D90'], campana: ['Campaña y mensaje', '#C0399B'], alianza: ['Alianza o convenio', '#2F9E76'], sede: ['Sede o expansión', '#1C9AD6'], resultado: ['Resultados y cifras', '#5C7A00'], institucional: ['Institucional', '#4B5563'] };
const FAM = [['software', 'Software y sistemas'], ['salud', 'Salud y enfermería'], ['infancia', 'Primera infancia y adulto mayor'], ['gastro', 'Gastronomía'], ['creativas', 'Diseño y creativas'], ['admin', 'Administración y contabilidad'], ['mercadeo', 'Mercadeo y ventas'], ['talento', 'Talento humano'], ['logistica', 'Logística y comercio'], ['electro', 'Electromecánica y energía'], ['sst', 'Seguridad y salud en el trabajo']];
const SEG = { etdh: 'ETDH privada', publica: 'IES pública', privada: 'IES privada', nacional: 'Pública nacional', caja: 'Caja de compensación', programa: 'Programa público gratuito' };
const AMEN = { alta: ['Amenaza alta', '#DC2626'], media: ['Amenaza media', '#D97706'], baja: ['Amenaza baja', '#2F9E76'] };
const COSTO = { gratis: 'Gratis', bajo: 'Bajo', medio: 'Medio', alto: 'Alto' };
/* referencia propia para el mapa: tarifas 2026 publicadas en cesde.edu.co (por semestre) */
const CESDE_REF = { id: 'cesde', nombre: 'Cesde', segmento: 'etdh', costo: 'medio', tiempoMeses: 12, familias: FAM.map(f => f[0]), sedes: ['Medellín', 'Bello', 'Rionegro', 'Apartadó'], modalidades: ['presencial', 'virtual', 'dual'] };
const movById = id => D('movimientos').find(m => m.id === id);
const movsOf = cid => byDate2(D('movimientos').filter(m => m.competidorId === cid));
function byDate2(l) { return [...l].sort((a, b) => String(b.fecha || '').localeCompare(String(a.fecha || '')) || String(b.fechaDeteccion || '').localeCompare(String(a.fechaDeteccion || ''))); }
const DEF_W = { impacto: 30, competitiva: 25, comercial: 15, urgencia: 15, pertinencia: 10, novedad: 5 };
const DEF_CFG = { weights: DEF_W, thresholds: { critica: 90, alta: 75, media: 60, baja: 40 }, alertas: { umbral: 75, vigenciaDias: 30, naturalezas: Object.keys(NAT), categorias: Object.keys(CATS) }, brand: { primario: '#DB2771' }, programas: [], personas: [], objetivos: [], territorios: ['Medellín', 'Antioquia', 'Colombia', 'Internacional'], temas: [], areas: AREAS, schedule: {} };

/* ---------- state ---------- */
const S = { db: null, user: null, uid: null, canWrite: null, canEdit: false, assets: null, mode: 'cargando',
  d: { news: [], competitors: [], sources: [], editions: [], runs: [], alerts: {}, notes: [], acciones: [], movimientos: [], vigilancia: [], cfg: null }, got: {}, snap: null,
  prefs: { read: [], fav: [], readAlerts: [], later: [], savedEds: [], history: {}, interests: { area: '', temas: [], categorias: [], competidores: [], territorios: [] }, lastVisit: '', prevVisit: '', seenNew: [], fs: 18 },
  f: {}, chat: [], busy: false, ask: {} };
const cfg = () => { const c = S.d.cfg || S.snap?.config || {}; return { ...DEF_CFG, ...c, weights: { ...DEF_W, ...(c.weights || {}) }, thresholds: { ...DEF_CFG.thresholds, ...(c.thresholds || {}) }, alertas: { ...DEF_CFG.alertas, ...(c.alertas || {}) }, brand: { ...DEF_CFG.brand, ...(c.brand || {}) } }; };
const useDb = () => S.mode === 'db';
const canWrite = () => useDb() && S.canWrite !== false;
/* admin = Editor/propietario: configuración, noticias, fuentes, competidores, ediciones e importación */
const canAdmin = () => useDb() && S.canEdit === true;
/* saneamiento: todo lo que llega de la base o de la web se trata como texto plano */
const CTRL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, TAG_RE = /<\/?[a-zA-Z!][^<>]{0,500}>/g;
function san(v, d = 0) {
  if (typeof v === 'string') return v.replace(CTRL_RE, '').replace(TAG_RE, '').slice(0, 20000);
  if (Array.isArray(v)) return d > 6 ? [] : v.slice(0, 500).map(x => san(x, d + 1));
  if (v && typeof v === 'object') { if (d > 6) return {}; const o = {}; for (const k of Object.keys(v).slice(0, 200)) if (!/^__|^(constructor|prototype)$/.test(k)) o[k] = san(v[k], d + 1); return o; }
  return typeof v === 'number' && !isFinite(v) ? 0 : v;
}
const hexColor = c => /^#[0-9a-f]{6}$/i.test(String(c || '')) ? c : '';
const D = k => { if (useDb()) return S.d[k]; const s = S.snap || {}; return ({ news: arr(s.news), competitors: arr(s.competitors), sources: arr(s.sources), editions: arr(s.editions), runs: arr(s.runs), movimientos: arr(s.movimientos), vigilancia: arr(s.vigilancia), alerts: S.d.alerts || {}, notes: S.d.notes, acciones: S.d.acciones })[k] ?? []; };

/* ---------- dates ---------- */
const pd = s => { if (!s) return null; const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); if (!m) return null; return m[4] ? new Date(s) : new Date(+m[1], m[2] - 1, +m[3]); };
const fd = (s, o = { day: 'numeric', month: 'short', year: 'numeric' }) => { const d = pd(s); return d ? new Intl.DateTimeFormat('es-CO', { ...o, ...(String(s).includes('T') ? { timeZone: TZ } : {}) }).format(d) : '—'; };
const fdt = s => fd(s, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const fdl = s => fd(s, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const nowIso = () => new Date().toISOString();
const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const hourBog = () => +new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', hour12: false }).format(new Date());

/* ---------- scoring (criterios faltantes = calificación incompleta, no cero) ---------- */
function wsum() { const w = cfg().weights; return CRIT.reduce((a, [k]) => a + Math.max(0, +w[k] || 0), 0); }
function scoreInfo(n) {
  let w = cfg().weights; if (!wsum()) w = DEF_W;
  const c = n.criterios || {}; let s = 0, t = 0; const miss = [];
  for (const [k] of CRIT) { const wk = Math.max(0, +w[k] || 0), v = c[k]; if (v === undefined || v === null || v === '' || isNaN(+v)) { if (wk) miss.push(k); continue; } t += wk; s += wk * Math.max(0, Math.min(100, +v)); }
  return { v: t ? Math.round(s / t) : null, miss };
}
const score = n => scoreInfo(n).v ?? 0;
const incomplete = n => scoreInfo(n).miss.length > 0;
function level(sc) { const t = cfg().thresholds; return sc >= t.critica ? 'critica' : sc >= t.alta ? 'alta' : sc >= t.media ? 'media' : sc >= t.baja ? 'baja' : 'informativa'; }
const lvName = k => (LV.find(x => x[0] === k) || [, ''])[1];
const needsReview = n => { const l = level(score(n)); return (l === 'critica' && n.confianza !== 'alta') || (l === 'alta' && n.confianza === 'baja') || n.verificado === false; };
const sorted = list => [...list].sort((a, b) => score(b) - score(a) || String(b.fechaPublicacion).localeCompare(String(a.fechaPublicacion)));
const byDate = list => [...list].sort((a, b) => String(b.fechaPublicacion || b.fechaDeteccion).localeCompare(String(a.fechaPublicacion || a.fechaDeteccion)));
const newsById = id => D('news').find(n => n.id === id);
const compById = id => D('competitors').find(c => c.id === id);
const short = n => n.titularCorto || n.titular;
const dek = n => n.bajadaEditorial || n.subtitulo || n.resumen || '';
const mins = n => +n.tiempoLectura || Math.max(2, Math.round(String([n.resumen, n.descripcion, n.contexto, n.impactoCesde].join(' ')).split(/\s+/).length / 200));

/* ---------- personal state ---------- */
const isRead = n => S.prefs.read.includes(n.id), isFav = n => S.prefs.fav.includes(n.id), isLater = n => S.prefs.later.includes(n.id);
function newSince() { return S.prefs.prevVisit || fmtShift(today(), -2); }
function isNew(n) { return String(n.fechaDeteccion || '') > newSince() && !arr(S.prefs.seenNew).includes(n.id); }
function novedades() { const L = byDate(D('news').filter(n => isNew(n) && !isRead(n))), by = {}; for (const n of L) (by[n.categoria] = by[n.categoria] || []).push(n); return { L, by, since: newSince() }; }
const pubDay = n => String(n.fechaPublicacion || '').slice(0, 10);
function pubDates() { const m = {}; for (const n of D('news')) { const d = pubDay(n); if (/^\d{4}-\d{2}-\d{2}$/.test(d)) m[d] = (m[d] || 0) + 1; } return Object.entries(m).sort((a, b) => b[0].localeCompare(a[0])); }
function fmtShift(d, k) { const x = pd(d); x.setDate(x.getDate() + k); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }

/* ---------- editions (alcance estricto por newsIds) ---------- */
const ORD = { diaria: 0, semanal: 1, mensual: 2, especial: 3 };
const eds = () => [...D('editions')].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)) || (ORD[a.tipo] ?? 9) - (ORD[b.tipo] ?? 9));
const edById = id => D('editions').find(e => e.id === id);
const edNews = ed => arr(ed?.newsIds).map(newsById).filter(Boolean);
const edName = e => `${TIPOS_ED[e.tipo] || 'Edición'} Nº ${e.numero ?? '—'}`;
const latestDaily = () => eds().find(e => e.tipo === 'diaria') || eds()[0] || null;
const edTitle = e => e.tituloEditorial || edName(e);
function edLead(ed) { const list = edNews(ed); return newsById(ed?.lead) && arr(ed.newsIds).includes(ed.lead) ? newsById(ed.lead) : pickLead(list); }
function pickLead(list) { const cw = { alta: 1, media: .9, baja: .75 }; return [...list].sort((a, b) => (score(b) * (cw[b.confianza] || .8) + (imgSrc(b) ? 4 : 0) - (needsReview(b) ? 8 : 0)) - (score(a) * (cw[a.confianza] || .8) + (imgSrc(a) ? 4 : 0) - (needsReview(a) ? 8 : 0)))[0]; }
const newerThan = ed => byDate(D('news').filter(n => String(n.fechaDeteccion || n.fechaPublicacion) > String(ed.fecha) && !arr(ed.newsIds).includes(n.id)));

/* ---------- alerts: una por noticia, con vigencia y clase ---------- */
function alerts() {
  const a = cfg().alertas, vd = +a.vigenciaDias || 30, t = today();
  return sorted(D('news').filter(n => score(n) >= (+a.umbral || 75) && arr(a.naturalezas).includes(n.naturaleza) && arr(a.categorias).includes(n.categoria))).map(n => {
    const st = D('alerts')['a-' + n.id] || {}, ref = n.fechaEvento && n.fechaEvento <= t ? n.fechaEvento : (n.fechaPublicacion || n.fechaDeteccion);
    const futuro = n.fechaEvento && n.fechaEvento > t, vigente = futuro || days(ref, t) <= vd, l = level(score(n));
    const clase = needsReview(n) ? 'verificar' : vigente && (l === 'critica' || +n.criterios?.urgencia >= 80) ? 'urgente' : (n.categoria === 'competencia' || n.naturaleza === 'movimiento') ? 'competitivo' : 'seguimiento';
    return { id: 'a-' + n.id, n, estado: st.estado || 'nueva', at: st.at, hist: arr(st.hist), read: S.prefs.readAlerts.includes('a-' + n.id), vigente, futuro, clase };
  });
}

/* ---------- images ---------- */
function imgSrc(o, field = 'imagen') { const u = String(o?.[field] || ''); return /^img\/[\w.-]+$/.test(u) || /^\/_blob\/[\w-]+$/.test(u) ? u : ''; }
const IMG_LABEL = { 'ilustracion-ia': 'Ilustración IA', fotografia: 'Fotografía', 'recurso-institucional': 'Recurso institucional', infografia: 'Infografía', 'ilustracion-svg': 'Ilustración' };
function media(n, o = {}) {
  const src = imgSrc(n), alt = n.imagenAlt || `Ilustración sobre ${CATS[n.categoria]?.n || 'la noticia'}`;
  const pic = src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-fb="${esc(n.categoria)}|${esc(n.id)}">` : newsPoster(n, { alt: alt + '. Portada con el dato principal de la noticia' });
  const cr = o.credit !== false && src && n.imagenTipo === 'ilustracion-ia' ? `<span class="cr">Ilustración IA</span>` : '';
  return `<div class="media${o.cls ? ' ' + o.cls : ''}"${o.ratio ? ` style="aspect-ratio:${o.ratio}"` : ''}>${pic}${cr}${o.save ? saveBtn(n) : ''}</div>`;
}
const ICON = {
  bm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>', pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>', stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/></svg>',
  chev: '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  later: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 6v6l4 2"/><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
};
const saveBtn = n => `<button class="save" data-fav="${esc(n.id)}" aria-pressed="${isFav(n)}" aria-label="${isFav(n) ? 'Quitar de guardados' : 'Guardar'}: ${esc(short(n))}">${ICON.bm}</button>`;
function coverSVG(ed) {
  const lead = edLead(ed), href = imgSrc(ed, 'portada') || (ed.plantillaPortada === 'A' || ed.tipo === 'diaria' ? imgSrc(lead || {}) : '');
  return cover(ed, href ? { href } : null, lead?.categoria || 'mercado', fd(ed.fecha));
}

/* ---------- level & chips ---------- */
const chip = k => CATS[k] ? `<a class="chip" href="#${k}" style="--c:${CATS[k].c}"><i></i>${esc(CATS[k].n)}</a>` : '';
function badges(n, o = {}) {
  const l = level(score(n)), out = [];
  if (o.cat !== false) out.push(chip(n.categoria));
  if (l === 'critica' || l === 'alta') out.push(`<span class="pill ${l === 'critica' ? 'crit' : 'alta'}">Importancia ${lvName(l).toLowerCase()}</span>`);
  if (needsReview(n)) out.push('<span class="pill rev">Por verificar</span>');
  if (incomplete(n)) out.push('<span class="pill rev">Calificación incompleta</span>');
  if (isNew(n)) out.push('<span class="pill new">Nuevo</span>');
  return `<div class="chips">${out.join('')}</div>`;
}
const metaLine = n => `<div class="meta"><span>${esc(n.fuente || '')}</span><span>${fd(n.fechaPublicacion)}</span><span>${mins(n)} min de lectura</span>${isRead(n) ? '' : '<span>Sin leer</span>'}</div>`;

/* ---------- toast ---------- */
function toast(t) { const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 3400); }

/* ---------- voz (Web Speech API del navegador) ---------- */
const TTS = {
  ok: typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined', voices: [], rate: 1, voice: '', state: 'idle', key: '', chunks: [], idx: 0, err: '',
  init() { if (!this.ok) return; const load = () => { try { this.voices = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); } catch { this.voices = []; } }; load(); try { speechSynthesis.addEventListener('voiceschanged', () => { load(); ttsRefresh(); }); } catch { } },
  speak(key, text) { this.stop(); const parts = String(text).replace(/\s+/g, ' ').match(/[^.!?;:]+[.!?;:]*/g) || [String(text)]; this.chunks = []; let cur = ''; for (const p of parts) { if ((cur + p).length > 220 && cur) { this.chunks.push(cur); cur = p; } else cur += p; } if (cur) this.chunks.push(cur); this.key = key; this.idx = 0; this.err = ''; this.state = 'playing'; this.next(); },
  next() { if (this.idx >= this.chunks.length) { this.state = 'idle'; ttsRefresh(); return; } const u = new SpeechSynthesisUtterance(this.chunks[this.idx]); u.lang = 'es-CO'; u.rate = this.rate; const v = this.voices.find(v => v.name === this.voice) || this.voices.find(v => /es-(CO|419|MX|US)/i.test(v.lang)) || this.voices[0]; if (v) u.voice = v; u.onend = () => { if (this.state === 'playing') { this.idx++; this.next(); } }; u.onerror = e => { if (!/interrupted|canceled/.test(e.error)) { this.state = 'idle'; this.err = 'El visor no permitió reproducir la voz.'; ttsRefresh(); } }; try { speechSynthesis.speak(u); } catch { this.state = 'idle'; this.err = 'El visor no permitió reproducir la voz.'; } ttsRefresh(); },
  pause() { try { speechSynthesis.pause(); } catch { } this.state = 'paused'; ttsRefresh(); },
  resume() { try { speechSynthesis.resume(); } catch { } this.state = 'playing'; ttsRefresh(); },
  stop() { this.state = 'idle'; try { speechSynthesis.cancel(); } catch { } ttsRefresh(); },
};
function ttsUI(key) {
  if (!TTS.ok) return `<div class="tts"><span class="note">La lectura en voz alta no está disponible en este visor.</span></div>`;
  const on = TTS.key === key && TTS.state !== 'idle';
  return `<div class="tts" data-ttsbox="${esc(key)}">${!on ? `<button class="btn" data-tts="play" data-k="${esc(key)}">${ICON.play}Escuchar</button>` : TTS.state === 'paused' ? `<button class="btn" data-tts="resume" data-k="${esc(key)}">${ICON.play}Continuar</button>` : `<button class="btn" data-tts="pause" data-k="${esc(key)}">${ICON.pause}Pausar</button>`}${on ? `<button class="btn" data-tts="stop" data-k="${esc(key)}">${ICON.stop}Detener</button>` : ''}
   <label class="sr" for="rate-${esc(key)}">Velocidad</label><select id="rate-${esc(key)}" data-ttsrate>${[.8, 1, 1.2, 1.5].map(r => `<option value="${r}" ${TTS.rate === r ? 'selected' : ''}>${String(r).replace('.', ',')}×</option>`).join('')}</select>
   ${TTS.voices.length > 1 ? `<label class="sr" for="voice-${esc(key)}">Voz</label><select id="voice-${esc(key)}" data-ttsvoice><option value="">Voz automática</option>${TTS.voices.map(v => `<option ${TTS.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : ''}
   ${TTS.err && TTS.key === key ? `<span class="note">${esc(TTS.err)}</span>` : !TTS.voices.length ? '<span class="note">Sin voz en español instalada: se usará la voz del sistema.</span>' : ''}</div>`;
}
function ttsRefresh() { for (const b of $$('[data-ttsbox]')) b.outerHTML = ttsUI(b.dataset.ttsbox); }

/* ---------- capabilities ---------- */
const use = n => window.claude?.use ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null);
const CACHE_KEY = 'ci-cache-v1', lastDet = o => arr(o?.news).map(n => String(n.fechaDeteccion || '')).sort().pop() || '';
async function loadSnapshot(mode) {
  let pack = null, cache = null;
  try { const r = await fetch(SNAPSHOT); if (r.ok) pack = san(await r.json()); } catch { }
  try { cache = san(JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')); } catch { }
  const useCache = cache && arr(cache.news).length && (!pack || lastDet(cache) >= lastDet(pack));
  S.snap = useCache ? cache : pack || { news: [], competitors: [], sources: [], editions: [], runs: [] };
  S.snapSrc = useCache ? 'cache' : 'paquete'; S.snapAt = useCache ? cache.at : (pack?.generado || '');
  if (S.mode !== 'db') S.mode = mode; render();
}
let cacheT = null;
function saveCache() {
  clearTimeout(cacheT); cacheT = setTimeout(() => {
    const strip = l => arr(l).map(({ _v, ...x }) => x);
    const o = { at: nowIso(), news: strip(S.d.news), competitors: strip(S.d.competitors), sources: strip(S.d.sources), editions: strip(S.d.editions), runs: strip(S.d.runs), movimientos: strip(S.d.movimientos), vigilancia: strip(S.d.vigilancia), config: S.d.cfg || null };
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(o)); } catch { try { localStorage.removeItem(CACHE_KEY); } catch { } }
  }, 3000);
}
function mergePrefs(p) {
  if (!p) return; const P = S.prefs, u = (a, b) => [...new Set([...arr(a), ...arr(b)])];
  P.read = u(p.read, P.read).slice(-3000); P.readAlerts = u(p.readAlerts, P.readAlerts); P.fav = Array.isArray(p.fav) ? p.fav : P.fav; P.later = Array.isArray(p.later) ? p.later : P.later; P.savedEds = Array.isArray(p.savedEds) ? p.savedEds : P.savedEds;
  P.history = { ...(p.history || {}), ...P.history }; if (p.interests) P.interests = { ...P.interests, ...p.interests };
  P.lastVisit = [P.lastVisit, p.lastVisit].sort().pop() || ''; P.prevVisit = P.prevVisit || p.prevVisit || ''; P.seenNew = [...new Set([...arr(P.seenNew), ...arr(p.seenNew)])].slice(-2000); if (p.fs) P.fs = p.fs;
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
  const col = (name, key, map) => db.collection(name).onSnapshot(s => { S.d[key] = map ? map(s) : s.docs.map(d => { const x = san(d.data() || {}); return { ...x, id: typeof x.id === 'string' && x.id ? x.id : d.id, _v: d.id }; }); S.got[key] = S.got[key] || !s.metadata.fromCache || s.docs.length > 0; settle(T); }, e => { if (e.code !== 'revoked') console.warn(name, e.code); S.got[key] = true; settle(T, true); });
  col('news', 'news'); col('competitors', 'competitors'); col('sources', 'sources'); col('editions', 'editions'); col('runs', 'runs'); col('notes', 'notes'); col('acciones', 'acciones'); col('movimientos', 'movimientos'); col('vigilancia', 'vigilancia');
  col('alerts', 'alerts', s => Object.fromEntries(s.docs.map(d => [d.id, san(d.data() || {})])));
  db.doc('config/main').onSnapshot(s => { S.d.cfg = s.exists ? san(s.data()) : null; S.got.cfg = true; settle(T); }, () => { S.got.cfg = true; });
  if (S.uid) db.doc(`data/users/${S.uid}/prefs`).onSnapshot(s => { if (s.exists && !s.metadata.hasPendingWrites) { mergePrefs(s.data()); renderChrome(); } }, () => { });
}
let rT = null;
function settle(T, err) {
  if (S.got.news) { clearTimeout(T); if (S.d.news.length) { S.mode = 'db'; saveCache(); } else if (S.mode !== 'vacio') { S.mode = err ? 'error' : 'vacio'; loadSnapshot(S.mode); return; } }
  const ae = document.activeElement; if (ae && $('#main').contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) { renderChrome(); return; }
  clearTimeout(rT); rT = setTimeout(render, 80);
}

/* ---------- writes ---------- */
const q = {}; function w(path, fn) { q[path] = (q[path] || Promise.resolve()).catch(() => { }).then(fn); return q[path]; }
/* lee la versión vigente justo antes de escribir, para no pisar cambios de otra persona */
async function fresh(path) { const s = await S.db.doc(path).get(); return s?.exists ? san(s.data() || {}) : null; }
class Conflict extends Error { constructor() { super('conflict'); this.code = 'conflict'; S.conflict = true; } }
async function guard(p, ok) { try { await p; if (ok) toast(ok); return true; } catch (e) { toast(e?.code === 'conflict' ? 'Otra persona cambió este registro mientras editabas. Recargué la versión vigente: revisa y vuelve a guardar.' : e?.code === 'quota_exceeded' ? 'La base de datos está llena: elimina registros antiguos.' : e?.code === 'invalid_argument' ? 'No tienes permiso para escribir aquí o el dato no es válido.' : 'No se pudo guardar. Intenta de nuevo.'); console.warn('write', e?.code || e); return false; } }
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

/* ---------- IA (capacidad sample) ---------- */
async function askAI(input, tools, onText) {
  const sample = await use('sample'); if (!sample) throw { code: 'not_granted' };
  const r = await sample(input, { tools, cache: false, onText: onText ? ({ text }) => onText(text) : undefined }); return r.text || '';
}
const aiErr = e => e?.code === 'rate_limited' ? 'Límite de consultas alcanzado. Intenta en unos minutos.' : e?.code === 'not_granted' ? 'Este visor no permite consultar a Claude o el permiso fue rechazado.' : 'No se pudo completar la consulta: ' + (e?.message || 'error');
const compact = n => ({ id: n.id, titular: n.titular, categoria: n.categoria, naturaleza: n.naturaleza, importancia: scoreInfo(n).v, nivel: lvName(level(score(n))), confianza: n.confianza, institucion: n.institucion, fechaPublicacion: n.fechaPublicacion, fuente: n.fuente, url: arr(n.fuentes)[0]?.url, resumen: n.resumen });
