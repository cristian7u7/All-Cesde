{
/* ============ Cesde Intelligence · app ============ */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=u=>/^https:\/\//i.test(String(u||''))?String(u):'';
const arr=v=>Array.isArray(v)?v:[];
const TZ='America/Bogota';
const SNAPSHOT='data/edicion-inicial.json';
const SLUG='ad555142-e284-436f-8116-96ae6cc14a2c';

const CATS={
 competencia:{n:'Competencia',bg:'#db2771',fg:'#fff',d:'Movimientos, lanzamientos, cupos, precios y campañas de instituciones que compiten con Cesde.'},
 mercado:{n:'Mercado educativo',bg:'#652d90',fg:'#fff',d:'Educación técnica, ETDH, educación superior, financiación y modelos de formación.'},
 tendencias:{n:'Tendencias',bg:'#1cb8ff',fg:'#15151b',d:'Señales de formación, tecnología y trabajo con implicaciones para la oferta de Cesde.'},
 estudiantes:{n:'Estudiantes',bg:'#ff5d31',fg:'#15151b',d:'Qué buscan, qué les preocupa y qué barreras enfrentan aspirantes y familias.'},
 empleabilidad:{n:'Empleabilidad',bg:'#94d8be',fg:'#15151b',d:'Mercado laboral, empleo juvenil, perfiles demandados y salarios.'},
 reformas:{n:'Reformas',bg:'#15151b',fg:'#fff',d:'Normas, proyectos y políticas públicas. Se distingue anuncio, proyecto, norma aprobada y norma vigente.'},
 marketing:{n:'Marketing',bg:'#eeb4e7',fg:'#15151b',d:'Campañas, mensajes y formatos de captación observables públicamente. Sin cifras de inversión inventadas.'},
 innovacion:{n:'Innovación',bg:'#cdf42a',fg:'#15151b',d:'IA aplicada a la formación, nuevas tecnologías, alianzas y modelos internacionales.'},
 oportunidades:{n:'Oportunidades',bg:'#fde6e0',fg:'#15151b',d:'Hallazgos que pueden convertirse en acciones de marketing, oferta, relacionamiento o captación.'}
};
const NAT={oportunidad:'Oportunidad',amenaza:'Amenaza',tendencia:'Tendencia',movimiento:'Movimiento competitivo',regulatorio:'Cambio regulatorio',general:'Información general'};
const NORMA={anuncio:'Anuncio de gobierno',proyecto:'Proyecto o proceso en trámite',aprobada:'Norma aprobada',vigente:'Norma vigente'};
const CONF={alta:'Alta',media:'Media',baja:'Baja'};
const CRIT=[['impacto','Impacto potencial en Cesde'],['competitiva','Relevancia competitiva'],['comercial','Impacto comercial'],['urgencia','Urgencia de respuesta'],['pertinencia','Pertinencia educativa'],['novedad','Novedad de la información']];
const LV=[['critica','Crítica'],['alta','Alta'],['media','Media'],['baja','Baja'],['informativa','Informativa']];
const TOOLS=[['alertas','Alertas','Centro de notificaciones, estados e historial'],['archivo','Archivo','Búsqueda, filtros, ediciones anteriores y exportación'],['datos','Datos','Tablero con indicadores calculados en vivo'],['fuentes','Fuentes','Directorio editable de fuentes consultadas'],['asistente','Asistente','Preguntas sobre los registros del periódico'],['investigar','Investigar ahora','Estado de la automatización, prompt e importación'],['config','Configuración','Insumos institucionales, pesos y alertas']];
const DEF_CFG={weights:{impacto:30,competitiva:25,comercial:15,urgencia:15,pertinencia:10,novedad:5},thresholds:{critica:90,alta:75,media:60,baja:40},
 alertas:{umbral:75,naturalezas:Object.keys(NAT),categorias:Object.keys(CATS)},brand:{primario:'#db2771'},
 programas:[],personas:[],objetivos:[],territorios:['Medellín','Antioquia','Colombia','Internacional'],temas:[],schedule:{}};

/* ---------- state ---------- */
const S={db:null,user:null,uid:null,canWrite:null,mode:'cargando',
 d:{news:[],competitors:[],sources:[],editions:[],runs:[],alerts:{},notes:[],cfg:null},got:{},
 snap:null,prefs:{read:[],fav:[],readAlerts:[]},edition:null,f:{},chat:[],busy:false};
const cfg=()=>{const c=S.d.cfg||S.snap?.config||{};return {...DEF_CFG,...c,weights:{...DEF_CFG.weights,...(c.weights||{})},thresholds:{...DEF_CFG.thresholds,...(c.thresholds||{})},alertas:{...DEF_CFG.alertas,...(c.alertas||{})},brand:{...DEF_CFG.brand,...(c.brand||{})}}};
const useDb=()=>S.mode==='db';
const D=k=>{ if(useDb()) return S.d[k]; const s=S.snap||{}; return k==='news'?arr(s.news):k==='competitors'?arr(s.competitors):k==='sources'?arr(s.sources):k==='editions'?arr(s.editions):k==='runs'?arr(s.runs):k==='alerts'?(S.d.alerts||{}):k==='notes'?S.d.notes:[]; };

/* ---------- dates ---------- */
const pd=s=>{if(!s)return null;const m=String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);if(!m)return null;return m[4]?new Date(s):new Date(+m[1],m[2]-1,+m[3]);};
const fd=(s,o={day:'numeric',month:'short',year:'numeric'})=>{const d=pd(s);return d?new Intl.DateTimeFormat('es-CO',{...o,...(String(s).includes('T')?{timeZone:TZ}:{})}).format(d):'—';};
const fdt=s=>fd(s,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const today=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p;};
const nowIso=()=>new Date().toISOString();
const days=(a,b)=>Math.round((pd(b)-pd(a))/864e5);

/* ---------- scoring ---------- */
function score(n){const w=cfg().weights,c=n.criterios||{};let s=0,t=0;for(const [k] of CRIT){const wk=+w[k]||0;t+=wk;s+=wk*(+c[k]||0);}return t?Math.round(s/t):0;}
function level(sc){const t=cfg().thresholds;return sc>=t.critica?'critica':sc>=t.alta?'alta':sc>=t.media?'media':sc>=t.baja?'baja':'informativa';}
const lvName=k=>(LV.find(x=>x[0]===k)||[,''])[1];
const needsReview=n=>{const l=level(score(n));return (l==='critica'&&n.confianza!=='alta')||(l==='alta'&&n.confianza==='baja')||n.verificado===false;};
const isRead=n=>S.prefs.read.includes(n.id), isFav=n=>S.prefs.fav.includes(n.id);
const sorted=list=>[...list].sort((a,b)=>score(b)-score(a)||String(b.fechaPublicacion).localeCompare(String(a.fechaPublicacion)));
const byDate=list=>[...list].sort((a,b)=>String(b.fechaPublicacion||b.fechaDeteccion).localeCompare(String(a.fechaPublicacion||a.fechaDeteccion)));
const newsById=id=>D('news').find(n=>n.id===id);
const compById=id=>D('competitors').find(c=>c.id===id);

/* ---------- alerts (derived, deduplicated by news id) ---------- */
function alerts(){const a=cfg().alertas;return sorted(D('news').filter(n=>score(n)>=(+a.umbral||75)&&arr(a.naturalezas).includes(n.naturaleza)&&arr(a.categorias).includes(n.categoria))).map(n=>{const st=D('alerts')['a-'+n.id]||{};return {id:'a-'+n.id,n,estado:st.estado||'nueva',at:st.at,read:S.prefs.readAlerts.includes('a-'+n.id)};});}

/* ---------- small renderers ---------- */
const tag=k=>{const c=CATS[k];return c?`<a class="tag" style="--c:${c.bg==='#fde6e0'?'#ff5d31':c.bg}" href="#${k}">${esc(c.n)}</a>`:'';};
const ntag=k=>`<span class="tag plain">${esc(NAT[k]||k)}</span>`;
const lvl=n=>{const l=level(score(n));return `<span class="lvl ${l}" title="Importancia ${score(n)}/100">${lvName(l)} · ${score(n)}</span>`;};
const rev=n=>needsReview(n)?'<span class="rev" title="Importancia alta con confirmación insuficiente">Por verificar</span>':'';
function poster(n,cls=''){const c=CATS[n.categoria]||CATS.mercado;const fig=n.cifra||(NAT[n.naturaleza]||'').split(' ')[0];
 return `<a class="poster ${cls}" href="#nota-${esc(n.id)}" style="--pb:${c.bg};--pf:${c.fg}" aria-label="${esc(n.titular)}"><span class="src">${esc(c.n)}</span><span class="pfig">${esc(fig)}</span><span class="cap">${esc(n.cifraTexto||'')}</span></a>`;}
const by=n=>`<div class="byline"><span>${esc(n.fuente||'')}</span><span>Publicado ${fd(n.fechaPublicacion)}</span>${n.territorio?`<span>${esc(n.territorio)}</span>`:''}</div>`;
const hl=(n,c='h2')=>`<h3 class="${c} ${isRead(n)?'':'unread'}"><a href="#nota-${esc(n.id)}">${esc(n.titular)}</a></h3>`;
const tagsRow=n=>`<div class="tags">${tag(n.categoria)}${lvl(n)}${rev(n)}</div>`;
const emb=s=>{const t=String(s||'?').split(/[·,(]/)[0].trim();const caps=t.match(/\b[A-ZÁÉÍÓÚÑ]{2,5}\b/);if(caps)return caps[0].slice(0,4);const w=t.split(/\s+/).filter(x=>x.length>3&&/^\p{Lu}/u.test(x));return (w.length>1?w[0][0]+w[1][0]:t.slice(0,2)).toUpperCase();};
function toast(t){const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),3200);}

