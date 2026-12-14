/* Cesde Intelligence 2.0 · arte editorial
   Ilustraciones SVG originales por categoría (con variación por noticia) y plantillas de portada A/B/C/D.
   Todo el texto que entra aquí se escapa con escA(). Ninguna imagen remota. */
const escA = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ART_C = { ink: '#17171C', mag: '#DB2771', mor: '#652D90', agua: '#94D8BE', nar: '#FF5D31', azul: '#1CB8FF', lim: '#CDF42A', cre: '#FFFFFF', papel: '#FAF9F6' };
const ART_THEME = {
  competencia: { bg: '#FBE4EC', a: ART_C.mag, b: ART_C.mor, c: ART_C.nar },
  mercado: { bg: '#EDE5F4', a: ART_C.mor, b: ART_C.mag, c: ART_C.agua },
  tendencias: { bg: '#E2F2FB', a: ART_C.azul, b: ART_C.mor, c: ART_C.lim },
  estudiantes: { bg: '#FFE9E0', a: ART_C.nar, b: ART_C.mor, c: ART_C.agua },
  empleabilidad: { bg: '#E3F3EC', a: '#2F9E76', b: ART_C.mor, c: ART_C.nar },
  reformas: { bg: '#EEEBE6', a: ART_C.mor, b: ART_C.ink, c: ART_C.mag },
  marketing: { bg: '#FBE8F5', a: ART_C.mag, b: ART_C.mor, c: ART_C.nar },
  innovacion: { bg: '#F1F9D2', a: '#5C7A00', b: ART_C.mor, c: ART_C.azul },
  oportunidades: { bg: '#FDEEE6', a: ART_C.nar, b: ART_C.mag, c: ART_C.mor },
};
function artSeed(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
const artDots = (id, col, op = .18) => `<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="${col}" opacity="${op}"/></pattern>`;

/* Each motif draws inside an 800×500 box. r() is the seeded random, t is the theme. */
const MOTIFS = {
  competencia(r, t) {
    const lanes = [0, 1, 2].map(i => { const y = 330 + i * 46; return `<path d="M-20 ${y} C 220 ${y - 40 - i * 20}, 470 ${y - 150 + i * 18}, 820 ${y - 210 + i * 30}" stroke="${[t.a, t.b, t.c][i]}" stroke-width="30" fill="none" stroke-linecap="round" opacity=".92"/>`; }).join('');
    const runners = [0, 1, 2].map(i => { const x = 300 + r() * 380, y = 330 + i * 46 - (x / 820) * (150 - i * 18) - 18; return `<circle cx="${x}" cy="${y}" r="${22 - i * 2}" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5"/><circle cx="${x + 6}" cy="${y - 6}" r="5" fill="${ART_C.ink}"/>`; }).join('');
    return `<circle cx="${560 + r() * 120}" cy="150" r="120" fill="${t.c}" opacity=".35"/>${lanes}${runners}<g transform="translate(690 70)"><rect x="0" y="0" width="8" height="120" rx="4" fill="${ART_C.ink}"/><path d="M8 6 h70 l-16 22 l16 22 h-70z" fill="${t.a}"/></g>`;
  },
  mercado(r, t) {
    const b = [[90, 240, 150, 200, t.b], [255, 170, 170, 270, t.a], [440, 210, 140, 230, ART_C.cre], [595, 260, 130, 180, t.c]];
    const blocks = b.map(([x, y, w, h, c], i) => { let win = ''; for (let yy = y + 26; yy < y + h - 30; yy += 36) for (let xx = x + 20; xx < x + w - 26; xx += 34) win += `<rect x="${xx}" y="${yy}" width="18" height="22" rx="3" fill="${c === ART_C.cre ? t.b : ART_C.cre}" opacity="${c === ART_C.cre ? .7 : .55}"/>`; return `<rect x="${x + 10}" y="${y + 10}" width="${w}" height="${h}" rx="10" fill="${ART_C.ink}" opacity=".12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="${ART_C.ink}" stroke-width="${c === ART_C.cre ? 4 : 0}"/>${win}`; }).join('');
    const cx = 340 + r() * 40;
    return `<circle cx="${640 + r() * 60}" cy="120" r="64" fill="${ART_C.lim}" opacity=".85"/>${blocks}<g transform="translate(${cx} 92)"><path d="M0 40 L110 0 L220 40 L110 80 Z" fill="${ART_C.ink}"/><path d="M50 60 v40 q60 30 120 0 v-40 L110 80z" fill="${ART_C.ink}" opacity=".85"/><path d="M200 46 v60" stroke="${t.c}" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="112" r="10" fill="${t.c}"/></g><rect x="0" y="460" width="800" height="40" fill="${ART_C.ink}" opacity=".08"/>`;
  },
  tendencias(r, t) {
    const wave = (y, a, c, o) => { let d = `M0 ${y}`; for (let x = 0; x <= 800; x += 40) d += ` L${x} ${y + Math.sin(x / 90 + a) * 26}`; return `<path d="${d} L800 500 L0 500Z" fill="${c}" opacity="${o}"/>`; };
    const pts = [[80, 380], [230, 330], [360, 345], [500, 250], [640, 205], [740, 110]].map(([x, y]) => [x, y - r() * 20]);
    return `${wave(300, r() * 6, t.a, .28)}${wave(360, r() * 6, t.b, .32)}${wave(420, r() * 6, t.a, .55)}<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${ART_C.ink}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === pts.length - 1 ? 16 : 10}" fill="${i === pts.length - 1 ? t.c : ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5"/>`).join('')}${[[150, 120], [330, 170], [560, 90]].map(([x, y]) => `<path d="M${x} ${y - 22} L${x + 6} ${y - 6} L${x + 22} ${y} L${x + 6} ${y + 6} L${x} ${y + 22} L${x - 6} ${y + 6} L${x - 22} ${y} L${x - 6} ${y - 6}Z" fill="${t.b}"/>`).join('')}`;
  },
  estudiantes(r, t) {
    const cols = [t.a, t.b, t.c, ART_C.cre, ART_C.ink];
    const people = [0, 1, 2, 3, 4].map(i => { const x = 110 + i * 145, h = 170 + r() * 60, c = cols[(i + Math.floor(r() * 5)) % 5]; return `<rect x="${x - 55}" y="${470 - h}" width="110" height="${h + 40}" rx="55" fill="${c}" stroke="${ART_C.ink}" stroke-width="${c === ART_C.cre ? 4 : 0}"/><circle cx="${x}" cy="${470 - h - 52}" r="40" fill="${i % 2 ? '#C98B6B' : '#8A5A44'}"/><path d="M${x - 40} ${470 - h - 62} q40 -50 80 0" fill="${ART_C.ink}"/>`; }).join('');
    return `<circle cx="400" cy="210" r="190" fill="${t.a}" opacity=".16"/><g transform="translate(${470 + r() * 120} 50)"><rect width="170" height="96" rx="20" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5"/><path d="M40 96 l-10 34 l40 -34z" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5" stroke-linejoin="round"/><rect x="24" y="28" width="110" height="10" rx="5" fill="${t.b}"/><rect x="24" y="54" width="76" height="10" rx="5" fill="${t.a}"/></g>${people}`;
  },
  empleabilidad(r, t) {
    const steps = [0, 1, 2, 3, 4].map(i => `<rect x="${120 + i * 110}" y="${400 - i * 62}" width="${560 - i * 110}" height="${62 + i * 62}" fill="${i % 2 ? t.a : t.b}" opacity="${.55 + i * .1}"/>`).join('');
    const bx = 560 + r() * 40;
    return `<circle cx="180" cy="140" r="${80 + r() * 30}" fill="${ART_C.lim}" opacity=".8"/>${steps}<rect x="120" y="460" width="560" height="10" fill="${ART_C.ink}" opacity=".15"/><g transform="translate(${bx} 70)"><rect x="0" y="30" width="150" height="104" rx="14" fill="${t.c}" stroke="${ART_C.ink}" stroke-width="5"/><path d="M48 30 v-16 a10 10 0 0 1 10 -10 h34 a10 10 0 0 1 10 10 v16" fill="none" stroke="${ART_C.ink}" stroke-width="6"/><rect x="0" y="70" width="150" height="8" fill="${ART_C.ink}"/><rect x="64" y="64" width="22" height="22" rx="4" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="4"/></g><g transform="translate(${190 + r() * 40} ${300})"><circle r="26" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5"/><path d="M-10 0 l7 8 l14 -16" stroke="${t.b}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  },
  reformas(r, t) {
    const rot = -6 + r() * 6;
    let lines = ''; for (let i = 0; i < 9; i++) lines += `<rect x="60" y="${80 + i * 30}" width="${180 - (i % 3) * 30}" height="10" rx="5" fill="${ART_C.ink}" opacity="${i === 0 ? .9 : .22}"/>`;
    let rays = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; rays += `<path d="M${Math.cos(a) * 70} ${Math.sin(a) * 70} L${Math.cos(a + .13) * 86} ${Math.sin(a + .13) * 86} L${Math.cos(a + .26) * 70} ${Math.sin(a + .26) * 70}" fill="${t.c}"/>`; }
    return `<rect x="0" y="380" width="800" height="120" fill="${ART_C.ink}" opacity=".07"/><g transform="translate(250 60) rotate(${rot})"><rect x="12" y="14" width="300" height="380" rx="12" fill="${ART_C.ink}" opacity=".14"/><rect width="300" height="380" rx="12" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="5"/>${lines}</g><g transform="translate(${520 + r() * 30} 330)">${rays}<circle r="72" fill="${t.c}"/><circle r="54" fill="none" stroke="${ART_C.cre}" stroke-width="4"/><path d="M0 -26 L8 -8 L27 -8 L12 4 L18 23 L0 12 L-18 23 L-12 4 L-27 -8 L-8 -8Z" fill="${ART_C.cre}"/></g><g transform="translate(150 120) rotate(${38 + r() * 10})"><rect x="0" y="0" width="22" height="230" rx="11" fill="${t.a}"/><path d="M0 230 l11 40 l11 -40z" fill="${ART_C.ink}"/><rect x="0" y="30" width="22" height="12" fill="${ART_C.lim}"/></g>`;
  },
  marketing(r, t) {
    const arcs = [0, 1, 2].map(i => `<path d="M${560 + i * 50} ${170 - i * 40} a ${70 + i * 55} ${70 + i * 55} 0 0 1 0 ${150 + i * 90}" fill="none" stroke="${[t.a, t.b, t.c][i]}" stroke-width="12" stroke-linecap="round"/>`).join('');
    let conf = ''; for (let i = 0; i < 16; i++) { const x = 480 + r() * 300, y = 40 + r() * 420; conf += i % 2 ? `<circle cx="${x}" cy="${y}" r="${5 + r() * 6}" fill="${[t.a, t.b, t.c, ART_C.lim][i % 4]}"/>` : `<rect x="${x}" y="${y}" width="16" height="7" rx="3" fill="${[t.c, t.a, ART_C.azul][i % 3]}" transform="rotate(${r() * 180} ${x} ${y})"/>`; }
    return `<circle cx="300" cy="260" r="200" fill="${t.a}" opacity=".12"/>${conf}${arcs}<g transform="translate(150 150) rotate(-8)"><path d="M120 60 L380 -20 L380 260 L120 180Z" fill="${t.a}" stroke="${ART_C.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="40" y="56" width="90" height="128" rx="18" fill="${ART_C.ink}"/><ellipse cx="380" cy="120" rx="34" ry="140" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="6"/><path d="M90 184 l30 120 h46 l-20 -112" fill="${t.b}" stroke="${ART_C.ink}" stroke-width="6" stroke-linejoin="round"/></g>`;
  },
  innovacion(r, t) {
    const nodes = []; for (let i = 0; i < 9; i++) nodes.push([80 + (i % 3) * 120 + r() * 30, 90 + Math.floor(i / 3) * 120 + r() * 30]);
    let wires = ''; nodes.forEach(([x, y], i) => { const [x2, y2] = nodes[(i + 1 + (i % 2)) % nodes.length]; wires += `<path d="M${x} ${y} H${(x + x2) / 2} V${y2} H${x2}" fill="none" stroke="${i % 2 ? t.b : ART_C.ink}" stroke-width="6" opacity=".55"/>`; });
    return `${wires}${nodes.map(([x, y], i) => `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" rx="8" fill="${i % 3 ? ART_C.cre : t.c}" stroke="${ART_C.ink}" stroke-width="5"/>`).join('')}<g transform="translate(${560 + r() * 30} 220)">${[150, 115, 85].map((rr, i) => `<circle r="${rr}" fill="${ART_C.lim}" opacity="${.18 + i * .2}"/>`).join('')}<circle cy="-20" r="70" fill="${ART_C.cre}" stroke="${ART_C.ink}" stroke-width="6"/><path d="M-22 -10 q22 -40 44 0 M0 -30 v70" stroke="${t.a}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-34" y="52" width="68" height="22" rx="6" fill="${ART_C.ink}"/><rect x="-26" y="80" width="52" height="16" rx="6" fill="${ART_C.ink}" opacity=".8"/></g>`;
  },
  oportunidades(r, t) {
    let rays = ''; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .2; rays += `<path d="M400 330 L${400 + Math.cos(a - .05) * 520} ${330 + Math.sin(a - .05) * 520} L${400 + Math.cos(a + .05) * 520} ${330 + Math.sin(a + .05) * 520}Z" fill="${i % 2 ? ART_C.lim : t.a}" opacity=".22"/>`; }
    const stones = [0, 1, 2, 3].map(i => `<ellipse cx="${400 + (i % 2 ? 40 : -40) * (r() + .4)}" cy="${470 - i * 30}" rx="${70 - i * 12}" ry="${14 - i * 2}" fill="${[t.b, t.a, t.c, ART_C.ink][i]}" opacity=".85"/>`).join('');
    return `${rays}<path d="M300 380 V180 a100 100 0 0 1 200 0 V380Z" fill="${ART_C.ink}"/><path d="M320 380 V184 a80 80 0 0 1 160 0 V380Z" fill="${ART_C.cre}"/><path d="M320 380 V184 a80 80 0 0 1 80 -80 V380Z" fill="${ART_C.lim}" opacity=".6"/><circle cx="400" cy="230" r="${34 + r() * 10}" fill="${t.a}"/>${stones}`;
  },
};

