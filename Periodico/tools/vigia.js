/* Vigía de competencia: abre el sitio de cada competidor con un navegador real, lee textos y descarga los banners.
   Descubrir: node vigia.js sitios.json salida/   ·  sitios.json = [{ "id": "c-x", "url": "https://…" }]
   Diario:    node vigia.js g0.json salida/       ·  g0.json = documento huellas/g0: { "sitios": { "c-x": { url, paginas, huellas, claves } } }
   El diario visita esas mismas páginas y deja cambios.json (solo líneas y banners nuevos), lamina-N.png (banners nuevos),
   revisados.json y doc.json (el documento huellas/gN ya actualizado). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const hue = s => crypto.createHash('sha1').update(s.replace(/\s+/g, ' ').trim().toLowerCase()).digest('hex').slice(0, 8), DIN = /\d+:\d\d|d[ií]as? restante|visitas|carrito|^\d+$|cookies|hace \d+/i, cambios = {}, revisados = {};
const [, , inFile, out] = process.argv, doc = JSON.parse(fs.readFileSync(inFile, 'utf8')), sites = Array.isArray(doc) ? doc : Object.entries(doc.sitios).map(([id, s]) => ({ id, ...s })), MAXP = +process.env.PAGS || 4, CONC = +process.env.CONC || 5;
fs.mkdirSync(out, { recursive: true });
const WANT = [[/noticia|novedad|actualidad|sala-de-prensa/i, 5], [/curso|diplomado|educaci[oó]n[- ]continua|corta|microcred|extensi[oó]n/i, 5], [/t[eé]cnic|programa|oferta|carrera|escuela/i, 4], [/inscrip|matr[ií]cul|admision|beca|descuento|tarifa|costo|financia|convocatoria/i, 4]];
const read = () => {
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }, clean = t => (t || '').replace(/\s+/g, ' ').trim();
  const lines = new Set(); for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,a,button,li,p,strong,time')) { const t = clean(e.innerText || e.textContent); if (t.length > 3 && t.length < 260) lines.add(t); }
  const links = [...document.querySelectorAll('a[href]')].map(a => ({ t: clean(a.innerText || a.getAttribute('aria-label') || a.querySelector('img')?.alt).slice(0, 120), h: a.href })).filter(l => /^https?:/.test(l.h));
  const ban = [], add = (src, alt, w, h, y, link) => { if (/^https?:/.test(src || '') && !/logo|icon|avatar|\.svg|pixel|facebook\.com\/tr/i.test(src)) ban.push({ src, alt: clean(alt), w: Math.round(w), h: Math.round(h), y: Math.round(y), link: link || '' }); };
  const SL = '[class*=slid],[class*=carous],[class*=swiper],[class*=banner],[class*=hero],[class*=popup],[class*=modal],[id*=slid],[id*=banner],[id*=popup]';
  for (const i of document.querySelectorAll('img')) { const r = i.getBoundingClientRect(), y = r.top + scrollY, src = i.currentSrc || i.src || i.dataset.src || i.dataset.lazySrc; if ((r.width >= 480 && r.height >= 140 && y < 2600) || (i.closest(SL) && (i.naturalWidth >= 600 || !i.complete || !i.naturalWidth))) add(src, i.alt, i.naturalWidth || r.width, i.naturalHeight || r.height, y, i.closest('a')?.href); }
  for (const e of document.querySelectorAll('section,div,a,li,rs-sbg,rs-slide')) { const b = getComputedStyle(e).backgroundImage, m = b && b.match(/url\("?([^")]+)"?\)/); if (m) { const r = e.getBoundingClientRect(), y = r.top + scrollY; if ((r.width >= 480 && r.height >= 200 && y < 1600) || e.closest(SL)) add(m[1], '', r.width, r.height, y, e.closest('a')?.href); } }
  return { title: document.title, lines: [...lines].slice(0, 700), links, ban };
};
(async () => {
  const b = await chromium.launch(); const q = [...sites];
  const work = async () => { for (let s; (s = q.shift());) {
    const t0 = Date.now(), res = { id: s.id, url: s.url, revisado: new Date().toISOString(), paginas: [], banners: [], error: '' };
    const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, locale: 'es-CO', userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' });
    try {
      const pg = await ctx.newPage(), seen = new Set(), bans = new Map(), host = new URL(s.url).hostname.replace(/^www\./, '');
      const visit = async (u, home) => { try { const r = await pg.goto(u, { waitUntil: 'domcontentloaded', timeout: 22000 }); await pg.waitForTimeout(home ? 3500 : 1500); if (home) { await pg.screenshot({ path: path.join(out, s.id + '.png') }).catch(() => { }); }
        const d = await pg.evaluate(read); seen.add(u.replace(/[#?].*$/, '').replace(/\/$/, '')); res.paginas.push({ url: pg.url(), estado: r?.status() || 0, titulo: d.title, lineas: d.lines, enlaces: d.links.filter(l => l.t).slice(0, 400) });
        for (const x of d.ban) { const k = x.src.replace(/[?#].*$/, '').replace(/-\d+x\d+(?=\.\w+$)/, ''); if (!bans.has(k) && (home || x.y < 900)) bans.set(k, { ...x, clave: k, pagina: pg.url(), home }); } return d; } catch (e) { res.error = (res.error + ' ' + u + ': ' + e.message.split('\n')[0]).trim().slice(0, 300); return null; } };
      const d = await visit(s.url, true);
      if (d && s.paginas) { for (const u of s.paginas.slice(1)) { if (Date.now() - t0 > 60000) break; await visit(u, false); } }
      else if (d) { const cand = new Map(); for (const l of d.links) { let U; try { U = new URL(l.h); } catch { continue; } if (!U.hostname.endsWith(host) || /\.(pdf|jpg|png|docx?|xlsx?|zip)$/i.test(U.pathname) || /login|campus|moodle|wa\.me|tel:|mailto/i.test(l.h)) continue; const k = (U.origin + U.pathname).replace(/\/$/, ''); if (seen.has(k) || k === U.origin) continue; WANT.forEach(([re, w], g) => { if (re.test(l.t) || re.test(U.pathname)) { const sc = w - U.pathname.split('/').length * .6; if (!cand.has(k) || cand.get(k).sc < sc) cand.set(k, { u: l.h, sc, g }); } }); }
        const byG = [0, 1, 2, 3].map(g => [...cand.values()].filter(c => c.g === g).sort((a, b) => b.sc - a.sc)), pick = [...(s.mas || []).map(u => ({ u }))]; for (let i = 0; pick.length < MAXP && i < 4; i++) for (const g of byG) if (g[i] && pick.length < MAXP) pick.push(g[i]);
        for (const c of pick) { if (Date.now() - t0 > 60000) break; await visit(c.u, false); } }
      const list = [...bans.values()].sort((a, b) => (b.home - a.home) || a.y - b.y).slice(0, 7); let n = 0;
      await Promise.all(list.map(async (x, i) => { try { const r = await ctx.request.get(x.src, { timeout: 12000 }), buf = await r.body(); if (r.ok() && buf.length > 12000) { x.archivo = `${s.id}__${i}.img`; x.bytes = buf.length; x.nuevo = !(s.claves || []).includes(x.clave); fs.writeFileSync(path.join(out, x.archivo), buf); n++; } } catch { } }));
      res.banners = list.filter(x => x.archivo);
    } catch (e) { res.error = e.message.slice(0, 200); }
    if (!res.error && !res.paginas.some(p => p.lineas.length > 3)) res.error = 'sin texto legible (caída, bloqueo o carga lenta)';
    if (s.huellas) { const old = new Set(s.huellas), all = new Set(s.huellas), ln = []; for (const p of res.paginas) if (p.estado < 400) for (const l of p.lineas) { const h = hue(l); if (!all.has(h)) { all.add(h); if (!DIN.test(l) && l.length > 5) ln.push({ t: l, url: p.url }); } }
      const bn = res.banners.filter(x => x.nuevo); if (ln.length || bn.length || res.error || !res.paginas.length) cambios[s.id] = { lineas: ln.slice(0, 80), total: ln.length, banners: bn.map(x => ({ archivo: x.archivo, alt: x.alt, clave: x.clave, pagina: x.pagina, link: x.link })), error: res.error, leidas: res.paginas.length };
      if (res.paginas.some(p => p.lineas.length > 3)) { revisados[s.id] = res.revisado; if (doc.sitios) { const hoy = new Set(res.paginas.flatMap(p => p.estado < 400 ? p.lineas.map(hue) : [])); // lo visto hoy va al final para que no se pierda al recortar
        Object.assign(doc.sitios[s.id], { huellas: [...[...all].filter(h => !hoy.has(h)), ...hoy].slice(-2000), claves: [...new Set([...(s.claves || []).filter(c => !res.banners.some(x => x.clave === c)), ...res.banners.map(x => x.clave)])].slice(-60) }); } } }
    await ctx.close(); fs.writeFileSync(path.join(out, s.id + '.json'), JSON.stringify(res)); console.log(`${s.id} | págs ${res.paginas.length} | líneas ${res.paginas.reduce((a, p) => a + p.lineas.length, 0)} | banners ${res.banners.length} | ${((Date.now() - t0) / 1000).toFixed(0)}s ${res.error ? '| ' + res.error.slice(0, 110) : ''}`);
  } };
  await Promise.all(Array.from({ length: CONC }, work));
  const nb = Object.entries(cambios).flatMap(([id, c]) => c.banners.map(x => [id, x.archivo])); // láminas para leer los banners nuevos de un vistazo
  for (let i = 0; i < nb.length; i += 9) { const p = await b.newPage({ viewport: { width: 1500, height: 900 } }); await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font:14px sans-serif">${nb.slice(i, i + 9).map(([id, f]) => `<div><b>${f}</b><br><img style="max-width:490px;max-height:330px" src="data:image;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"></div>`).join('')}`); await p.waitForTimeout(800); await p.screenshot({ path: path.join(out, `lamina-${i / 9 + 1}.png`), fullPage: true }); await p.close(); }
  await b.close(); if (Object.keys(cambios).length || sites.some(s => s.huellas)) fs.writeFileSync(path.join(out, 'cambios.json'), JSON.stringify(cambios, null, 1)), fs.writeFileSync(path.join(out, 'revisados.json'), JSON.stringify(revisados)), doc.sitios && fs.writeFileSync(path.join(out, 'doc.json'), JSON.stringify(doc));
})();