/* ---------- header ---------- */
function renderHeader(){
 const eds=byEd(D('editions'));
 const ed=eds.find(e=>e.id===S.edition)||eds[0];
 $('#edsel').innerHTML=eds.length?eds.map(e=>`<option value="${esc(e.id)}" ${ed&&e.id===ed.id?'selected':''}>${esc(edName(e))} · ${fd(e.fecha)}</option>`).join(''):'<option>Sin ediciones</option>';
 $('#edlabel').textContent=ed?`${edName(ed)}`:'Sin ediciones publicadas';
 $('#eddate').textContent=ed?new Intl.DateTimeFormat('es-CO',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(pd(ed.fecha)):'';
 const ok=[...D('runs')].filter(r=>/complet/.test(r.estado||'')).sort((a,b)=>String(b.fin).localeCompare(String(a.fin)))[0];
 const lr=$('#lastrun');lr.textContent=ok?`Última investigación exitosa: ${fdt(ok.fin)}`:'Sin investigaciones registradas';
 const stale=ok&&days(String(ok.fin).slice(0,10),today())>1;lr.classList.toggle('warn',!ok||stale);if(stale)lr.textContent+=' · desactualizada';
 const un=alerts().filter(a=>!a.read&&a.estado!=='resuelta').length;$('#bellc').textContent=un;
 const m=$('#mode');const msg={snapshot:'Modo lectura: la base de datos compartida no está disponible en esta vista. Se muestra la edición inicial empaquetada (registros reales verificados el 4 dic 2026). Favoritos y lecturas se guardan solo en este navegador.',vacio:'La base de datos compartida está vacía. Se muestra la edición inicial empaquetada. Un editor puede cargarla en la base desde Investigación › Importar.',error:'No se pudo leer la base de datos. Se muestra la última edición empaquetada; los datos pueden estar desactualizados.',lento:'La base de datos aún no responde. Lo que ves puede estar desactualizado.'}[S.mode];
 m.hidden=!msg;m.textContent=msg||'';
 document.documentElement.style.setProperty('--brand',cfg().brand.primario||'#db2771');
}
const edName=e=>`Edición ${({diaria:'diaria',semanal:'semanal',mensual:'mensual'})[e.tipo]||e.tipo} Nº ${e.numero??'—'}`;
const byEd=list=>[...list].sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha))||(({diaria:0,semanal:1,mensual:2})[a.tipo]-({diaria:0,semanal:1,mensual:2})[b.tipo]));
function curEdition(){const eds=byEd(D('editions'));return eds.find(e=>e.id===S.edition)||eds.find(e=>e.tipo==='diaria')||eds[0]||null;}
const dotc=k=>CATS[k]?.bg==='#fde6e0'?'#ff5d31':CATS[k]?.bg;
const secList=k=>k==='oportunidades'?D('news').filter(n=>n.categoria===k||n.naturaleza==='oportunidad'):k==='tendencias'?D('news').filter(n=>n.categoria===k||n.naturaleza==='tendencia'):D('news').filter(n=>n.categoria===k);
const isGen=r=>r==='general'||r==='portada';
function curName(r){if(r.startsWith('competidor-'))return 'Competencia';if(r.startsWith('nota-')){const n=newsById(r.slice(5));return n?CATS[n.categoria]?.n||'':'';}return CATS[r]?.n||(TOOLS.find(t=>t[0]===r)||[])[1]||'';}
function renderNav(r){
 const cur=isGen(r)?'':curName(r);
 $('#nav').innerHTML=`<a href="#general" class="gen" ${isGen(r)?'aria-current="page"':''}>General</a>
 <button type="button" class="menub" id="menubtn" aria-expanded="${S.menu?'true':'false'}" aria-controls="secmenu" ${cur?'data-cur="1"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Secciones</span>${cur?`<b>${esc(cur)}</b>`:''}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
 <span class="navinfo">${isGen(r)?'Todo el periódico en una sola página':cur?'Estás en '+esc(cur):''}</span>`;
 const m=$('#secmenu');m.hidden=!S.menu;
 if(!S.menu){m.innerHTML='';return;}
 const al=alerts().filter(a=>!a.read&&a.estado!=='resuelta').length;
 m.innerHTML=`<div class="wrap mgrid"><div><h3>Secciones del periódico</h3><div class="mlist">
  <a href="#general" class="mi" ${isGen(r)?'aria-current="page"':''}><i style="background:var(--ink)"></i><span><b>General</b><small>Portada de la edición y todas las secciones juntas</small></span><span class="num">${D('news').length}</span></a>
  ${Object.entries(CATS).map(([k,c])=>`<a href="#${k}" class="mi" ${r===k||(k==='competencia'&&r.startsWith('competidor-'))?'aria-current="page"':''}><i style="background:${dotc(k)}"></i><span><b>${esc(c.n)}</b><small>${esc(c.d)}</small></span><span class="num">${secList(k).length}</span></a>`).join('')}
 </div></div><div><h3>Herramientas</h3><div class="mlist">
  ${TOOLS.map(([k,n,d])=>`<a href="#${k}" class="mi" ${r===k?'aria-current="page"':''}><i style="background:var(--hair)"></i><span><b>${esc(n)}</b><small>${esc(d)}</small></span><span class="num">${k==='alertas'&&al?al+' sin leer':''}</span></a>`).join('')}
 </div></div></div>`;
}
function setMenu(open){S.menu=open;renderNav(route());if(open){const a=$('#secmenu .mi[aria-current]')||$('#secmenu .mi');a&&a.focus();}}

/* ---------- views ---------- */
const V={};
V.portada=()=>{
 const ed=curEdition();const all=D('news');
 if(!all.length)return empty('Aún no hay noticias registradas. Ejecuta una investigación o importa resultados desde «Investigar ahora».');
 let items=ed?arr(ed.newsIds).map(newsById).filter(Boolean):[];
 if(!items.length)items=byDate(all).slice(0,12);
 const lead=newsById(ed?.lead)||sorted(items)[0];
 const rest=sorted(items.filter(n=>n!==lead));
 const sec=rest.slice(0,2),br=rest.slice(2,6);
 const comp=byDate(all.filter(n=>n.categoria==='competencia'||n.naturaleza==='movimiento')).slice(0,8);
 const tr=sorted(all.filter(n=>n.naturaleza==='tendencia'||['tendencias','innovacion','estudiantes'].includes(n.categoria))).slice(0,3);
 const op=sorted(all.filter(n=>n.naturaleza==='oportunidad'||n.categoria==='oportunidades'));
 const al=alerts();
 const rd=[[items.filter(n=>!isRead(n)).length,'Noticias sin leer en esta edición','#archivo'],[comp.length,'Movimientos de competidores','#competencia'],[al.filter(a=>level(score(a.n))==='critica').length,'Alertas críticas','#alertas'],[all.filter(n=>n.naturaleza==='tendencia').length,'Tendencias identificadas','#tendencias'],[op.length,'Oportunidades detectadas','#oportunidades']];
 return `
 <section class="front" aria-label="Noticias principales">
  <div><article>${poster(lead)}<div style="margin-top:12px">${tagsRow(lead)}</div>
   <h2 class="h-lead"><a href="#nota-${esc(lead.id)}">${esc(lead.titular)}</a></h2>
   <p class="dek">${esc(lead.resumen)}</p>
   <p class="means"><b>¿Qué significa esto para Cesde?</b>${esc(lead.impactoCesde)}</p>
   ${by(lead)}<p style="margin:12px 0 0"><a class="ib" href="#nota-${esc(lead.id)}">Leer el artículo completo</a></p></article></div>
  <div class="stack">${sec.map(n=>`<article>${poster(n,'sm')}<div style="margin-top:10px">${tagsRow(n)}</div>${hl(n)}<p class="dek" style="font-size:15px">${esc(n.subtitulo||'')}</p>${by(n)}</article>`).join('')}</div>
  <div class="stack">${br.map(n=>`<article>${poster(n,'xs')}<div style="margin-top:8px" class="tags">${tag(n.categoria)}</div>${hl(n,'h3')}<div class="byline">${lvl(n)} ${rev(n)}</div></article>`).join('')}</div>
 </section>
 <section class="radar" aria-label="Radar del día">${rd.map(([v,l,h])=>`<a href="${h}"><div class="n">${v}</div><div class="l">${l}</div></a>`).join('')}</section>
 <section class="band"><div class="sechead"><h2>Lo que Cesde debe saber</h2><span class="status">${ed?esc(edName(ed))+' · '+fd(ed.fecha):''}</span></div>
  <div class="know"><div>${arr(ed?.sintesis).map(p=>`<p>${esc(p)}</p>`).join('')||'<p>La síntesis se escribe en cada edición.</p>'}</div>
  <div><h3 style="margin:0 0 10px;font-size:15px">Acciones a evaluar</h3><ul class="acts">${arr(ed?.acciones).map(a=>`<li><span>${esc(a.texto)}</span><span class="tags">${arr(a.areas).map(x=>`<span class="tag plain">${esc(x)}</span>`).join('')}${a.plazo?`<span class="status">${esc(a.plazo)}</span>`:''}${a.nota?` <a href="#nota-${esc(a.nota)}" style="font-size:13px">Ver noticia</a>`:''}</span></li>`).join('')||'<li class="status">Sin acciones registradas.</li>'}</ul></div></div></section>
 <section><div class="sechead"><h2>Movimientos de la competencia</h2><a href="#competencia">Observatorio de competidores</a></div>
  <div class="grid4">${comp.map(n=>{const co=compById(n.competidorId);const c=CATS[n.categoria]||CATS.competencia;return `<article><span class="emb" style="--pb:${c.bg};--pf:${c.fg}" aria-hidden="true">${esc(emb(co?.nombre||n.institucion))}</span><div><div class="tags">${co?`<a class="tag" style="--c:#db2771" href="#competidor-${esc(co.id)}">${esc(co.nombre)}</a>`:`<span class="tag plain">${esc(n.institucion||'')}</span>`}</div>${hl(n,'h3')}<div class="byline">${fd(n.fechaPublicacion)} ${lvl(n)}</div></div></article>`;}).join('')}</div></section>
 <section class="band"><div class="sechead"><h2>En tendencia</h2><a href="#tendencias">Todas las tendencias</a></div>
  <div class="trend">${tr.map(n=>`<article>${tagsRow(n)}${hl(n)}<p class="dek" style="font-size:15px">${esc(n.resumen)}</p>${by(n)}</article>`).join('')}</div></section>
 <section class="opps"><div class="sechead" style="border-color:#fff"><h2>Oportunidades para Cesde</h2><a class="ib" href="#oportunidades">Ver todas</a></div>
  <div class="lst">${op.slice(0,6).map(n=>`<div class="it"><a href="#nota-${esc(n.id)}"><b>${esc(arr(n.oportunidades)[0]||n.titular)}</b></a><small>${esc(n.titular)} · ${esc(n.fuente||'')}</small></div>`).join('')}</div></section>`;
};
V.general=()=>{const top=V.portada();return D('news').length?top+allSections():top;};
function allSections(){
 const keys=Object.keys(CATS);const strict=k=>sorted(D('news').filter(n=>n.categoria===k));
 const card=n=>`<article>${poster(n,'xs')}<div class="tags" style="margin-top:10px">${lvl(n)}${rev(n)}</div>${hl(n,'h3c')}<p class="dek clamp">${esc(n.resumen)}</p><div class="byline"><span>${esc(n.fuente||'')}</span><span>${fd(n.fechaPublicacion)}</span></div></article>`;
 return `<section class="band" aria-label="Todas las secciones"><div class="sechead"><h2>Todas las secciones</h2><span class="status">${D('news').length} noticias, cada una en su sección</span></div>
 <div class="jump">${keys.map(k=>`<button type="button" class="tag" style="--c:${dotc(k)}" data-jump="${k}">${esc(CATS[k].n)} <span class="status">${strict(k).length}</span></button>`).join('')}</div>
 ${keys.map(k=>{const l=strict(k);return `<section class="secblock" id="s-${k}"><div class="sbh"><span class="sq" style="background:${dotc(k)}"></span><h3>${esc(CATS[k].n)}</h3><span class="status">${l.length} ${l.length===1?'noticia':'noticias'}</span><a href="#${k}">${secList(k).length>l.length?`Abrir sección (${secList(k).length} con relacionadas)`:'Abrir sección'}</a></div>${l.length?`<div class="secgrid">${l.map(card).join('')}</div>`:'<p class="status">Sin hallazgos todavía en esta sección.</p>'}</section>`;}).join('')}</section>`;
}
function empty(t){return `<p class="empty">${esc(t)}</p>`;}
function listRows(list,emptyMsg='No hay noticias que coincidan.'){
 if(!list.length)return empty(emptyMsg);
 return `<div class="rows">${list.map(n=>`<article>${poster(n,'xs')}<div>${tagsRow(n)}${hl(n)}<p class="dek" style="font-size:15px;margin:0">${esc(n.resumen)}</p></div><div class="side"><span>${esc(n.fuente||'')}</span><span>Publicado ${fd(n.fechaPublicacion)}</span><span>${esc(NAT[n.naturaleza]||'')}</span>${isFav(n)?'<span>Favorito</span>':''}</div></article>`).join('')}</div>`;}