/* illus(key, seed, opts): editorial illustration. key = category; seed = news id for variation. */
function illus(key, seed = key, opts = {}) {
  const t = ART_THEME[key] || ART_THEME.mercado, r = artSeed(seed + key), m = MOTIFS[key] || MOTIFS.mercado, pid = 'd' + Math.floor(r() * 1e9);
  const flip = key !== 'tendencias' && r() > .55 ? ' transform="translate(800 0) scale(-1 1)"' : '';
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="${opts.fit || 'xMidYMid slice'}" role="img" aria-label="${escA(opts.alt || 'Ilustración editorial')}" xmlns="http://www.w3.org/2000/svg"><defs>${artDots(pid, t.b)}</defs><rect width="800" height="500" fill="${t.bg}"/><rect x="${r() > .5 ? 0 : 520}" y="0" width="280" height="500" fill="url(#${pid})"/><g${flip}>${m(r, t)}</g></svg>`;
}

/* ---------- per-news poster: uses the story's own figure, institution and topic ---------- */
function newsPoster(n, opts = {}) {
  const key = n.categoria, t = ART_THEME[key] || ART_THEME.mercado, r = artSeed(n.id + key), m = MOTIFS[key] || MOTIFS.mercado, pid = 'p' + Math.floor(r() * 1e9);
  const v = Math.floor(artSeed('v' + n.id)() * 3);
  const P = [{ bg: t.bg, fig: t.b, cap: ART_C.ink, inst: t.a, bar: t.a, dot: t.b, foot: ART_C.ink },
             { bg: ART_C.ink, fig: '#FFFFFF', cap: '#E9E6F0', inst: ART_C.lim, bar: t.a, dot: '#FFFFFF', foot: '#FFFFFF' },
             { bg: t.a, fig: '#FFFFFF', cap: '#FFFFFF', inst: ART_C.lim, bar: '#FFFFFF', dot: '#FFFFFF', foot: '#FFFFFF' }][v];
  const d = (n.datosDestacados || [])[0] || (n.cifra ? { valor: n.cifra, etiqueta: n.cifraTexto } : null);
  const inst = String(n.institucion || '').split('·')[0].trim().toUpperCase().slice(0, 34);
  const fig = d ? String(d.valor) : '', fs = fig.length <= 4 ? 150 : fig.length <= 7 ? 116 : fig.length <= 10 ? 84 : 62;
  const cap = d ? wrapA(d.etiqueta, 30).slice(0, 3) : [];
  const head = !d ? wrapA(n.titularCorto || n.titular, 18).slice(0, 4) : [];
  const fam = "'DM Serif Display', Georgia, serif", sans = "Manrope, 'Segoe UI', sans-serif";
  const body = d
    ? `<text x="52" y="${150 + fs * .78}" font-family="${fam}" font-size="${fs}" fill="${P.fig}" letter-spacing="-1">${escA(fig)}</text><rect x="54" y="${172 + fs * .78}" width="64" height="6" rx="3" fill="${P.bar}"/><text x="52" y="${222 + fs * .78}" font-family="${sans}" font-weight="600" font-size="26" fill="${P.cap}" opacity=".88">${tsp(cap, 52, 26, 1.3)}</text>`
    : `<text x="52" y="168" font-family="${fam}" font-size="50" fill="${P.fig}">${tsp(head, 52, 50, 1.08)}</text>`;
  const right = r() > .5;
  if (opts.tall) return posterTall(n, P, t, m, r, pid, v, d, inst, opts);
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="${opts.fit || 'xMinYMid slice'}" role="img" aria-label="${escA(opts.alt || '')}" xmlns="http://www.w3.org/2000/svg"><defs>${artDots(pid, P.dot, v ? .12 : .14)}</defs><rect width="800" height="500" fill="${P.bg}"/><rect x="470" y="0" width="330" height="500" fill="url(#${pid})"/>${v ? `<circle cx="${right ? 690 : 640}" cy="${right ? 120 : 380}" r="150" fill="${v === 1 ? t.a : ART_C.ink}" opacity="${v === 1 ? .9 : .18}"/>` : ''}<g transform="translate(455 120) scale(.46)">${m(r, t)}</g>
  <text x="52" y="92" font-family="${sans}" font-weight="800" font-size="19" letter-spacing="2.5" fill="${P.inst}">${escA(inst)}</text>${body}
  <text x="52" y="462" font-family="${sans}" font-weight="700" font-size="15" letter-spacing="1" fill="${P.foot}" opacity=".6">CESDE INTELLIGENCE</text></svg>`;
}

