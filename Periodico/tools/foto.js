/* Comprime el banner de un competidor para la colección fotos (uso interno, con su página de origen).
   Uso: node foto.js <archivo.img> <id del movimiento> <id del competidor> <página https> <AAAA-MM-DD>
   Deja <id del movimiento>.foto.json, que se guarda tal cual en fotos/<id del movimiento>, e imprime el campo «foto» del movimiento. */
const { chromium } = require('playwright'), fs = require('fs');
const [f, id, competidorId, pagina, fecha] = process.argv.slice(2);
if (!/^m-[\w-]+$/.test(id || '') || !/^c-[\w-]+$/.test(competidorId || '') || !/^https:\/\//.test(pagina || '') || !/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) { console.error('Datos incompletos'); process.exit(1); }
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), B = fs.readFileSync(f), h = B.subarray(0, 16).toString('latin1');
  const t = h.includes('PNG') ? 'image/png' : h.includes('WEBP') ? 'image/webp' : h.includes('ftypavif') ? 'image/avif' : 'image/jpeg';
  try {
    const r = await p.evaluate(async u => {
      const i = new Image(); i.src = u; await i.decode();
      const k = Math.min(1, 900 / i.naturalWidth, 900 / i.naturalHeight), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      let q = .8, d; do { d = c.toDataURL('image/webp', q); q -= .1; } while (d.length > 90000 && q > .3); return { d, w: c.width, h: c.height };
    }, `data:${t};base64,${B.toString('base64')}`);
    fs.writeFileSync(id + '.foto.json', JSON.stringify({ id, competidorId, pagina, fecha, ancho: r.w, alto: r.h, datos: r.d }));
    console.log(JSON.stringify({ ancho: r.w, alto: r.h, fecha }));
  } catch (e) { console.error('No se pudo leer la imagen:', String(e.message).split('\n')[0]); process.exitCode = 1; }
  await b.close();
})();
