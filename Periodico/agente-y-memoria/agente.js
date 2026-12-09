/* Extracto de Periodico/app.js (Cesde Intelligence). Depende de utilidades definidas en el resto del archivo:
   $, esc, url, arr, D(), score(), level(), sorted(), filtered(), alerts(), render(), toast(). */

/* ===== Investigación: prompt que se copia desde «Investigar ahora» (líneas 400-427) ===== */
/* research / automation */
V.investigar=()=>{const runs=[...D('runs')].sort((a,b)=>String(b.fin).localeCompare(String(a.fin)));const sch=cfg().schedule||{};const edit=useDb()&&S.canWrite!==false;
 return `<div class="vhead"><h1>Investigar ahora</h1><p>La página no puede navegar internet: el navegador bloquea cualquier conexión externa. La investigación la ejecuta Claude en una sesión con búsqueda web (Cowork o Claude Code), que escribe los hallazgos directamente en esta base de datos. Aquí ves el estado real, el prompt y la importación manual.</p></div>
 <section class="band"><div class="sechead"><h2>Estado de la automatización</h2></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Tarea</th><th>Frecuencia (America/Bogota)</th><th>Estado</th></tr></thead><tbody>
  ${[['Investigación diaria','Todos los días, 7:00 a. m.','diaria'],['Revisión de competidores','Diaria (dentro de la investigación diaria)','competencia'],['Verificación de alertas','Cada 4 horas','verificacion'],['Edición semanal','Lunes, 8:00 a. m.','semanal'],['Edición mensual','Primer día hábil del mes','mensual']].map(([a,b,k])=>`<tr><td data-l="Tarea">${a}</td><td data-l="Frecuencia">${b}</td><td data-l="Estado">${esc(sch[k]||'No programada')}</td></tr>`).join('')}
  </tbody></table></div></section>
 <section class="band"><div class="sechead"><h2>Ejecutar una investigación ahora</h2><button class="ib solid" id="cpprompt">Copiar prompt</button></div>
  <p>Pega este prompt en una sesión de Claude que tenga búsqueda web y el conector de artefactos de Claude. La sesión consulta las fuentes activas, deduplica, califica y escribe en esta base.</p>
  <pre class="code" id="prompt">${esc(promptText())}</pre></section>
 <section class="band"><div class="sechead"><h2>Importar resultados</h2></div>
  <p>Si la investigación se hizo fuera de Claude, pega un JSON con <code>{"news":[…],"editions":[…],"runs":[…],"competitors":[…],"sources":[…]}</code> o carga un archivo. Se ignoran duplicados por id o por enlace de la fuente.</p>
  ${edit?`<div class="bar" style="border:0"><input type="file" id="impfile" accept="application/json,.json"><button class="ib" id="impsnap">Cargar la edición inicial empaquetada</button></div><textarea class="inp" id="impjson" style="width:100%;min-height:160px" placeholder='{"news":[...]}'></textarea><p><button class="ib solid" id="impgo">Validar e importar</button> <span class="status" id="impst"></span></p>`:'<p class="status">La importación requiere la base compartida y permiso de colaborador.</p>'}</section>
 <section class="band"><div class="sechead"><h2>Registro de investigaciones</h2></div>
  ${runs.length?`<div class="scroll"><table class="stack"><thead><tr><th>Fin</th><th>Tipo</th><th>Estado</th><th class="num">Hallazgos</th><th class="num">Nuevos</th><th>No disponibles</th></tr></thead><tbody>${runs.map(r=>`<tr><td data-l="Fin">${fdt(r.fin)}</td><td data-l="Tipo">${esc(r.tipo||'')}</td><td data-l="Estado">${esc(r.estado||'')}</td><td data-l="Hallazgos" class="num">${esc(r.hallazgos??'')}</td><td data-l="Nuevos" class="num">${esc(r.nuevos??'')}</td><td data-l="No disponibles">${esc(arr(r.noDisponibles).join('; '))}</td></tr>`).join('')}</tbody></table></div>`:empty('Sin investigaciones registradas.')}</section>`;};