function posterTall(n, P, t, m, r, pid, v, d, inst, opts) {
  const fam = "'DM Serif Display', Georgia, serif", sans = "Manrope, 'Segoe UI', sans-serif";
  const fig = d ? String(d.valor) : '', fs = fig.length <= 4 ? 190 : fig.length <= 7 ? 128 : fig.length <= 10 ? 92 : 68;
  const cap = d ? wrapA(d.etiqueta, 24).slice(0, 4) : [], head = !d ? wrapA(n.titularCorto || n.titular, 14).slice(0, 5) : [];
  const fy = 250 + fs * .8;
  const body = d
    ? `<text x="48" y="${fy}" font-family="${fam}" font-size="${fs}" fill="${P.fig}" letter-spacing="-1">${escA(fig)}</text><rect x="50" y="${fy + 28}" width="72" height="7" rx="3.5" fill="${P.bar}"/><text x="48" y="${fy + 84}" font-family="${sans}" font-weight="600" font-size="30" fill="${P.cap}" opacity=".9">${tsp(cap, 48, 30, 1.3)}</text>`
    : `<text x="48" y="280" font-family="${fam}" font-size="62" fill="${P.fig}">${tsp(head, 48, 62, 1.08)}</text>`;
  return `<svg viewBox="0 0 600 800" preserveAspectRatio="${opts.fit || 'xMidYMid slice'}" role="img" aria-label="${escA(opts.alt || '')}" xmlns="http://www.w3.org/2000/svg"><defs>${artDots(pid, P.dot, v ? .12 : .14)}</defs><rect width="600" height="800" fill="${P.bg}"/><rect x="0" y="560" width="600" height="240" fill="url(#${pid})"/>${v ? `<circle cx="520" cy="${r() > .5 ? 120 : 680}" r="170" fill="${v === 1 ? t.a : ART_C.ink}" opacity="${v === 1 ? .85 : .18}"/>` : ''}<g transform="translate(200 560) scale(.5)">${m(r, t)}</g>
  <text x="48" y="170" font-family="${sans}" font-weight="800" font-size="22" letter-spacing="3" fill="${P.inst}">${escA(inst)}</text>${body}</svg>`;
}