function sectionView(k){
 const c=CATS[k];const list=secList(k);
 const f=S.f[k]||{nat:'',lv:''};
 const fl=sorted(list.filter(n=>(!f.nat||n.naturaleza===f.nat)&&(!f.lv||level(score(n))===f.lv)));
 let extra='';
 if(k==='oportunidades'){const bul=sorted(list).flatMap(n=>arr(n.oportunidades).map(o=>({o,n})));extra=`<section class="band"><div class="sechead"><h2>Banco de oportunidades</h2><span class="status">${bul.length} oportunidades derivadas de ${list.length} hallazgos</span></div><div class="scroll"><table class="stack"><thead><tr><th>Oportunidad</th><th>Origen</th><th>Áreas</th><th>Importancia</th></tr></thead><tbody>${bul.map(({o,n})=>`<tr><td data-l="Oportunidad">${esc(o)}</td><td data-l="Origen"><a href="#nota-${esc(n.id)}">${esc(n.titular)}</a></td><td data-l="Áreas">${esc(arr(n.areas).join(', '))}</td><td data-l="Importancia">${lvl(n)}</td></tr>`).join('')}</tbody></table></div></section>`;}
 if(k==='reformas'){extra=`<p class="status" style="margin-top:12px">Estado de cada norma: ${Object.values(NORMA).join(' · ')}. Un anuncio no es una norma; revisar siempre el texto oficial antes de actuar.</p>`;}
 return `<div class="vhead"><h1>${esc(c.n)}</h1><p>${esc(c.d)}</p></div>
 <div class="bar"><label class="fld">Naturaleza<select data-sf="nat" data-k="${k}"><option value="">Todas</option>${Object.entries(NAT).map(([a,b])=>`<option value="${a}" ${f.nat===a?'selected':''}>${b}</option>`).join('')}</select></label>
 <label class="fld">Importancia<select data-sf="lv" data-k="${k}"><option value="">Todas</option>${LV.map(([a,b])=>`<option value="${a}" ${f.lv===a?'selected':''}>${b}</option>`).join('')}</select></label><span class="status" style="margin-left:auto">${fl.length} de ${list.length}</span></div>
 ${k==='reformas'?extra:''}${listRows(fl,'Sin hallazgos en esta sección todavía.')}${k==='oportunidades'?extra:''}`;
}
for(const k of Object.keys(CATS))if(k!=='competencia')V[k]=()=>sectionView(k);