function promptText(){return `Eres el equipo de investigación de CESDE INTELLIGENCE (periódico interno de inteligencia competitiva de Cesde, Medellín). Zona horaria America/Bogota.
Artefacto (slug): ${SLUG||S.slug||'<pega aquí el slug del artefacto>'}

1. Lee config/main, sources (activas), competitors y las últimas 200 noticias (colección news) con db_list.
2. Busca hallazgos publicados desde la última investigación exitosa (colección runs) en las fuentes activas: competencia (programas, sedes, precios, becas, campañas, alianzas), mercado educativo, estudiantes, empleabilidad, reformas, marketing educativo e innovación. Alcance: Medellín, Antioquia, Colombia; internacional solo si aplica a Cesde.
3. Verifica cada hallazgo abriendo la fuente: fecha del acontecimiento, de publicación y de detección por separado. No inventes noticias, enlaces, cifras ni métricas de terceros. Distingue hechos de hipótesis.
4. Descarta duplicados (mismo enlace o mismo hecho ya registrado).
5. Para cada hallazgo nuevo escribe un documento news/<id> con: id, titular, subtitulo, resumen, categoria (competencia|mercado|tendencias|estudiantes|empleabilidad|reformas|marketing|innovacion|oportunidades), naturaleza (oportunidad|amenaza|tendencia|movimiento|regulatorio|general), institucion, competidorId (si aplica), territorio, fechaEvento, fechaPublicacion, fechaDeteccion (AAAA-MM-DD), fuente, fuentes [{nombre,url,tipo,fecha}], estadoNorma (anuncio|proyecto|aprobada|vigente, solo reformas), criterios {impacto,competitiva,comercial,urgencia,pertinencia,novedad} de 0 a 100, confianza (alta|media|baja), notaConfianza, contexto, descripcion, antecedentes, hechos[], hipotesis[], impactoCesde, oportunidades[], amenazas[], acciones[], areas[], cifra, cifraTexto, imagen: null.
6. La interpretación «¿Qué significa esto para Cesde?» debe ser específica: programas, sedes, Grupos Empresariales, Técnico Regular, captación o relacionamiento empresarial concretos.
7. Crea o actualiza editions/<tipo>-<fecha> (diaria; semanal los lunes; mensual el primer día hábil) con tipo, numero, fecha, periodo, newsIds, lead, sintesis[], acciones[{texto,areas,plazo,nota}].
8. Escribe runs/<id> con inicio, fin (ISO), tipo, estado (completa|completa con limitaciones|fallida), consultadas[], noDisponibles[], hallazgos, nuevos, notas. Si algo falló, dilo en estado y notas.
9. Usa db_write con lotes de hasta 50 operaciones y espera 2 s entre lotes.`;}


