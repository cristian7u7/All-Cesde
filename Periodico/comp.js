/* Cesde Intelligence · inteligencia de competencia: precios, fotos de banners, calendario, avisos de impacto alto y resumen para jefes. Usa core.js; lo usa app.js. */
const LINEAS = [['enfermeria', 'Enfermería'], ['farmacia', 'Servicios farmacéuticos'], ['adminsalud', 'Administrativo en salud'], ['saludoral', 'Salud oral'], ['mayores', 'Cuidado de personas mayores'], ['infancia', 'Primera infancia'], ['administrativo', 'Administrativo'], ['contable', 'Contable y financiero'], ['mercadeo', 'Mercadeo y ventas'], ['talento', 'Talento humano'], ['logistica', 'Logística y almacén'], ['comercio', 'Comercio exterior'], ['sst', 'Seguridad en el trabajo'], ['software', 'Desarrollo de software'], ['sistemas', 'Sistemas y soporte'], ['electro', 'Electromecánica'], ['energia', 'Generación de energía'], ['diseno', 'Diseño gráfico'], ['contenidos', 'Contenidos digitales'], ['audiovisual', 'Audiovisual y fotografía'], ['moda', 'Diseño de modas'], ['cocina', 'Cocina'], ['pasteleria', 'Pastelería'], ['alimentos', 'Alimentos y bebidas'], ['eventos', 'Eventos'], ['veterinaria', 'Asistencia veterinaria']];
const linName = k => (LINEAS.find(l => l[0] === k) || [, k])[1];
const pesos = v => '$' + Math.round(+v || 0).toLocaleString('es-CO');
const cesdeP = () => D('vigilancia').find(v => v.id === 'cesde') || {};
const median = l => { const a = [...l].sort((x, y) => x - y), m = a.length >> 1; return a.length ? a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 : null; };
/* filas de precio de una línea; un competidor cuenta una vez, con su valor más bajo */
function precioLinea(k, comps, ciudad) {
  const all = arr(cesdeP().precios).filter(r => r.linea === k), en = s => all.filter(r => r.sede === s), mios = ciudad && en(ciudad).length ? en(ciudad) : en('Medellín').length ? en('Medellín') : all;
  const L = comps.flatMap(c => arr(c.precios).filter(r => r.linea === k).map(r => ({ ...r, c }))), low = (p => { const m = new Map(); for (const r of p) if (!m.has(r.c.id) || r.total < m.get(r.c.id).total) m.set(r.c.id, r); return [...m.values()].sort((a, b) => a.total - b.total); });
  return { mios, todas: all, pagos: low(L.filter(r => +r.total > 0)), gratis: low(L.filter(r => r.total === 0)), sin: L.filter(r => r.total === null || r.total === undefined) };
}
const difP = (a, b) => b ? Math.round((a / b - 1) * 100) : null;
const difTxt = d => d === null ? '—' : d === 0 ? 'Igual' : `${Math.abs(d)} % ${d > 0 ? 'más' : 'menos'}`;
function precioFila(r, max) {
  const me = !r.c, n = me ? 'Cesde' : r.c.nombre, t = +r.total, hi = +r.totalHasta || 0, cp = cesdeP();
  const calc = r.semestre && r.semestres ? `${pesos(r.semestre)}${r.semestreHasta ? ' a ' + pesos(r.semestreHasta) : ''} por semestre, ${r.semestres} semestres` : r.semestre ? `${pesos(r.semestre)}${r.semestreHasta ? ' a ' + pesos(r.semestreHasta) : ''} por semestre` : '';
  const dur = !r.semestres && r.meses ? `${r.meses} meses` : '', kv = [['Descuento', r.descuento], ['Pago', me ? cp.financiacion : r.financiacion], ['Ojo', r.nota]].filter(x => x[1]);
  return `<li class="prow${me ? ' me' : ''}" title="${esc(`${n}: ${pesos(t)}${hi ? ' a ' + pesos(hi) : ''}`)}"><div class="pn">${me ? '<b>Cesde</b>' : `<a href="#competidor-${esc(r.c.id)}"><b>${esc(n)}</b></a>`}<span>${esc(r.programa)}${r.sede ? ' · ' + esc(r.sede) : ''}</span></div>
   <div class="pb"><i style="width:${Math.max(1.5, t / max * 100).toFixed(1)}%"></i>${hi ? `<i class="hi" style="width:${((hi - t) / max * 100).toFixed(1)}%"></i>` : ''}<strong>${pesos(t)}${hi ? ` a ${pesos(hi)}` : ''}</strong></div>
   <div class="pd"><span>${esc([calc, dur].filter(Boolean).join(' · '))}${r.tipo === 'calculado' ? ' (total calculado)' : ' (total publicado)'}</span>${r.contado ? `<span><b>De contado:</b> ${pesos(r.contado)} por semestre</span>` : ''}${kv.map(([a, b]) => `<span><b>${a}:</b> ${esc(b)}</span>`).join('')}${url(r.fuente) ? `<a href="${esc(url(r.fuente))}" target="_blank" rel="noopener">Fuente, vista el ${fd(r.visto)}</a>` : ''}</div></li>`;
}
function preciosTab(all, f) {
  const cp = cesdeP(); if (!arr(cp.precios).length) return empty('Aún no hay precios cargados.');
  const rows = LINEAS.map(([k, n]) => ({ k, n, ...precioLinea(k, all, f.ciudad) })).filter(r => r.todas.length || r.pagos.length || r.gratis.length || r.sin.length);
  const cmp = rows.filter(r => r.mios.length && r.pagos.length > 1).map(r => { const v = Math.min(...r.mios.map(x => x.total)), m = median(r.pagos.map(x => x.total)); return { ...r, v, m, d: difP(v, m), top: r.pagos.every(x => x.total < v) }; }).sort((a, b) => b.d - a.d);
  const sel = rows.find(r => r.k === f.pl), con = all.filter(c => arr(c.precios).some(r => +r.total > 0)).length;
  const pick = `<label class="field">Programa<select data-of="pl"><option value="">Todos los programas</option>${rows.map(r => `<option value="${r.k}" ${f.pl === r.k ? 'selected' : ''}>${esc(r.n)}</option>`).join('')}</select></label>`;
  let body;
  if (sel) {
    const L = [...sel.mios.map(r => ({ ...r })), ...sel.pagos].sort((a, b) => a.total - b.total), max = Math.max(...L.map(r => +r.totalHasta || r.total), 1), c = cmp.find(r => r.k === sel.k);
    body = `<section class="sec"><div class="sh"><div><h2>${esc(sel.n)}: cuánto cuesta terminar el programa</h2>${c ? `<p>Cesde cuesta <b>${difTxt(c.d)}</b> que el valor medio de la competencia (${pesos(c.m)})${c.top ? ' y es la opción más costosa de las que publican precio' : ''}.</p>` : `<p>${sel.mios.length ? 'No hay suficientes precios de la competencia para sacar una referencia.' : 'Cesde no tiene este programa entre las tarifas publicadas.'}</p>`}</div><button class="more" data-pl="">← Todos los programas</button></div>
     ${L.length ? `<ol class="plist">${L.map(r => precioFila(r, max)).join('')}</ol>` : ''}
     ${sel.gratis.length ? `<div class="panel" style="margin-top:14px"><h3 class="ph">Gratis, con cupos limitados</h3><ul class="ul">${sel.gratis.map(r => `<li><a href="#competidor-${esc(r.c.id)}"><b>${esc(r.c.nombre)}</b></a>: ${esc(r.programa)}${url(r.fuente) ? ` · <a href="${esc(url(r.fuente))}" target="_blank" rel="noopener" style="text-decoration:underline">fuente</a>` : ''}</li>`).join('')}</ul></div>` : ''}
     ${sel.sin.length ? `<div class="panel" style="margin-top:14px"><h3 class="ph">Publican un valor, pero no alcanza para comparar</h3><ul class="ul">${sel.sin.map(r => `<li><a href="#competidor-${esc(r.c.id)}"><b>${esc(r.c.nombre)}</b></a>: ${pesos(r.semestre)}. ${esc(r.nota || '')}${url(r.fuente) ? ` <a href="${esc(url(r.fuente))}" target="_blank" rel="noopener" style="text-decoration:underline">Fuente</a>` : ''}</li>`).join('')}</ul></div>` : ''}</section>`;
  } else {
    const top = cmp.filter(r => r.top).length, md = median(cmp.map(r => r.d));
    body = `<div class="kpis"><div><b>${top} de ${cmp.length}</b><span>programas donde Cesde es el más costoso</span></div><div><b>${difTxt(md === null ? null : Math.round(md))}</b><span>diferencia típica frente a la competencia</span></div><div><b>${con}</b><span>competidores que publican precio${f.ciudad ? ' en ' + esc(f.ciudad) : ''}</span></div></div>
    <section class="sec"><div class="sh"><div><h2>Cesde frente a la competencia, programa por programa</h2><p>Valor de terminar el programa completo. Toca un programa para ver quién cobra qué.</p></div></div>
     <div class="scroll panel"><table class="ptab"><thead><tr><th>Programa</th><th class="num">Cesde</th><th class="num">El más barato</th><th class="num">Valor medio</th><th class="num">Cesde cuesta</th></tr></thead><tbody>${[...cmp, ...rows.filter(r => !cmp.some(c => c.k === r.k))].map(r => { const v = r.v ?? (r.mios.length ? Math.min(...r.mios.map(x => x.total)) : null), b = r.pagos[0]; return `<tr><td><button class="linkbtn" data-pl="${r.k}">${esc(r.n)}</button>${r.gratis.length ? ' <span class="pill ok">Hay gratis</span>' : ''}</td><td class="num"><b>${v ? pesos(v) : '—'}</b></td><td class="num">${b ? `${pesos(b.total)}<br><span class="small mute">${esc(b.c.sigla || b.c.nombre)}</span>` : '—'}</td><td class="num">${r.m ? `${pesos(r.m)}<br><span class="small mute">${r.pagos.length} precios</span>` : '—'}</td><td class="num"><b>${r.m ? difTxt(r.d) : 'Sin referencia'}</b></td></tr>`; }).join('')}</tbody></table></div></section>`;
  }
  return `<div class="filters" style="margin-top:14px">${pick}</div>${body}
   <p class="small mute" style="max-width:86ch">Cómo leerlo: el total es el que publica cada institución o el semestre multiplicado por los semestres del programa. Cuando un precio varía por jornada se compara el más bajo. No incluye inscripción, uniformes ni seguros, y las horas de cada programa pueden ser distintas. Cesde: ${esc(cp.vigencia || '')}${url(cp.fuente) ? ` (<a href="${esc(url(cp.fuente))}" target="_blank" rel="noopener" style="text-decoration:underline">fuente</a>)` : ''}. Valor medio: la mitad de la competencia cobra menos y la otra mitad, más. «Sin referencia»: hay menos de dos precios para comparar.</p>`;
}
function preciosFicha(c) {
  const L = arr(c.precios); if (!L.length) return '';
  return `<div class="panel"><h3 class="ph">Precios publicados</h3><div class="scroll"><table class="tight"><thead><tr><th>Programa</th><th class="num">Total</th><th class="num">Cesde</th></tr></thead><tbody>${L.map(r => { const m = precioLinea(r.linea, [], arr(c.sedes)[0]).mios[0]; return `<tr><td><button class="linkbtn" data-pl="${esc(r.linea)}">${esc(r.programa)}</button>${r.semestre ? `<br><span class="small mute">${pesos(r.semestre)} por semestre</span>` : ''}</td><td class="num">${r.total === 0 ? 'Gratis' : r.total ? pesos(r.total) : '—'}</td><td class="num mute">${m ? pesos(m.total) : '—'}</td></tr>`; }).join('')}</tbody></table></div>${L[0].descuento ? `<p class="small" style="margin:10px 0 0"><b>Descuento:</b> ${esc(L[0].descuento)}</p>` : ''}</div>`;
}

