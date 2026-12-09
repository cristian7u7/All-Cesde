/* Extracto de Periodico/app.js (Cesde Intelligence). Depende de utilidades definidas en el resto del archivo:
   $, esc, url, arr, D(), score(), level(), sorted(), filtered(), alerts(), render(), toast(). */

/* ===== Estado y fuente de datos: base compartida o edición empaquetada (líneas 32-39) ===== */
/* ---------- state ---------- */
const S={db:null,user:null,uid:null,canWrite:null,mode:'cargando',
 d:{news:[],competitors:[],sources:[],editions:[],runs:[],alerts:{},notes:[],cfg:null},got:{},
 snap:null,prefs:{read:[],fav:[],readAlerts:[]},edition:null,f:{},chat:[],busy:false};
const cfg=()=>{const c=S.d.cfg||S.snap?.config||{};return {...DEF_CFG,...c,weights:{...DEF_CFG.weights,...(c.weights||{})},thresholds:{...DEF_CFG.thresholds,...(c.thresholds||{})},alertas:{...DEF_CFG.alertas,...(c.alertas||{})},brand:{...DEF_CFG.brand,...(c.brand||{})}}};
const useDb=()=>S.mode==='db';
const D=k=>{ if(useDb()) return S.d[k]; const s=S.snap||{}; return k==='news'?arr(s.news):k==='competitors'?arr(s.competitors):k==='sources'?arr(s.sources):k==='editions'?arr(s.editions):k==='runs'?arr(s.runs):k==='alerts'?(S.d.alerts||{}):k==='notes'?S.d.notes:[]; };


/* ===== Conexión a la base, suscripciones, preferencias por persona (líneas 469-504) ===== */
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


/* ===== Escrituras, importación con deduplicación y exportación (líneas 505-532) ===== */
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