/* ===== Asistente con herramientas sobre los registros (líneas 428-451) ===== */
/* assistant */
V.asistente=()=>{const sugs=['¿Qué hizo la competencia esta semana?','¿Qué programas nuevos se están lanzando?','¿Qué están buscando los estudiantes?','¿Qué reformas pueden afectar a Cesde?','¿Cuáles son las principales amenazas actuales?','¿Qué oportunidades tenemos para diferenciarnos?','¿Qué tendencias debería conocer Mercadeo?','¿Qué acciones debería evaluar la dirección?','¿Qué noticias son realmente importantes hoy?'];
 return `<div class="vhead"><h1>Asistente</h1><p>Responde con base en los registros del periódico y cita la noticia y su fuente. No consulta internet: para hallazgos nuevos usa «Investigar ahora».</p></div>
 <div id="asst-off" class="notice" hidden>El asistente no está disponible en esta vista (requiere el permiso para consultar a Claude).</div>
 <div class="chat" id="chat">${S.chat.map(m=>`<div class="msg ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('')}</div>
 <div class="sugs">${sugs.map(s=>`<button class="ib" data-sug="${esc(s)}">${esc(s)}</button>`).join('')}</div>
 <form id="askf" class="bar" style="border:0"><label class="sr" for="askq">Pregunta</label><input id="askq" class="inp" style="flex:1 1 300px" placeholder="Pregunta sobre competencia, reformas, tendencias…" autocomplete="off"><button class="ib solid" id="askb">Preguntar</button></form>`;};
async function ask(q){
 if(S.busy||!q.trim())return;const sample=await use('sample');if(!sample){$('#asst-off')&&($('#asst-off').hidden=false);return;}
 S.busy=true;S.chat.push({role:'user',content:q});S.chat.push({role:'assistant',content:'Consultando los registros…'});render();
 const compact=n=>({id:n.id,titular:n.titular,categoria:n.categoria,naturaleza:n.naturaleza,importancia:score(n),nivel:lvName(level(score(n))),confianza:n.confianza,institucion:n.institucion,fechaPublicacion:n.fechaPublicacion,fuente:n.fuente,url:arr(n.fuentes)[0]?.url,resumen:n.resumen});
 const tools=[
  {name:'buscar_noticias',description:'Busca noticias del periódico. Filtros opcionales. Devuelve hasta 15, ordenadas por importancia.',inputSchema:{type:'object',properties:{texto:{type:'string'},categoria:{type:'string',enum:Object.keys(CATS)},naturaleza:{type:'string',enum:Object.keys(NAT)},desde:{type:'string',description:'AAAA-MM-DD'},competidorId:{type:'string'}}},execute:i=>sorted(filtered({q:i.texto||'',cat:i.categoria||'',nat:i.naturaleza||'',desde:i.desde||'',comp:i.competidorId||''})).slice(0,15).map(compact)},
  {name:'leer_noticia',description:'Ficha completa de una noticia por id.',inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id']},execute:i=>{const n=newsById(i.id);if(!n)throw new Error('No existe');return {...n,importancia:score(n),nivel:lvName(level(score(n)))};}},
  {name:'listar_alertas',description:'Alertas activas con su estado.',inputSchema:{type:'object',properties:{}},execute:()=>alerts().map(a=>({id:a.n.id,titular:a.n.titular,estado:a.estado,importancia:score(a.n)}))},
  {name:'listar_competidores',description:'Competidores registrados con su número de movimientos.',inputSchema:{type:'object',properties:{}},execute:()=>D('competitors').map(c=>({id:c.id,nombre:c.nombre,tipo:c.tipo,naturaleza:c.naturaleza,movimientos:D('news').filter(n=>n.competidorId===c.id).length}))},
  {name:'edicion_actual',description:'Síntesis y acciones de la edición seleccionada.',inputSchema:{type:'object',properties:{}},execute:()=>{const e=curEdition();return e?{tipo:e.tipo,fecha:e.fecha,sintesis:e.sintesis,acciones:e.acciones}:null;}}];
 const sys=`Eres el asistente de CESDE INTELLIGENCE, periódico interno de inteligencia de Cesde (educación para el trabajo, técnicos laborales, Medellín y Antioquia; filial de Comfama). Hoy es ${today()}. Responde en español, breve y contundente, usando SOLO los registros que obtengas con las herramientas. Cita cada dato con el titular y la fuente. Distingue hechos de interpretaciones. Si los registros no responden, dilo y sugiere ejecutar una investigación. No inventes datos, cifras ni enlaces. Usa texto plano sin markdown.`;
 let hist=S.chat.slice(0,-1).slice(-8);while(hist.length&&hist[0].role!=='user')hist.shift();
 const input=hist.map((m,i)=>({role:m.role,content:i===0?sys+'\n\nPregunta: '+m.content:m.content}));
 try{const r=await sample(input,{tools,cache:false,onText:({text})=>{S.chat[S.chat.length-1].content=text||'Pensando…';const c=$('#chat');if(c&&c.lastElementChild)c.lastElementChild.textContent=S.chat[S.chat.length-1].content;}});S.chat[S.chat.length-1].content=r.text||'(sin respuesta)';}
 catch(e){S.chat[S.chat.length-1].content=e?.code==='rate_limited'?'Límite de consultas alcanzado. Intenta en unos minutos.':e?.code==='not_granted'?'El permiso para consultar a Claude fue rechazado en esta vista.':'No se pudo completar la consulta: '+(e?.message||'error');}
 S.busy=false;render();}