/* article */
function articleView(id){
 const n=newsById(id);if(!n)return empty('No se encontró esa noticia. Puede haber sido retirada o pertenecer a otra edición.');
 markRead(n.id);
 const co=compById(n.competidorId);const w=cfg().weights;const notes=D('notes').filter(x=>x.newsId===n.id).sort((a,b)=>String(a.at).localeCompare(String(b.at)));
 const rel=sorted(D('news').filter(x=>x!==n&&(x.categoria===n.categoria||(n.competidorId&&x.competidorId===n.competidorId)))).slice(0,4);
 const src=arr(n.fuentes);const first=url(src[0]?.url);
 return `<div class="cols art"><article>
  <div class="tags" style="margin-top:20px">${tag(n.categoria)}${ntag(n.naturaleza)}${lvl(n)}${rev(n)}${n.estadoNorma?`<span class="tag plain">${esc(NORMA[n.estadoNorma]||n.estadoNorma)}</span>`:''}</div>
  <h1>${esc(n.titular)}</h1><p class="sub">${esc(n.subtitulo||'')}</p>
  ${poster(n)}<p class="status" style="margin:6px 0 0">${n.imagen?'':'Sin fotografía autorizada: infografía tipográfica con el dato clave de la noticia.'}</p>
  <div class="facts">
   <div>Fecha del acontecimiento<b>${fd(n.fechaEvento)}</b></div><div>Fecha de publicación<b>${fd(n.fechaPublicacion)}</b></div><div>Fecha de detección<b>${fd(n.fechaDeteccion)}</b></div>
   <div>Institución<b>${co?`<a href="#competidor-${esc(co.id)}">${esc(co.nombre)}</a>`:esc(n.institucion||'—')}</b></div><div>Territorio<b>${esc(n.territorio||'—')}</b></div><div>Fuente original<b>${first?`<a href="${esc(first)}" target="_blank" rel="noopener">${esc(n.fuente||'Abrir')}</a>`:esc(n.fuente||'—')}</b></div>
   <div>Confiabilidad<b>${esc(CONF[n.confianza]||'—')}</b></div><div>Área relacionada<b>${esc(arr(n.areas).join(', ')||'—')}</b></div>
  </div>
  <div class="body">
   <h2>Resumen ejecutivo</h2><p>${esc(n.resumen)}</p>
   <h2>Qué ocurrió</h2>${String(n.descripcion||'').split('\n').filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('')}
   ${n.contexto?`<h2>Contexto</h2><p>${esc(n.contexto)}</p>`:''}
   ${n.antecedentes?`<h2>Antecedentes</h2><p>${esc(n.antecedentes)}</p>`:''}
   ${arr(n.hechos).length||arr(n.hipotesis).length?`<div class="so" style="background:transparent;border-top:1px solid var(--rule)"><div class="two"><div><h3>Hechos verificados</h3><ul>${arr(n.hechos).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Hipótesis e interpretaciones</h3><ul>${arr(n.hipotesis).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul></div></div></div>`:''}
  </div>
  <section class="so"><h2>¿Qué significa esto para Cesde?</h2><div class="body"><p>${esc(n.impactoCesde)}</p></div>
   <div class="two"><div><h3>Oportunidades</h3><ul>${arr(n.oportunidades).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul></div><div><h3>Amenazas</h3><ul>${arr(n.amenazas).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul></div></div>
   <h3>Acciones recomendadas</h3><ul>${arr(n.acciones).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul></section>
  <h2 style="font-size:15px">Fuentes y enlaces verificables</h2><ul>${src.map(s=>`<li>${url(s.url)?`<a href="${esc(url(s.url))}" target="_blank" rel="noopener">${esc(s.nombre||s.url)}</a>`:esc(s.nombre)} <span class="status">${esc(s.tipo||'')}${s.fecha?' · '+fd(s.fecha):''}</span></li>`).join('')}</ul>
  ${first?`<p><a class="ib solid" href="${esc(first)}" target="_blank" rel="noopener">Ir a la fuente original</a></p>`:''}
  ${n.notaConfianza?`<p class="status">Nota de verificación: ${esc(n.notaConfianza)}</p>`:''}
 </article>
 <aside style="padding-top:20px">
  <div class="panel"><h3>Calificación</h3><div class="score">${score(n)}</div><div>${lvl(n)} ${rev(n)}</div>
   <div class="crit">${CRIT.map(([k,l])=>`<span>${l} <span class="status">(${w[k]}%)</span></span><span class="num">${+(n.criterios||{})[k]||0}</span><span class="tr"><i style="width:${Math.max(0,Math.min(100,+(n.criterios||{})[k]||0))}%"></i></span>`).join('')}</div>
   <p class="status" style="margin:6px 0 0">Confiabilidad de la información: <b>${esc(CONF[n.confianza]||'—')}</b>. Se mide aparte de la importancia.</p></div>
  <div class="panel"><h3>Acciones</h3><div class="tags">
   <button class="ib" data-fav="${esc(n.id)}">${isFav(n)?'Quitar de favoritos':'Guardar en favoritos'}</button>
   <button class="ib" data-unread="${esc(n.id)}">Marcar como no leída</button>
   <button class="ib" data-export-one="${esc(n.id)}">Exportar ficha</button></div></div>
  <div class="panel"><h3>Notas internas</h3>${notes.map(x=>`<div class="note" data-author="${esc(x.autor||'')}">${esc(x.texto)}<small><span class="who">${x.autor?'':'Anónimo'}</span> · ${fdt(x.at)}</small></div>`).join('')||'<p class="status">Sin notas.</p>'}
   ${useDb()&&S.canWrite!==false?`<form id="noteform" data-id="${esc(n.id)}"><label class="sr" for="notetxt">Nueva nota</label><textarea class="inp" id="notetxt" style="width:100%;margin-top:8px" placeholder="Agrega contexto, decisiones o responsables…" maxlength="2000"></textarea><button class="ib" style="margin-top:8px">Guardar nota</button></form>`:'<p class="status">Las notas requieren la base de datos compartida y permiso de colaborador.</p>'}</div>
  ${rel.length?`<div class="panel"><h3>Relacionadas</h3>${rel.map(x=>`<div class="note"><a href="#nota-${esc(x.id)}">${esc(x.titular)}</a><small>${fd(x.fechaPublicacion)}</small></div>`).join('')}</div>`:''}
 </aside></div>`;
}

/* competitors */
V.competencia=()=>{
 const f=S.f.comp||{tipo:'',q:'',cmp:[]};const comps=D('competitors');
 const act=c=>D('news').filter(n=>n.competidorId===c.id);
 const list=comps.filter(c=>(!f.tipo||c.tipo===f.tipo)&&(!f.q||(c.nombre+' '+(c.naturaleza||'')).toLowerCase().includes(f.q.toLowerCase()))).sort((a,b)=>act(b).length-act(a).length||a.nombre.localeCompare(b.nombre));
 const cmp=arr(f.cmp).map(compById).filter(Boolean);
 const news=byDate(D('news').filter(n=>n.categoria==='competencia'||n.competidorId));
 return `<div class="vhead"><h1>Competencia</h1><p>Observatorio de competidores. La clasificación directo/indirecto es una propuesta inicial basada en información pública; Mercadeo debe validarla en Configuración.</p></div>
 <div class="bar"><label class="fld">Buscar<input id="cq" value="${esc(f.q)}" placeholder="Nombre o tipo"></label>
  <label class="fld">Tipo<select id="ctipo"><option value="">Todos</option><option value="directo" ${f.tipo==='directo'?'selected':''}>Directos</option><option value="indirecto" ${f.tipo==='indirecto'?'selected':''}>Indirectos</option></select></label>
  <span class="status" style="margin-left:auto">${list.length} competidores · marca hasta 3 para comparar</span>${useDb()&&S.canWrite!==false?'<button class="ib" id="addcomp">Agregar competidor</button>':''}</div>
 <div class="scroll"><table class="stack"><thead><tr><th>Comparar</th><th>Institución</th><th>Tipo</th><th>Naturaleza</th><th class="num">Movimientos</th><th>Último movimiento</th></tr></thead><tbody>
 ${list.map(c=>{const a=byDate(act(c));return `<tr><td data-l="Comparar"><label class="chk"><input type="checkbox" data-cmp="${esc(c.id)}" ${arr(f.cmp).includes(c.id)?'checked':''}><span class="sr">Comparar ${esc(c.nombre)}</span></label></td><td data-l="Institución"><a href="#competidor-${esc(c.id)}"><b>${esc(c.nombre)}</b></a></td><td data-l="Tipo">${c.tipo==='directo'?'Directo':'Indirecto'}</td><td data-l="Naturaleza">${esc(c.naturaleza||'')}</td><td data-l="Movimientos" class="num">${a.length}</td><td data-l="Último">${a[0]?`<a href="#nota-${esc(a[0].id)}">${fd(a[0].fechaPublicacion)}</a>`:'—'}</td></tr>`;}).join('')}
 </tbody></table></div>
 ${cmp.length>1?compareTable(cmp):''}
 <div id="compform"></div>
 <section class="band"><div class="sechead"><h2>Últimos movimientos</h2></div>${listRows(news)}</section>`;
};
function compareTable(cs){const rows=[['Tipo',c=>c.tipo],['Naturaleza',c=>c.naturaleza],['Territorio',c=>arr(c.territorio).join(', ')],['Sitio web',c=>url(c.web)?`<a href="${esc(url(c.web))}" target="_blank" rel="noopener">${esc(c.web.replace(/^https:\/\//,''))}</a>`:'—'],['Oferta comparable',c=>arr(c.oferta).map(o=>esc(o.programa+(o.nivel?' ('+o.nivel+')':''))).join('<br>')||'Por documentar'],['Precios publicados',c=>arr(c.oferta).filter(o=>o.precio).map(o=>esc(o.programa+': '+o.precio)).join('<br>')||'Sin precio publicado registrado'],['Movimientos recientes',c=>byDate(D('news').filter(n=>n.competidorId===c.id)).slice(0,3).map(n=>`<a href="#nota-${esc(n.id)}">${esc(n.titular)}</a>`).join('<br>')||'—'],['Diferenciación para Cesde',c=>arr(c.diferenciacion).map(esc).join('<br>')||'—']];
 return `<section class="band"><div class="sechead"><h2>Comparación</h2></div><div class="scroll"><table><thead><tr><th></th>${cs.map(c=>`<th>${esc(c.nombre)}</th>`).join('')}</tr></thead><tbody>${rows.map(([l,f])=>`<tr><th>${l}</th>${cs.map(c=>`<td>${l==='Sitio web'||l==='Movimientos recientes'||l==='Oferta comparable'||l==='Precios publicados'||l==='Diferenciación para Cesde'?f(c):esc(f(c)||'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;}
function compView(id){
 const c=compById(id);if(!c)return empty('Competidor no encontrado.');
 const mv=byDate(D('news').filter(n=>n.competidorId===c.id));const reg=[...arr(c.registros)].sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
 const red=Object.entries(c.redes||{}).filter(([,v])=>url(v));
 const edit=useDb()&&S.canWrite!==false;
 return `<div class="vhead"><p><a href="#competencia">← Observatorio</a></p><h1>${esc(c.nombre)}</h1><p>${c.tipo==='directo'?'Competidor directo':'Competidor indirecto'} · ${esc(c.naturaleza||'')} · ${esc(arr(c.territorio).join(', '))}</p></div>
 <div class="cols"><div>
  <h2 class="h2">Propuesta de valor observada</h2><p class="body"><span style="font-family:var(--read);font-size:17px">${esc(c.propuesta||'Por documentar con información pública verificable.')}</span></p>
  <h2 class="h2">Oferta y precios publicados</h2>${arr(c.oferta).length?`<div class="scroll"><table class="stack"><thead><tr><th>Programa</th><th>Nivel</th><th>Modalidad</th><th>Precio publicado</th><th>Fuente</th></tr></thead><tbody>${arr(c.oferta).map(o=>`<tr><td data-l="Programa">${esc(o.programa)}</td><td data-l="Nivel">${esc(o.nivel||'')}</td><td data-l="Modalidad">${esc(o.modalidad||'')}</td><td data-l="Precio">${esc(o.precio||'No registrado')}</td><td data-l="Fuente">${url(o.fuente)?`<a href="${esc(url(o.fuente))}" target="_blank" rel="noopener">Ver</a>`:'—'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="status">Sin oferta registrada todavía.</p>'}
  <h2 class="h2">Historial de movimientos</h2>${listRows(mv,'Sin movimientos registrados en el periódico.')}
  ${reg.length?`<h3 class="h3">Cambios estratégicos registrados manualmente</h3><ul>${reg.map(r=>`<li>${fd(r.fecha)} · ${esc(r.texto)} ${url(r.url)?`<a href="${esc(url(r.url))}" target="_blank" rel="noopener">fuente</a>`:''}</li>`).join('')}</ul>`:''}
  ${edit?`<form id="regform" data-id="${esc(c.id)}" class="panel" style="margin-top:16px"><h3>Registrar cambio observable</h3><div class="bar" style="border:0;padding:0"><label class="fld">Fecha<input type="date" id="rgf" required></label><label class="fld" style="flex:1 1 220px">Qué cambió<input id="rgt" required maxlength="300"></label><label class="fld" style="flex:1 1 200px">URL de la fuente (https)<input id="rgu" type="url" pattern="https://.*" required></label><button class="ib">Registrar</button></div></form>`:''}
 </div><aside>
  <div class="panel"><h3>Enlaces oficiales</h3>${url(c.web)?`<p><a href="${esc(url(c.web))}" target="_blank" rel="noopener">${esc(c.web)}</a></p>`:''}${red.map(([k,v])=>`<p><a href="${esc(url(v))}" target="_blank" rel="noopener">${esc(k)}</a></p>`).join('')||'<p class="status">Redes oficiales por registrar.</p>'}</div>
  <div class="panel"><h3>Oportunidades de diferenciación para Cesde</h3><ul style="margin:0;padding-left:18px">${arr(c.diferenciacion).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>Por analizar</li>'}</ul></div>
  ${c.notas?`<div class="panel"><h3>Antecedentes</h3><p style="margin:0">${esc(c.notas)}</p></div>`:''}
  ${edit?`<div class="panel"><button class="ib" data-editcomp="${esc(c.id)}">Editar ficha</button></div><div id="compform"></div>`:''}
 </aside></div>`;
}
function compForm(c={}){return `<form id="cform" class="panel" data-id="${esc(c.id||'')}"><h3>${c.id?'Editar':'Nuevo'} competidor</h3>
 <div class="bar" style="border:0;padding:0">
 <label class="fld" style="flex:1 1 220px">Nombre<input id="cf-n" required value="${esc(c.nombre||'')}"></label>
 <label class="fld">Tipo<select id="cf-t"><option value="directo" ${c.tipo==='directo'?'selected':''}>Directo</option><option value="indirecto" ${c.tipo==='indirecto'?'selected':''}>Indirecto</option></select></label>
 <label class="fld" style="flex:1 1 200px">Naturaleza<input id="cf-k" value="${esc(c.naturaleza||'')}" placeholder="ETDH privada, IES pública…"></label>
 <label class="fld" style="flex:1 1 220px">Sitio web (https)<input id="cf-w" type="url" value="${esc(c.web||'')}"></label>
 <label class="fld" style="flex:1 1 220px">Territorios (coma)<input id="cf-r" value="${esc(arr(c.territorio).join(', '))}"></label>
 <label class="fld" style="flex:1 1 100%">Redes oficiales (una por línea: nombre=https://…)<textarea id="cf-s">${esc(Object.entries(c.redes||{}).map(([k,v])=>k+'='+v).join('\n'))}</textarea></label>
 <label class="fld" style="flex:1 1 100%">Propuesta de valor observada<textarea id="cf-p">${esc(c.propuesta||'')}</textarea></label>
 <label class="fld" style="flex:1 1 100%">Diferenciación para Cesde (una por línea)<textarea id="cf-d">${esc(arr(c.diferenciacion).join('\n'))}</textarea></label>
 </div><button class="ib solid">Guardar</button> <button type="button" class="ib" id="cf-x">Cancelar</button></form>`;}

/* alerts */
V.alertas=()=>{
 const f=S.f.al||{estado:'',lv:'',r:''};const al=alerts();
 const list=al.filter(a=>(!f.estado||a.estado===f.estado)&&(!f.lv||level(score(a.n))===f.lv)&&(!f.r||(f.r==='no'?!a.read:a.read)));
 const st={nueva:'Nueva',revisada:'Revisada',seguimiento:'En seguimiento',resuelta:'Resuelta'};
 return `<div class="vhead"><h1>Alertas</h1><p>Se genera una alerta por hallazgo (sin duplicados) cuando su importancia supera ${cfg().alertas.umbral} puntos. El umbral y los tipos se ajustan en <a href="#config">Configuración</a>. El estado es compartido por el equipo; la lectura es personal.</p></div>
 <div class="bar"><label class="fld">Estado<select data-af="estado"><option value="">Todos</option>${Object.entries(st).map(([k,v])=>`<option value="${k}" ${f.estado===k?'selected':''}>${v}</option>`).join('')}</select></label>
 <label class="fld">Importancia<select data-af="lv"><option value="">Todas</option>${LV.map(([k,v])=>`<option value="${k}" ${f.lv===k?'selected':''}>${v}</option>`).join('')}</select></label>
 <label class="fld">Lectura<select data-af="r"><option value="">Todas</option><option value="no" ${f.r==='no'?'selected':''}>No leídas</option><option value="si" ${f.r==='si'?'selected':''}>Leídas</option></select></label>
 <button class="ib" id="readall" style="margin-left:auto">Marcar todas como leídas</button></div>
 ${list.length?`<div class="rows">${list.map(a=>{const n=a.n;const s0=arr(n.fuentes)[0]||{};return `<article ${a.read?'':'style="box-shadow:inset 3px 0 0 var(--brand);padding-left:12px"'}><div>${lvl(n)}<p class="status">${esc(st[a.estado])}${a.at?' · '+fdt(a.at):''}</p></div>
 <div><div class="tags">${tag(n.categoria)}${ntag(n.naturaleza)}${rev(n)}</div><h3 class="h2"><a href="#nota-${esc(n.id)}" data-ra="${esc(a.id)}">${esc(n.titular)}</a></h3>
 <p style="margin:4px 0"><b>Qué ocurrió:</b> ${esc(n.resumen)}</p><p style="margin:4px 0"><b>Quién:</b> ${esc(n.institucion||'—')} · <b>Cuándo:</b> ${fd(n.fechaEvento||n.fechaPublicacion)}</p>
 <p style="margin:4px 0"><b>Impacto potencial:</b> ${esc(n.impactoCesde)}</p><p style="margin:4px 0"><b>Acción recomendada:</b> ${esc(arr(n.acciones)[0]||'—')}</p>
 <p style="margin:4px 0">${url(s0.url)?`<a href="${esc(url(s0.url))}" target="_blank" rel="noopener">Fuente: ${esc(s0.nombre||n.fuente)}</a>`:''}</p></div>
 <div class="side">${['revisada','seguimiento','resuelta'].map(e=>`<button class="ib" data-ast="${esc(a.id)}" data-v="${e}" ${a.estado===e?'aria-pressed="true" style="background:var(--ink);color:var(--bg)"':''} ${useDb()&&S.canWrite!==false?'':'disabled title="Requiere la base compartida"'}>${st[e]}</button>`).join('')}</div></article>`;}).join('')}</div>`:empty('No hay alertas con esos filtros.')}`;
};

/* archive + filters */
function filtered(f){
 const q=(f.q||'').toLowerCase().trim();
 return byDate(D('news').filter(n=>{
  if(q&&!JSON.stringify([n.titular,n.subtitulo,n.resumen,n.institucion,n.fuente,n.descripcion,n.impactoCesde]).toLowerCase().includes(q))return false;
  const dt=n.fechaPublicacion||n.fechaDeteccion;
  if(f.desde&&dt<f.desde)return false; if(f.hasta&&dt>f.hasta)return false;
  if(f.cat&&n.categoria!==f.cat)return false; if(f.comp&&n.competidorId!==f.comp)return false;
  if(f.lv&&level(score(n))!==f.lv)return false; if(f.src&&n.fuente!==f.src)return false;
  if(f.ter&&n.territorio!==f.ter)return false; if(f.nat&&n.naturaleza!==f.nat)return false;
  if(f.read==='no'&&isRead(n))return false; if(f.read==='si'&&!isRead(n))return false;
  if(f.fav&&!isFav(n))return false; if(f.ed){const e=D('editions').find(x=>x.id===f.ed);if(e&&!arr(e.newsIds).includes(n.id))return false;}
  return true;}));
}
V.archivo=()=>{
 const f=S.f.ar||{};const all=D('news');const list=filtered(f);
 const opt=(vals,cur)=>vals.map(([v,l])=>`<option value="${esc(v)}" ${cur===v?'selected':''}>${esc(l)}</option>`).join('');
 const uniq=k=>[...new Set(all.map(n=>n[k]).filter(Boolean))].sort();
 const eds=byEd(D('editions'));
 return `<div class="vhead"><h1>Archivo</h1><p>Todas las noticias y ediciones conservadas. Los filtros se combinan entre sí.</p></div>
 <form class="bar" id="arform">
  <label class="fld" style="flex:1 1 220px">Palabras clave<input id="ar-q" type="search" value="${esc(f.q||'')}"></label>
  <label class="fld">Desde<input id="ar-desde" type="date" value="${esc(f.desde||'')}"></label><label class="fld">Hasta<input id="ar-hasta" type="date" value="${esc(f.hasta||'')}"></label>
  <label class="fld">Categoría<select id="ar-cat"><option value="">Todas</option>${opt(Object.entries(CATS).map(([k,v])=>[k,v.n]),f.cat)}</select></label>
  <label class="fld">Competidor<select id="ar-comp"><option value="">Todos</option>${opt(D('competitors').map(c=>[c.id,c.nombre]),f.comp)}</select></label>
  <label class="fld">Importancia<select id="ar-lv"><option value="">Todas</option>${opt(LV,f.lv)}</select></label>
  <label class="fld">Fuente<select id="ar-src"><option value="">Todas</option>${opt(uniq('fuente').map(x=>[x,x]),f.src)}</select></label>
  <label class="fld">Territorio<select id="ar-ter"><option value="">Todos</option>${opt(uniq('territorio').map(x=>[x,x]),f.ter)}</select></label>
  <label class="fld">Tipo de impacto<select id="ar-nat"><option value="">Todos</option>${opt(Object.entries(NAT),f.nat)}</select></label>
  <label class="fld">Lectura<select id="ar-read"><option value="">Todas</option>${opt([['no','No leídas'],['si','Leídas']],f.read)}</select></label>
  <label class="fld">Edición<select id="ar-ed"><option value="">Todas</option>${opt(eds.map(e=>[e.id,edName(e)+' · '+fd(e.fecha)]),f.ed)}</select></label>
  <label class="chk"><input type="checkbox" id="ar-fav" ${f.fav?'checked':''}> Solo favoritos</label>
  <button class="ib solid">Filtrar</button><button type="button" class="ib" id="ar-clear">Limpiar</button>
 </form>
 <div class="bar" style="border:0"><span class="status">${list.length} resultados</span><span style="margin-left:auto" class="tags"><button class="ib" data-export="csv">Exportar CSV</button><button class="ib" data-export="json">Exportar JSON</button></span></div>
 ${listRows(list)}
 <section class="band"><div class="sechead"><h2>Ediciones</h2><label class="fld">Ir a la fecha<input type="date" id="ed-date"></label></div>
 ${eds.length?`<div class="scroll"><table class="stack"><thead><tr><th>Edición</th><th>Fecha</th><th>Periodo</th><th class="num">Noticias</th><th></th></tr></thead><tbody>${eds.map(e=>`<tr><td data-l="Edición">${esc(edName(e))}</td><td data-l="Fecha">${fd(e.fecha)}</td><td data-l="Periodo">${esc(e.periodo||'')}</td><td data-l="Noticias" class="num">${arr(e.newsIds).length}</td><td><button class="ib" data-open-ed="${esc(e.id)}">Abrir</button></td></tr>`).join('')}</tbody></table></div>`:empty('Sin ediciones.')}</section>`;
};

/* dashboard */
V.datos=()=>{
 const N=D('news');if(!N.length)return `<div class="vhead"><h1>Datos</h1></div>`+empty('Sin registros para analizar.');
 const cnt=(list,key)=>list.reduce((m,x)=>{const k=typeof key==='function'?key(x):x[key];m[k]=(m[k]||0)+1;return m;},{});
 const bars=(obj,lab,col,flt)=>{const e=Object.entries(obj).sort((a,b)=>b[1]-a[1]);const mx=Math.max(1,...e.map(x=>x[1]));return e.map(([k,v])=>`<button class="hb" data-goarch='${esc(JSON.stringify({[flt]:k}))}' style="--c:${col?col(k):'var(--brand)'}"><span>${esc(lab?lab(k):k)}</span><span class="t"><i style="width:${v/mx*100}%"></i></span><span class="num">${v}</span></button>`).join('');};
 const lv=cnt(N,n=>level(score(n)));const tot=N.length;
 const lvCol={critica:'#db2771',alta:'#ff5d31',media:'#1cb8ff',baja:'#94a3a0',informativa:'#d4d9d6'};
 const nat=cnt(N,'naturaleza');
 const compAct=cnt(N.filter(n=>n.competidorId),'competidorId');
 const run=[...D('runs')].sort((a,b)=>String(b.fin).localeCompare(String(a.fin)))[0];
 const crit=alerts().filter(a=>level(score(a.n))==='critica');
 return `<div class="vhead"><h1>Datos</h1><p>Indicadores calculados en vivo a partir de los registros del periódico (${tot} noticias, ${D('competitors').length} competidores, ${D('sources').length} fuentes). Cada barra abre el archivo filtrado.</p></div>
 <div class="dash">
 <section><h3>Noticias por categoría</h3>${bars(cnt(N,'categoria'),k=>CATS[k]?.n||k,k=>CATS[k]?.bg==='#fde6e0'?'#ff5d31':CATS[k]?.bg,'cat')}</section>
 <section><h3>Evolución por fecha de publicación</h3><div class="bar" style="border:0;padding:0 0 8px"><label class="fld">Agrupar<select id="evo"><option value="w">Semanal</option><option value="m" ${S.f.evo==='m'?'selected':''}>Mensual</option></select></label></div><div class="fig" id="evofig"><svg role="img" aria-label="Noticias por periodo"></svg></div></section>
 <section><h3>Competidores con mayor actividad observada</h3>${Object.keys(compAct).length?bars(compAct,k=>compById(k)?.nombre||k,()=>'#db2771','comp'):'<p class="status">Sin movimientos asociados a competidores.</p>'}</section>
 <section><h3>Distribución de importancia</h3><div class="seg">${LV.map(([k])=>lv[k]?`<i style="width:${lv[k]/tot*100}%;background:${lvCol[k]}" title="${lvName(k)}: ${lv[k]}"></i>`:'').join('')}</div><div class="legend">${LV.map(([k,l])=>`<span style="--c:${lvCol[k]}">${l} ${lv[k]||0}</span>`).join('')}</div>
  <p class="status">${N.filter(needsReview).length} hallazgos marcados «Por verificar».</p></section>
 <section><h3>Oportunidades y amenazas</h3>${bars(nat,k=>NAT[k]||k,k=>({oportunidad:'#94d8be',amenaza:'#db2771',tendencia:'#1cb8ff',movimiento:'#ff5d31',regulatorio:'#652d90',general:'#94a3a0'})[k],'nat')}
  <p class="status">${N.reduce((s,n)=>s+arr(n.oportunidades).length,0)} oportunidades y ${N.reduce((s,n)=>s+arr(n.amenazas).length,0)} amenazas descritas en las fichas.</p></section>
 <section><h3>Alertas críticas</h3>${crit.length?crit.map(a=>`<p style="margin:0 0 8px"><a href="#nota-${esc(a.n.id)}">${esc(a.n.titular)}</a> <span class="status">· ${esc(a.estado)}</span></p>`).join(''):'<p class="status">Sin alertas críticas.</p>'}</section>
 <section><h3>Tendencias identificadas</h3>${sorted(N.filter(n=>n.naturaleza==='tendencia')).map(n=>`<p style="margin:0 0 8px"><a href="#nota-${esc(n.id)}">${esc(n.titular)}</a></p>`).join('')||'<p class="status">—</p>'}</section>
 <section><h3>Fuentes consultadas</h3>${run?`<p>Última corrida: ${fdt(run.fin)} · ${esc(run.estado)}</p><div class="seg">${(()=>{const a=arr(run.consultadas).length,b=arr(run.noDisponibles).length,t=Math.max(1,a+b);return `<i style="width:${a/t*100}%;background:#94d8be"></i><i style="width:${b/t*100}%;background:#ff5d31"></i>`;})()}</div><div class="legend"><span style="--c:#94d8be">Consultadas ${arr(run.consultadas).length}</span><span style="--c:#ff5d31">No disponibles ${arr(run.noDisponibles).length}</span></div><p class="status">No disponibles: ${esc(arr(run.noDisponibles).join('; '))}</p>`:'<p class="status">Sin registros de investigación.</p>'}
  ${bars(cnt(N,'fuente'),null,()=>'#652d90','src')}</section>
 </div>`;
};
function drawEvo(){const s=$('#evofig svg');if(!s)return;const W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const m=S.f.evo==='m';const key=d=>{const x=pd(d);if(!x)return null;if(m)return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}`;const t=new Date(x);t.setDate(t.getDate()-((t.getDay()+6)%7));return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;};
 const c={};for(const n of D('news')){const k=key(n.fechaPublicacion);if(k)c[k]=(c[k]||0)+1;}
 const ks=Object.keys(c).sort().slice(-10);if(!ks.length){s.innerHTML='';return;}
 const mx=Math.max(...ks.map(k=>c[k]));const L=28,B=28,T=18,bw=(W-L-8)/ks.length;
 const lab=k=>m?new Intl.DateTimeFormat('es-CO',{month:'short',year:'2-digit'}).format(pd(k+'-01')):fd(k,{day:'numeric',month:'short'});
 s.innerHTML=`<line x1="${L}" x2="${W-4}" y1="${H-B}" y2="${H-B}" stroke="currentColor" stroke-width="1"/>`+ks.map((k,i)=>{const h=(H-B-T)*c[k]/mx,x=L+i*bw+bw*.18,w=bw*.64;return `<rect x="${x}" y="${H-B-h}" width="${w}" height="${h}" fill="var(--brand)"><title>${esc(lab(k))}: ${c[k]}</title></rect><text x="${x+w/2}" y="${H-B-h-5}" text-anchor="middle">${c[k]}</text>${W<520&&i%2?'':`<text x="${x+w/2}" y="${H-8}" text-anchor="middle">${esc(lab(k))}</text>`}`;}).join('');}
const evoRO=new ResizeObserver(()=>drawEvo());

/* sources */
V.fuentes=()=>{const src=[...D('sources')].sort((a,b)=>(b.activa?1:0)-(a.activa?1:0)||String(a.nombre).localeCompare(b.nombre));const edit=useDb()&&S.canWrite!==false;
 const run=[...D('runs')].sort((a,b)=>String(b.fin).localeCompare(String(a.fin)))[0];
 return `<div class="vhead"><h1>Fuentes</h1><p>Directorio editable que consulta cada investigación. Prioridad: fuentes primarias y oficiales. ${run?`La última corrida (${fdt(run.fin)}) consultó ${arr(run.consultadas).length} y no pudo usar ${arr(run.noDisponibles).length}.`:''}</p></div>
 ${edit?`<form id="srcform" class="bar"><label class="fld" style="flex:1 1 200px">Nombre<input id="sf-n" required></label><label class="fld" style="flex:1 1 240px">URL (https)<input id="sf-u" type="url" pattern="https://.*" required></label><label class="fld">Tipo<select id="sf-t"><option>Oficial</option><option>Prensa</option><option>Institucional</option><option>Sectorial</option><option>Internacional</option><option>Plataforma</option></select></label><label class="fld">Territorio<input id="sf-r" value="Colombia"></label><button class="ib solid">Agregar fuente</button></form>`:''}
 <div class="scroll"><table class="stack"><thead><tr><th>Fuente</th><th>Tipo</th><th>Territorio</th><th>Último estado</th><th>Activa</th>${edit?'<th></th>':''}</tr></thead><tbody>
 ${src.map(s=>`<tr><td data-l="Fuente">${url(s.url)?`<a href="${esc(url(s.url))}" target="_blank" rel="noopener">${esc(s.nombre)}</a>`:esc(s.nombre)}</td><td data-l="Tipo">${esc(s.tipo||'')}</td><td data-l="Territorio">${esc(s.territorio||'')}</td><td data-l="Estado">${esc(s.estado||'Sin consultar')}</td>
 <td data-l="Activa"><label class="chk"><input type="checkbox" data-src-act="${esc(s.id)}" ${s.activa?'checked':''} ${edit?'':'disabled'}><span class="sr">Activa</span></label></td>${edit?`<td><button class="ib" data-src-del="${esc(s.id)}">Eliminar</button></td>`:''}</tr>`).join('')}
 </tbody></table></div>`;};

/* config */
V.config=()=>{const c=cfg();const edit=useDb()&&S.canWrite!==false;const sum=Object.values(c.weights).reduce((a,b)=>a+(+b||0),0);
 const ta=(id,l,v,ph)=>`<label class="fld" style="flex:1 1 100%">${l}<textarea id="${id}" ${edit?'':'disabled'} placeholder="${esc(ph||'')}">${esc(arr(v).join('\n'))}</textarea></label>`;
 return `<div class="vhead"><h1>Configuración</h1><p>Insumos institucionales, calificación, alertas e identidad. ${edit?'Los cambios se guardan en la base compartida y aplican a todo el equipo.':'Solo lectura: se requiere la base compartida y permiso de colaborador.'}</p></div>
 <form id="cfgform">
 <section class="band"><div class="sechead"><h2>Insumos institucionales</h2></div>
  <p class="status">Pendientes de entrega por Cesde: buyer personas, objetivos de Mercadeo y Comercial y manual de identidad. El portafolio y las sedes se tomaron de cesde.edu.co el 4 dic 2026.</p>
  <div class="bar" style="border:0">
  ${ta('c-prog','Portafolio de programas (uno por línea: Sede · Programa · Escuela)',c.programas)}
  ${ta('c-pers','Buyer personas (una por línea)',c.personas,'Pendiente de insumo de Cesde')}
  ${ta('c-obj','Objetivos estratégicos de Mercadeo y Comercial (uno por línea)',c.objetivos,'Pendiente de insumo de Cesde')}
  ${ta('c-ter','Territorios prioritarios (uno por línea)',c.territorios)}
  ${ta('c-tem','Temas estratégicos a monitorear (uno por línea)',c.temas)}
  <label class="fld">Color principal<input type="color" id="c-brand" value="${esc(c.brand.primario)}" ${edit?'':'disabled'}></label>
  <p class="status" style="flex:1 1 300px">Paleta tomada de las variables CSS públicas de cesde.edu.co (magenta #db2771, naranja #ff5d31, morado #652d90, limón #cdf42a, azul #1cb8ff, tinta #15151b). Validar con el manual de identidad.</p></div></section>
 <section class="band"><div class="sechead"><h2>Sistema de calificación</h2><span class="status" id="wsum">Suma de pesos: ${sum}%</span></div>
  <div class="bar" style="border:0">${CRIT.map(([k,l])=>`<label class="fld">${l} (%)<input type="number" min="0" max="100" step="1" data-w="${k}" value="${esc(c.weights[k])}" ${edit?'':'disabled'} style="width:120px"></label>`).join('')}</div>
  <div class="bar" style="border:0">${['critica','alta','media','baja'].map(k=>`<label class="fld">${lvName(k)} desde<input type="number" min="0" max="100" data-th="${k}" value="${esc(c.thresholds[k])}" ${edit?'':'disabled'} style="width:110px"></label>`).join('')}<p class="status">Por debajo de «Baja»: Informativa.</p></div></section>
 <section class="band"><div class="sechead"><h2>Alertas</h2></div>
  <div class="bar" style="border:0"><label class="fld">Umbral de importancia<input type="number" id="c-umb" min="0" max="100" value="${esc(c.alertas.umbral)}" ${edit?'':'disabled'} style="width:120px"></label></div>
  <div class="tags">${Object.entries(NAT).map(([k,v])=>`<label class="chk"><input type="checkbox" data-an="${k}" ${arr(c.alertas.naturalezas).includes(k)?'checked':''} ${edit?'':'disabled'}> ${v}</label>`).join('')}</div>
  <div class="tags">${Object.entries(CATS).map(([k,v])=>`<label class="chk"><input type="checkbox" data-ac="${k}" ${arr(c.alertas.categorias).includes(k)?'checked':''} ${edit?'':'disabled'}> ${v.n}</label>`).join('')}</div></section>
 ${edit?'<p><button class="ib solid">Guardar configuración</button></p>':''}
 </form>
 <section class="band"><div class="sechead"><h2>Fuentes</h2><a href="#fuentes">Abrir directorio de fuentes</a></div></section>`;};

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

/* ---------- router ---------- */
function route(){return (location.hash||'#general').slice(1)||'general';}
function render(){
 const r=route();renderNav(r);renderHeader();
 let h;
 if(S.mode==='cargando'&&!S.snap)h='<p class="skel">Cargando la edición…</p>';
 else if(r.startsWith('nota-'))h=articleView(r.slice(5));
 else if(r.startsWith('competidor-'))h=compView(r.slice(11));
 else h=(V[r]||V.portada)();
 const v=$('#view');v.innerHTML=h;
 const f=$('#evofig svg');if(f){evoRO.disconnect();evoRO.observe(f);drawEvo();}
 resolveAuthors();
 $('#foot').textContent=`${D('news').length} noticias · ${D('competitors').length} competidores · ${D('sources').length} fuentes en el directorio. Portafolio, sedes y paleta tomados de cesde.edu.co.`;
}
let lastRoute='';
window.addEventListener('hashchange',()=>{const r=route();render();if(r!==lastRoute){window.scrollTo({top:isGen(r)?0:$('nav.sec').offsetTop,behavior:'instant'});}lastRoute=r;closePop();if(S.menu){S.menu=false;renderNav(r);}});

/* ---------- capabilities ---------- */
const use=n=>window.claude?.use?Promise.resolve(window.claude.use(n)).catch(()=>null):Promise.resolve(null);
async function resolveAuthors(){const els=$$('.note[data-author]').filter(e=>e.dataset.author);if(!els.length||!S.user?.profiles)return;try{const ps=await S.user.profiles([...new Set(els.map(e=>e.dataset.author))]);for(const e of els){const w=e.querySelector('.who');if(w)w.textContent=ps?.[e.dataset.author]?.name||'Colaborador';}}catch{}}
async function loadSnapshot(mode){try{const r=await fetch(SNAPSHOT);if(!r.ok)throw 0;S.snap=await r.json();}catch{S.snap={news:[],competitors:[],sources:[],editions:[],runs:[]};}if(S.mode!=='db')S.mode=mode;render();}
function loadLocalPrefs(){try{const p=JSON.parse(localStorage.getItem('ci-prefs')||'null');if(p)S.prefs={read:arr(p.read),fav:arr(p.fav),readAlerts:arr(p.readAlerts)};}catch{}}
let prefT=null,prefQ=Promise.resolve();
function savePrefs(){try{localStorage.setItem('ci-prefs',JSON.stringify(S.prefs));}catch{}
 if(S.db&&S.uid){clearTimeout(prefT);prefT=setTimeout(()=>{prefQ=prefQ.then(()=>S.db.doc(`data/users/${S.uid}/prefs`).set({...S.prefs,at:nowIso()})).catch(()=>{});},700);}}
function markRead(id){if(!S.prefs.read.includes(id)){S.prefs.read=[...S.prefs.read,id].slice(-2000);const a='a-'+id;if(!S.prefs.readAlerts.includes(a))S.prefs.readAlerts=[...S.prefs.readAlerts,a];savePrefs();setTimeout(renderHeader,0);}}

async function boot(){
 loadLocalPrefs();render();
 const sm=location.pathname.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);S.slug=sm?sm[0]:'';
 const [db,user]=await Promise.all([use('db'),use('user')]);
 S.user=user;
 if(user){try{S.canWrite=await user.can?.('data.write');}catch{S.canWrite=null;}try{S.uid=await user.id?.();}catch{}}
 if(!db){await loadSnapshot('snapshot');return;}
 S.db=db;
 const T=setTimeout(()=>{if(S.mode==='cargando'){loadSnapshot('lento');}},10000);
 const col=(name,key,map)=>db.collection(name).onSnapshot(s=>{S.d[key]=map?map(s):s.docs.map(d=>({...d.data(),id:d.data().id||d.id}));S.got[key]=S.got[key]||!s.metadata.fromCache||s.docs.length>0;settle(T);},e=>{if(e.code!=='revoked')console.warn(name,e);S.got[key]=true;settle(T,true);});
 col('news','news');col('competitors','competitors');col('sources','sources');col('editions','editions');col('runs','runs');col('notes','notes');
 col('alerts','alerts',s=>Object.fromEntries(s.docs.map(d=>[d.id,d.data()])));
 db.doc('config/main').onSnapshot(s=>{S.d.cfg=s.exists?s.data():null;S.got.cfg=true;settle(T);},()=>{S.got.cfg=true;});
 if(S.uid)db.doc(`data/users/${S.uid}/prefs`).onSnapshot(s=>{if(s.exists&&!s.metadata.hasPendingWrites){const p=s.data();S.prefs={read:[...new Set([...arr(p.read),...S.prefs.read])],fav:arr(p.fav),readAlerts:[...new Set([...arr(p.readAlerts),...S.prefs.readAlerts])]};renderHeader();}},()=>{});
}
let rT=null;
function settle(T,err){
 if(S.got.news){
  clearTimeout(T);
  if(S.d.news.length){S.mode='db';}
  else if(S.mode!=='vacio'){S.mode=err?'error':'vacio';loadSnapshot(S.mode);return;}
 }
 const r=route();if(/^(config|investigar|fuentes)$/.test(r)&&document.activeElement&&$('#view').contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){renderHeader();return;}
 clearTimeout(rT);rT=setTimeout(render,60);
}

/* ---------- writes ---------- */
const q={};function w(path,fn){q[path]=(q[path]||Promise.resolve()).then(fn);return q[path];}
async function guard(p,ok){try{await p;if(ok)toast(ok);return true;}catch(e){toast(e?.code==='quota_exceeded'?'La base de datos está llena: elimina registros antiguos.':e?.code==='invalid_argument'?'No tienes permiso para escribir aquí o el dato no es válido.':'No se pudo guardar. Intenta de nuevo.');if(e?.code==='invalid_argument')S.canWrite=false;return false;}}
const clean=o=>JSON.parse(JSON.stringify(o));
function dedupeKey(n){const u=arr(n.fuentes)[0]?.url||'';return u.replace(/[?#].*$/,'').replace(/\/$/,'').toLowerCase();}
async function importData(obj){
 if(!S.db)throw new Error('Sin base');
 const st=$('#impst');const have=new Set(S.d.news.map(n=>n.id)),keys=new Set(S.d.news.map(dedupeKey).filter(Boolean));
 let nw=0,dup=0,bad=0;
 for(const n of arr(obj.news)){
  if(!n||!n.id||!n.titular||!/^[\w.~:@+-]+$/.test(n.id)||!arr(n.fuentes).some(s=>url(s.url))){bad++;continue;}
  const k=dedupeKey(n);if(have.has(n.id)||(k&&keys.has(k))){dup++;continue;}
  await S.db.doc('news/'+n.id).set(clean(n));have.add(n.id);keys.add(k);nw++;if(st)st.textContent=`Importando… ${nw} nuevas`;
 }
 for(const [c,key] of [['editions','editions'],['competitors','competitors'],['sources','sources'],['runs','runs']])for(const x of arr(obj[key]))if(x&&x.id&&/^[\w.~:@+-]+$/.test(x.id))await S.db.doc(c+'/'+x.id).set(clean(x));
 if(obj.config&&!S.d.cfg)await S.db.doc('config/main').set(clean(obj.config));
 return {nw,dup,bad};
}
async function exportData(fmt,list){
 const rows=list.map(n=>({id:n.id,titular:n.titular,categoria:CATS[n.categoria]?.n||n.categoria,naturaleza:NAT[n.naturaleza]||n.naturaleza,importancia:score(n),nivel:lvName(level(score(n))),confianza:n.confianza,institucion:n.institucion,territorio:n.territorio,fechaEvento:n.fechaEvento,fechaPublicacion:n.fechaPublicacion,fechaDeteccion:n.fechaDeteccion,fuente:n.fuente,url:arr(n.fuentes)[0]?.url||'',resumen:n.resumen,impactoCesde:n.impactoCesde,acciones:arr(n.acciones).join(' | ')}));
 let data,name=`cesde-intelligence-${today()}`;
 if(fmt==='csv'){const h=Object.keys(rows[0]||{id:''});data='﻿'+[h.join(';'),...rows.map(r=>h.map(k=>`"${String(r[k]??'').replace(/"/g,'""')}"`).join(';'))].join('\n');name+='.csv';}
 else{data=JSON.stringify(fmt==='full'?list:rows,null,2);name+='.json';}
 const dl=await use('downloads');
 if(dl){try{await dl.save({filename:name,data});toast('Archivo listo');return;}catch{}}
 try{await navigator.clipboard.writeText(data);toast('Descarga no disponible: datos copiados al portapapeles');}catch{toast('No se pudo exportar en esta vista');}
}

/* ---------- popover ---------- */
function closePop(){$('#popwrap').innerHTML='';$('#bell').setAttribute('aria-expanded','false');}
$('#bell').addEventListener('click',e=>{e.stopPropagation();if($('#popwrap').innerHTML){closePop();return;}
 const al=alerts().filter(a=>a.estado!=='resuelta').slice(0,8);
 $('#popwrap').innerHTML=`<div class="pop" role="dialog" aria-label="Centro de notificaciones"><div class="sechead" style="margin-bottom:6px"><b>Notificaciones</b><a href="#alertas">Centro de alertas</a></div>${al.map(a=>`<a class="row" href="#nota-${esc(a.n.id)}" data-ra="${esc(a.id)}">${a.read?'':'<b style="color:var(--brand)">● </b>'}${lvl(a.n)} ${esc(a.n.titular)}<br><span class="status">${esc(a.n.institucion||'')} · ${fd(a.n.fechaPublicacion)}</span></a>`).join('')||'<p class="status">Sin alertas pendientes.</p>'}</div>`;
 $('#bell').setAttribute('aria-expanded','true');});
document.addEventListener('click',e=>{if(!e.target.closest('.pop')&&!e.target.closest('#bell'))closePop();
 if(e.target.closest('#menubtn')){setMenu(!S.menu);return;}
 if(S.menu&&!e.target.closest('nav.sec'))setMenu(false);
 const j=e.target.closest('[data-jump]');if(j){const t=$('#s-'+j.dataset.jump);t&&t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePop();if(S.menu){setMenu(false);$('#menubtn')?.focus();}}});

/* ---------- events ---------- */
$('#qform').addEventListener('submit',e=>{e.preventDefault();S.f.ar={...(S.f.ar||{}),q:$('#q').value};location.hash='archivo';render();});
$('#edsel').addEventListener('change',e=>{S.edition=e.target.value;if(!isGen(route()))location.hash='general';else render();});
$('#refresh').addEventListener('click',async()=>{
 if(!S.db){await loadSnapshot(S.mode);toast('Edición empaquetada recargada');return;}
 try{const [n,r]=await Promise.all([S.db.collection('news').get(),S.db.collection('runs').get()]);S.d.news=n.docs.map(d=>({...d.data(),id:d.data().id||d.id}));S.d.runs=r.docs.map(d=>d.data());if(S.d.news.length)S.mode='db';render();toast(`Actualizado: ${S.d.news.length} noticias`);}catch{toast('No se pudo actualizar; se mantienen los datos en vivo');}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.dataset.sf){S.f[t.dataset.k]={...(S.f[t.dataset.k]||{}),[t.dataset.sf]:t.value};render();}
 else if(t.dataset.af){S.f.al={...(S.f.al||{}),[t.dataset.af]:t.value};render();}
 else if(t.id==='ctipo'){S.f.comp={...(S.f.comp||{}),tipo:t.value};render();}
 else if(t.dataset.cmp){const f=S.f.comp||{};let c=arr(f.cmp);c=t.checked?[...c,t.dataset.cmp].slice(-3):c.filter(x=>x!==t.dataset.cmp);S.f.comp={...f,cmp:c};render();}
 else if(t.id==='evo'){S.f.evo=t.value;drawEvo();}
 else if(t.id==='ed-date'){const e2=byEd(D('editions')).find(x=>x.fecha<=t.value);if(e2){S.edition=e2.id;location.hash='general';}else toast('No hay ediciones en o antes de esa fecha');}
 else if(t.dataset.srcAct){const id=t.dataset.srcAct;await guard(w('sources/'+id,()=>S.db.doc('sources/'+id).update({activa:t.checked})),t.checked?'Fuente activada':'Fuente desactivada');}
 else if(t.id==='impfile'&&t.files[0]){t.files[0].text().then(x=>{$('#impjson').value=x;});}
 else if(t.dataset.w!==undefined){const s=$$('[data-w]').reduce((a,i)=>a+(+i.value||0),0);$('#wsum').textContent=`Suma de pesos: ${s}%${s!==100?' (se normaliza al calcular)':''}`;}
});
document.addEventListener('input',e=>{if(e.target.id==='cq'){S.f.comp={...(S.f.comp||{}),q:e.target.value};clearTimeout(rT);rT=setTimeout(()=>{const p=e.target.selectionStart;render();const i=$('#cq');if(i){i.focus();i.setSelectionRange(p,p);}},250);}});
document.addEventListener('submit',async e=>{const t=e.target;
 if(t.id==='arform'){e.preventDefault();const g=id=>$('#ar-'+id)?.value||'';S.f.ar={q:g('q'),desde:g('desde'),hasta:g('hasta'),cat:g('cat'),comp:g('comp'),lv:g('lv'),src:g('src'),ter:g('ter'),nat:g('nat'),read:g('read'),ed:g('ed'),fav:$('#ar-fav').checked};render();}
 else if(t.id==='noteform'){e.preventDefault();const txt=$('#notetxt').value.trim();if(!txt)return;const ok=await guard(S.db.collection('notes').add({newsId:t.dataset.id,texto:txt.slice(0,2000),autor:S.uid||'',at:nowIso()}),'Nota guardada');if(ok)$('#notetxt').value='';}
 else if(t.id==='askf'){e.preventDefault();const v=$('#askq').value;$('#askq').value='';ask(v);}
 else if(t.id==='srcform'){e.preventDefault();const n=$('#sf-n').value.trim(),u=url($('#sf-u').value.trim());if(!n||!u){toast('La URL debe empezar por https://');return;}const id='s-'+n.toLowerCase().normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
  await guard(S.db.doc('sources/'+id).set({id,nombre:n,url:u,tipo:$('#sf-t').value,territorio:$('#sf-r').value,activa:true,estado:'Sin consultar',creada:nowIso()}),'Fuente agregada');}
 else if(t.id==='regform'){e.preventDefault();const c=compById(t.dataset.id);const u=url($('#rgu').value);if(!c||!u){toast('Se requiere una URL https');return;}
  await guard(w('competitors/'+c.id,()=>S.db.doc('competitors/'+c.id).update({registros:[...arr(c.registros),{fecha:$('#rgf').value,texto:$('#rgt').value.trim(),url:u,at:nowIso()}]})),'Cambio registrado');}
 else if(t.id==='cform'){e.preventDefault();const old=compById(t.dataset.id)||{};const nombre=$('#cf-n').value.trim();if(!nombre)return;
  const id=old.id||('c-'+nombre.toLowerCase().normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').slice(0,60));
  const redes={};for(const l of $('#cf-s').value.split('\n')){const [k,...v]=l.split('=');const u=url(v.join('=').trim());if(k.trim()&&u)redes[k.trim()]=u;}
  const doc={...clean(old),id,nombre,tipo:$('#cf-t').value,naturaleza:$('#cf-k').value.trim(),web:url($('#cf-w').value.trim()),territorio:$('#cf-r').value.split(',').map(x=>x.trim()).filter(Boolean),redes,propuesta:$('#cf-p').value.trim(),diferenciacion:$('#cf-d').value.split('\n').map(x=>x.trim()).filter(Boolean),actualizado:nowIso()};
  if(await guard(w('competitors/'+id,()=>S.db.doc('competitors/'+id).set(doc)),'Competidor guardado'))location.hash='competidor-'+id;}
 else if(t.id==='cfgform'){e.preventDefault();const c=cfg();const lines=id=>$('#'+id).value.split('\n').map(x=>x.trim()).filter(Boolean);
  const weights={};$$('[data-w]').forEach(i=>weights[i.dataset.w]=Math.max(0,Math.min(100,+i.value||0)));
  const thresholds={};$$('[data-th]').forEach(i=>thresholds[i.dataset.th]=Math.max(0,Math.min(100,+i.value||0)));
  if(!(thresholds.critica>thresholds.alta&&thresholds.alta>thresholds.media&&thresholds.media>thresholds.baja)){toast('Los umbrales deben ser decrecientes: Crítica > Alta > Media > Baja');return;}
  const doc={...clean(c),weights,thresholds,programas:lines('c-prog'),personas:lines('c-pers'),objetivos:lines('c-obj'),territorios:lines('c-ter'),temas:lines('c-tem'),brand:{...c.brand,primario:$('#c-brand').value},
   alertas:{umbral:+$('#c-umb').value||75,naturalezas:$$('[data-an]').filter(i=>i.checked).map(i=>i.dataset.an),categorias:$$('[data-ac]').filter(i=>i.checked).map(i=>i.dataset.ac)},actualizado:nowIso()};
  await guard(w('config/main',()=>S.db.doc('config/main').set(doc)),'Configuración guardada');}
});
document.addEventListener('click',async e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.ra){if(!S.prefs.readAlerts.includes(d.ra)){S.prefs.readAlerts=[...S.prefs.readAlerts,d.ra];savePrefs();}}
 if(d.fav){const id=d.fav;S.prefs.fav=isFav({id})?S.prefs.fav.filter(x=>x!==id):[...S.prefs.fav,id];savePrefs();render();toast(isFav({id})?'Guardada en favoritos':'Quitada de favoritos');}
 else if(d.unread){S.prefs.read=S.prefs.read.filter(x=>x!==d.unread);savePrefs();toast('Marcada como no leída');location.hash='general';}
 else if(d.exportOne){exportData('full',[newsById(d.exportOne)].filter(Boolean));}
 else if(d.export){exportData(d.export,filtered(S.f.ar||{}));}
 else if(d.ast){const ok=await guard(w('alerts/'+d.ast,()=>S.db.doc('alerts/'+d.ast).set({estado:d.v,at:nowIso(),por:S.uid||''})),'Estado actualizado');if(ok&&!S.prefs.readAlerts.includes(d.ast)){S.prefs.readAlerts=[...S.prefs.readAlerts,d.ast];savePrefs();}}
 else if(t.id==='readall'){S.prefs.readAlerts=[...new Set([...S.prefs.readAlerts,...alerts().map(a=>a.id)])];savePrefs();render();}
 else if(d.openEd){S.edition=d.openEd;location.hash='general';}
 else if(d.goarch){try{S.f.ar=JSON.parse(d.goarch);}catch{S.f.ar={};}location.hash='archivo';render();}
 else if(t.id==='ar-clear'){S.f.ar={};render();}
 else if(t.id==='addcomp'){$('#compform').innerHTML=compForm();$('#cf-n').focus();}
 else if(d.editcomp){$('#compform').innerHTML=compForm(compById(d.editcomp));$('#cf-n').focus();}
 else if(t.id==='cf-x'){$('#compform').innerHTML='';}
 else if(d.srcDel){const s=D('sources').find(x=>x.id===d.srcDel);if(t.dataset.confirm!=='1'){t.dataset.confirm='1';t.textContent='Confirmar';return;}await guard(S.db.doc('sources/'+s.id).delete(),'Fuente eliminada');}
 else if(d.sug){ask(d.sug);}
 else if(t.id==='cpprompt'){try{await navigator.clipboard.writeText(promptText());toast('Prompt copiado');}catch{toast('Selecciona el texto y cópialo manualmente');}}
 else if(t.id==='impsnap'){try{const r=await fetch(SNAPSHOT);$('#impjson').value=await r.text();toast('Edición inicial cargada en el cuadro; revisa e importa');}catch{toast('No se pudo leer el archivo empaquetado');}}
 else if(t.id==='impgo'){let obj;try{obj=JSON.parse($('#impjson').value);}catch{$('#impst').textContent='JSON no válido.';return;}
  t.disabled=true;try{const r=await importData(obj);$('#impst').textContent=`Listo: ${r.nw} nuevas, ${r.dup} duplicadas omitidas, ${r.bad} rechazadas (sin id, titular o enlace https).`;}catch(err){$('#impst').textContent='La importación se detuvo: '+(err?.code==='invalid_argument'?'sin permiso de escritura.':(err?.message||'error'))+' Lo importado hasta ese punto quedó guardado.';}t.disabled=false;}
});

boot();
}