/* ---------- calendario: en qué mes hace qué ---------- */
const INICIO_SEG = '2026-12';
function calendario(ms, quien) {
  const t = today(), y = +t.slice(0, 4), m0 = +t.slice(5, 7), meses = Array.from({ length: 12 }, (_, i) => { const d = new Date(y, m0 - 12 + i, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; });
  const L = ms.filter(m => meses.includes(String(m.fecha || '').slice(0, 7))), tipos = Object.keys(TIPOS_MOV).filter(k => L.some(m => m.tipo === k)); if (!L.length) return '';
  const max = Math.max(...tipos.flatMap(k => meses.map(mo => L.filter(m => m.tipo === k && m.fecha.startsWith(mo)).length)));
  return `<div class="panel"><h3 class="ph">Cuándo se mueve ${esc(quien)}</h3><div class="scroll"><table class="cal"><thead><tr><th></th>${meses.map((mo, i) => `<th>${esc(fd(mo + '-01', { month: 'short' }).slice(0, 3).replace('.', ''))}${mo.endsWith('-01') || mo === meses[0] || i === 6 ? `<small>${mo.slice(0, 4)}</small>` : ''}</th>`).join('')}</tr></thead><tbody>${tipos.map(k => `<tr><th>${esc(TIPOS_MOV[k][0])}</th>${meses.map(mo => { const x = L.filter(m => m.tipo === k && m.fecha.startsWith(mo)); return `<td>${x.length ? `<span tabindex="0" style="--p:${Math.round(25 + x.length / max * 75)}%" class="${x.length / max > .45 ? 'on' : ''}" title="${esc(fd(mo + '-01', { month: 'long', year: 'numeric' }) + ': ' + x.map(m => m.titulo).join(' · ')).slice(0, 600)}">${x.length}</span>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="small mute" style="margin:10px 0 0">El seguimiento diario empezó en ${esc(fd(INICIO_SEG + '-01', { month: 'long', year: 'numeric' }))}; antes de esa fecha solo hay hechos sueltos. Los patrones (cuándo baja precios, cuándo abre matrículas) se verán a medida que se acumulen meses.</p></div>`;
}

/* ---------- fotos de banners: se piden a la base solo cuando la tarjeta se ve ---------- */
const FOTO_RE = /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/;
S.fotos = {};
function fotoHTML(m) {
  if (!m.foto || !useDb()) return ''; const f = S.fotos[m.id], ar = +m.foto.ancho && +m.foto.alto ? `${+m.foto.ancho}/${+m.foto.alto}` : '3/1'; if (f === false) return '';
  return `<figure class="mfoto"><button data-fotover="${esc(m.id)}" aria-label="Ampliar el banner: ${esc(m.titulo)}" style="aspect-ratio:${ar}" ${f ? '' : `data-foto="${esc(m.id)}"`}>${f ? `<img src="${f}" alt="Banner publicado por ${esc(compById(m.competidorId)?.nombre || 'la institución')}">` : ''}</button><figcaption>Su banner, visto el ${fd(m.foto.fecha || m.fecha)} · uso interno</figcaption></figure>`;
}
const fotoIO = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { fotoIO.unobserve(e.target); cargarFoto(e.target.dataset.foto); } }, { rootMargin: '300px' });
async function cargarFoto(id) {
  if (S.fotos[id] !== undefined || !S.db) return; S.fotos[id] = null;
  try { const s = await S.db.doc('fotos/' + id).get(), x = String(s?.data?.()?.datos || ''); S.fotos[id] = x.length < 400000 && FOTO_RE.test(x) ? x : false; } catch { S.fotos[id] = false; }
  for (const b of $$(`[data-foto="${CSS.escape(id)}"]`)) { if (!S.fotos[id]) { b.closest('figure').remove(); continue; } const i = new Image(); i.alt = b.getAttribute('aria-label').replace('Ampliar el banner: ', 'Banner: '); i.src = S.fotos[id]; b.replaceChildren(i); b.removeAttribute('data-foto'); }
}
function verFotos() { for (const b of $$('[data-foto]')) if (S.fotos[b.dataset.foto] === undefined && fotoIO) fotoIO.observe(b); }

/* ---------- aviso de impacto alto ---------- */
const altosDe = n => byDate2(D('movimientos').filter(m => m.impacto === 'alto' && m.fechaDeteccion && days(m.fechaDeteccion.slice(0, 10), today()) <= n)).sort((a, b) => String(b.fechaDeteccion).localeCompare(String(a.fechaDeteccion)));
function avisoAlto() {
  const L = altosDe(1); if (!L.length) return '';
  const ult = L[0].fechaDeteccion.slice(0, 10), H = L.filter(m => m.fechaDeteccion.slice(0, 10) === ult && !arr(S.prefs.seenNew).includes(m.id)); if (!H.length) return '';
  return `<section class="aviso" aria-labelledby="h-aviso"><h2 id="h-aviso">${H.length === 1 ? 'La competencia hizo un movimiento de impacto alto' : `La competencia hizo ${H.length} movimientos de impacto alto`}</h2><ul>${H.slice(0, 3).map(m => `<li><a href="#competidor-${esc(m.competidorId)}">${esc(m.titulo)}</a>${m.cesde ? `<span>${esc(m.cesde)}</span>` : ''}</li>`).join('')}</ul><div class="tools" style="margin:0"><button class="btn" data-altos>${H.length > 3 ? `Ver los ${H.length}` : 'Ver detalle'}</button><button class="btn" data-altovisto="${esc(H.map(m => m.id).join(','))}">Ya los vi</button><span class="small">Detectado ${ult === today() ? 'hoy' : 'ayer'}</span></div></section>`;
}

/* ---------- resumen semanal para jefes ---------- */
const resumenes = () => eds().filter(e => e.tipo === 'semanal' && e.jefes);
function resumenDatos(e) {
  const j = e.jefes, hasta = String(j.hasta || e.fecha), desde = String(j.desde || fmtShift(hasta, -6)), ms = D('movimientos').filter(m => { const d = String(m.fechaDeteccion || '').slice(0, 10); return d >= desde && d <= hasta; });
  return { j, desde, hasta, ms, altos: ms.filter(m => m.impacto === 'alto').length, quien: new Set(ms.map(m => m.competidorId)).size };
}
function resumenTexto(e) {
  const { j, ms, altos } = resumenDatos(e), l = (t, a, f) => [t.toUpperCase(), ...arr(a).map((x, i) => `${i + 1}. ${f(x)}`), ''].join('\n');
  return [`RESUMEN SEMANAL DE COMPETENCIA · ${e.periodo || ''}`, '', j.frase, '', `${ms.length} movimientos detectados, ${altos} de impacto alto.${j.notaCifras ? ' ' + j.notaCifras : ''}`, '', l('Qué hizo la competencia', j.hizo, x => `${x.quien ? x.quien + ': ' : ''}${x.texto}${[x.fuente, ...arr(x.fuentes)].filter(url).map(u => ` (${u})`).join('')}`), l('Qué significa para Cesde', j.significa, x => x.texto || x), l('Qué hacer esta semana', j.hacer, x => `${x.texto} [${[x.area, x.plazo].filter(Boolean).join(', ')}]`), 'Cesde Intelligence · uso interno'].join('\n');
}
function resumenHoja(e) {
  const { j, ms, altos, quien } = resumenDatos(e), src = x => [x.fuente, ...arr(x.fuentes)].filter(url).map(u => ` <a href="${esc(url(u))}" target="_blank" rel="noopener">${esc(url(u).split('/')[2].replace('www.', ''))}</a>`).join('');
  return `<article class="hoja" id="hoja"><header><span>Resumen semanal de competencia</span><span>${esc(e.periodo || fd(e.fecha))}</span></header><h1>${esc(j.frase)}</h1>
   <div class="hk"><div><b>${ms.length}</b>movimientos detectados</div><div><b>${altos}</b>de impacto alto</div><div><b>${quien}</b>instituciones activas</div>${j.cifra ? `<div><b>${esc(j.cifra)}</b>${esc(j.cifraTexto || '')}</div>` : ''}</div>
   ${j.notaCifras ? `<p class="hn">${esc(j.notaCifras)}</p>` : ''}
   <div class="hc"><div><section><h2>Qué hizo la competencia</h2><ol>${arr(j.hizo).map(x => `<li>${x.quien ? `<b>${esc(x.quien)}.</b> ` : ''}${esc(x.texto)}${src(x)}</li>`).join('')}</ol></section>
   ${arr(j.fechas).length ? `<section><h2>Fechas que vienen</h2><ul class="hf">${j.fechas.map(x => `<li><b>${esc(fd(x.fecha, { day: 'numeric', month: 'short' }))}</b> ${esc(x.texto)}</li>`).join('')}</ul></section>` : ''}</div>
   <div><section><h2>Qué significa para Cesde</h2><ul>${arr(j.significa).map(x => `<li>${esc(x.texto || x)}</li>`).join('')}</ul><p class="hn">Lectura del equipo de inteligencia: son hipótesis, no hechos.</p></section>
   <section class="hh"><h2>Qué hacer esta semana</h2><ol>${arr(j.hacer).map(x => `<li>${esc(x.texto)}<small>${esc([x.area, x.plazo].filter(Boolean).join(' · '))}</small></li>`).join('')}</ol></section></div></div>
   <footer>Cesde Intelligence · uso interno · © 2026 Cristian David Martínez Carmona</footer></article>`;
}
function resumenView(id) {
  const L = resumenes(), e = id ? L.find(x => x.id === id) : L[0]; if (!e) return `<div class="phead"><h1>Resumen para jefes</h1></div>${empty('Todavía no hay un resumen semanal. Se prepara cada lunes.')}`;
  return `<div class="tools" style="margin:22px 0 14px"><button class="btn pri" data-rescopy="${esc(e.id)}">Copiar como texto</button><button class="btn" data-resdl="${esc(e.id)}">Descargar en una página</button><a class="btn" href="#edicion-${esc(e.id)}">Ver la edición semanal</a>${L.length > 1 ? `<label class="field" style="margin-left:auto">Semana<select id="ressel">${L.map(x => `<option value="${esc(x.id)}" ${x === e ? 'selected' : ''}>${esc(x.periodo || fd(x.fecha))}</option>`).join('')}</select></label>` : ''}</div>${resumenHoja(e)}`;
}
const HOJA_CSS = '@page{size:letter;margin:14mm}body{margin:0 auto;max-width:900px;padding:20px;background:#fff;color:#17171C;font:13.5px/1.45 Manrope,Arial,sans-serif}a{color:#B01C5A}header{display:flex;justify-content:space-between;gap:12px;font-weight:700;border-bottom:3px solid #DB2771;padding-bottom:8px}h1{font:400 26px/1.15 Georgia,serif;margin:14px 0}h2{font-size:15px;margin:14px 0 6px}ol,ul{margin:0;padding-left:20px}li{margin-bottom:7px}small{display:block;color:#5B5F68}.hk{display:flex;flex-wrap:wrap;gap:24px;margin-bottom:6px}.hk b{display:block;font:400 26px/1.1 Georgia,serif;color:#B01C5A}.hc{display:grid;grid-template-columns:1fr 1fr;gap:26px}.hn,footer{color:#5B5F68;font-size:11.5px}.hf{list-style:none;padding:0}footer{margin-top:16px;border-top:1px solid #ddd;padding-top:8px}@media(max-width:640px){.hc{grid-template-columns:1fr}}';

/* ---------- eventos ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.pl !== undefined) { S.f.comp = { ...(S.f.comp || {}), tab: 'precios', pl: d.pl }; if (location.hash === '#observatorio') { render(); $('.otabs')?.scrollIntoView({ block: 'start' }); } else location.hash = 'observatorio'; }
  if (d.altos !== undefined) { S.f.comp = { ...(S.f.comp || {}), tab: 'movimientos', mi: 'alto', mt: '', mc: '', q: '', ciudad: '' }; location.hash = 'observatorio'; }
  if (d.altovisto) { S.prefs.seenNew = [...new Set([...arr(S.prefs.seenNew), ...d.altovisto.split(',')])].slice(-2000); savePrefs(); render(); }
  if (d.fotover && S.fotos[d.fotover]) { const m = D('movimientos').find(x => x.id === d.fotover) || {}, dl = $('#dlg'); dl.innerHTML = `<div style="padding:16px;display:grid;gap:12px"><img src="${S.fotos[d.fotover]}" alt="Banner: ${esc(m.titulo)}" style="width:100%;border-radius:10px"><p class="small" style="margin:0"><b>${esc(compById(m.competidorId)?.nombre || '')}</b> · visto en su sitio el ${fd(m.foto?.fecha || m.fecha)}. La imagen pertenece a esa institución: solo para análisis interno.</p><form method="dialog" style="padding:0;display:block"><button class="btn">Cerrar</button></form></div>`; dl.showModal(); }
  if (d.rescopy) { const x = edById(d.rescopy); try { await navigator.clipboard.writeText(resumenTexto(x)); toast('Resumen copiado'); } catch { toast('Este visor bloquea el portapapeles'); } }
  if (d.resdl) { const x = edById(d.resdl); await saveFile(`resumen-competencia-${x.fecha}.html`, `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Resumen semanal de competencia</title><style>${HOJA_CSS}</style></head><body>${resumenHoja(x)}</body></html>`, 'Resumen descargado: ábrelo para imprimirlo o guardarlo en PDF'); }
});
document.addEventListener('change', e => { if (e.target.id === 'ressel') location.hash = 'resumen-' + e.target.value; });