/* ---------- covers ---------- */
function wrapA(text, max) { const out = []; let line = ''; for (const w of String(text || '').split(/\s+/)) { if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); } if (line) out.push(line); return out; }
const tsp = (lines, x, size, lh) => lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * lh : 0}">${escA(l)}</tspan>`).join('');
const MAST = (x, y, col, accent) => `<text x="${x}" y="${y}" font-family="Manrope, 'Segoe UI', sans-serif" font-weight="800" font-size="22" letter-spacing=".5" fill="${col}"><tspan fill="${accent}">Cesde</tspan> Intelligence</text>`;

/* ed: {tipo, numero, fecha, tituloEditorial, subtituloEditorial, temasDestacados, plantillaPortada, dato, datoTexto, serie}
   img: {href, alt} or null; fallbackKey: category for illustration; fechaTxt: formatted date */
function cover(ed, img, fallbackKey, fechaTxt) {
  const tpl = ed.plantillaPortada || ({ diaria: 'A', semanal: 'C', mensual: 'B', especial: 'D' })[ed.tipo] || 'B';
  const tipo = ({ diaria: 'Edición diaria', semanal: 'Edición semanal', mensual: 'Edición mensual', especial: 'Edición especial' })[ed.tipo] || 'Edición';
  const title = ed.tituloEditorial || tipo, sub = ed.subtituloEditorial || '', temas = (ed.temasDestacados || []).slice(0, 4);
  const meta = `${tipo} · Nº ${ed.numero ?? '—'} · ${fechaTxt || ''}`;
  const pic = (x, y, w, h, clip) => img && img.href
    ? `<image href="${escA(img.href)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"${clip ? ` clip-path="url(#${clip})"` : ''}/>`
    : `<g${clip ? ` clip-path="url(#${clip})"` : ''}><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${(fallbackKey && typeof fallbackKey === 'object' ? newsPoster(fallbackKey) : illus(fallbackKey || 'mercado', ed.id || title)).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`;
  const label = escA(`Portada: ${title}`);
  const open = `<svg viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">`;
  if (tpl === 'A') {
    const tl = wrapA(title, 20), sl = wrapA(sub, 46).slice(0, 3);
    return `${open}<defs><clipPath id="ca"><rect width="600" height="800"/></clipPath></defs>${pic(0, 0, 600, 800, 'ca')}<rect x="0" y="0" width="600" height="74" fill="${ART_C.ink}" opacity=".78"/>${MAST(32, 46, '#fff', '#F7A6C6')}<text x="568" y="46" text-anchor="end" font-family="Manrope, sans-serif" font-size="14" fill="#fff" opacity=".9">Nº ${escA(ed.numero ?? '')}</text>
<rect x="24" y="${800 - 70 - tl.length * 54 - sl.length * 24 - 60}" width="552" height="${70 + tl.length * 54 + sl.length * 24 + 36}" rx="18" fill="#FFFFFF"/>
<text y="${800 - 46 - tl.length * 54 - sl.length * 24 - 30}" font-family="Manrope, sans-serif" font-size="14" font-weight="700" fill="${ART_C.mag}"><tspan x="52">${escA(meta.toUpperCase())}</tspan></text>
<text y="${800 - 10 - tl.length * 54 - sl.length * 24 - 26}" font-family="'DM Serif Display', Georgia, serif" font-size="48" fill="${ART_C.ink}">${tsp(tl, 52, 48, 1.1)}</text>
<text y="${800 - sl.length * 24 - 40}" font-family="Manrope, sans-serif" font-size="17" fill="#4B5563">${tsp(sl, 52, 17, 1.4)}</text></svg>`;
  }
  if (tpl === 'C') {
    const tl = wrapA(title, 22), dato = String(ed.dato || ''), dl = wrapA(ed.datoTexto || '', 34).slice(0, 3);
    const serie = (ed.serie || []).slice(0, 5), mx = Math.max(1, ...serie.map(s => +s.valor || 0));
    const bars = serie.map((s, i) => { const w = 250 * (+s.valor || 0) / mx, y = 470 + i * 34; return `<text x="40" y="${y + 16}" font-family="Manrope, sans-serif" font-size="13" fill="#fff" opacity=".85">${escA(s.etiqueta)}</text><rect x="190" y="${y + 2}" width="${Math.max(4, w)}" height="18" rx="9" fill="${i === serie.length - 1 ? ART_C.lim : ART_C.agua}"/><text x="${200 + w}" y="${y + 16}" font-family="Manrope, sans-serif" font-size="13" font-weight="700" fill="#fff">${escA(s.texto || s.valor)}</text>`; }).join('');
    return `${open}<rect width="600" height="800" fill="${ART_C.mor}"/><circle cx="520" cy="170" r="220" fill="${ART_C.mag}" opacity=".35"/><rect x="0" y="0" width="600" height="800" fill="url(#dc)" /><defs>${artDots('dc', '#fff', .08)}</defs>${MAST(40, 60, '#fff', '#F7A6C6')}<text x="40" y="96" font-family="Manrope, sans-serif" font-size="14" fill="#fff" opacity=".85">${escA(meta)}</text>
<text x="40" y="270" font-family="'DM Serif Display', Georgia, serif" font-size="${dato.length > 6 ? 96 : dato.length > 4 ? 120 : 160}" fill="${ART_C.lim}">${escA(dato)}</text>
<text y="310" font-family="Manrope, sans-serif" font-size="18" fill="#fff">${tsp(dl, 40, 18, 1.35)}</text>${bars}
<text y="${serie.length ? 660 : 520}" font-family="'DM Serif Display', Georgia, serif" font-size="38" fill="#fff">${tsp(tl.slice(0, 3), 40, 38, 1.12)}</text>
<text x="40" y="770" font-family="Manrope, sans-serif" font-size="13" fill="#fff" opacity=".8">${escA(temas.join('  ·  '))}</text></svg>`;
  }
  if (tpl === 'D') {
    const tl = wrapA(title, 18), sl = wrapA(sub, 40).slice(0, 3);
    let ribbons = ''; for (let i = 0; i < 7; i++) ribbons += `<path d="M-40 ${420 + i * 46} C 160 ${360 + i * 40}, 380 ${520 + i * 20}, 660 ${380 + i * 46}" stroke="${[ART_C.lim, ART_C.cre, ART_C.nar, ART_C.mor][i % 4]}" stroke-width="22" fill="none" opacity="${.35 + (i % 3) * .2}"/>`;
    return `${open}<rect width="600" height="800" fill="${ART_C.mag}"/>${ribbons}<defs><clipPath id="cd"><circle cx="430" cy="560" r="130"/></clipPath></defs><circle cx="430" cy="560" r="140" fill="#fff"/>${pic(300, 430, 260, 260, 'cd')}${MAST(40, 60, '#fff', ART_C.lim)}
<rect x="40" y="86" width="176" height="34" rx="17" fill="${ART_C.lim}"/><text x="128" y="109" text-anchor="middle" font-family="Manrope, sans-serif" font-size="14" font-weight="800" fill="${ART_C.ink}">EDICIÓN ESPECIAL</text>
<text y="196" font-family="'DM Serif Display', Georgia, serif" font-size="54" fill="#fff">${tsp(tl, 40, 54, 1.06)}</text>
<text y="${210 + tl.length * 58}" font-family="Manrope, sans-serif" font-size="17" fill="#fff">${tsp(sl, 40, 17, 1.4)}</text>
<text x="40" y="764" font-family="Manrope, sans-serif" font-size="14" fill="#fff">${escA(meta)}</text></svg>`;
  }
  /* B · minimalista */
  const tl = wrapA(title, 17), sl = wrapA(sub, 44).slice(0, 3);
  return `${open}<rect width="600" height="800" fill="${ART_C.papel}"/><defs><clipPath id="cb"><path d="M120 800 V560 a180 180 0 0 1 360 0 V800Z"/></clipPath></defs>${MAST(40, 62, ART_C.ink, ART_C.mag)}<text x="560" y="62" text-anchor="end" font-family="Manrope, sans-serif" font-size="14" fill="#6B7280">Nº ${escA(ed.numero ?? '')}</text><rect x="40" y="84" width="520" height="2" fill="${ART_C.ink}"/>
<text y="168" font-family="'DM Serif Display', Georgia, serif" font-size="56" fill="${ART_C.ink}">${tsp(tl, 40, 56, 1.06)}</text>
<text y="${190 + tl.length * 60}" font-family="Manrope, sans-serif" font-size="17" fill="#4B5563">${tsp(sl, 40, 17, 1.45)}</text>
${pic(120, 380, 360, 420, 'cb')}<text x="40" y="770" font-family="Manrope, sans-serif" font-size="13" fill="#6B7280">${escA(meta)}</text>
<text x="40" y="${222 + tl.length * 60 + sl.length * 25}" font-family="Manrope, sans-serif" font-size="14" font-weight="700" fill="${ART_C.mag}">${escA(temas.join('  ·  '))}</text></svg>`;
}
