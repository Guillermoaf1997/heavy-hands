/* ====== Heavy Hands: región, guardia zurda, material, niveles, gratis/Premium, arranque ====== */
var BETA=true;
var PRICE={month:'2,99 €',year:'19,99 €',yearMonth:'1,67 €',save:'44 %'};
function region(){return (S.state&&cfg().region)||'es';}
function zurdo(){return !!(S.state&&cfg().guard==='zurdo');}

/* Palabras de España → Latinoamérica, e izquierda ↔ derecha para la guardia zurda */
function caseVariants(map){var o={};Object.keys(map).forEach(function(k){var v=map[k];o[k]=v;o[k.charAt(0).toUpperCase()+k.slice(1)]=v.charAt(0).toUpperCase()+v.slice(1);o[k.toUpperCase()]=v.toUpperCase();});return o;}
var LATAM=caseVariants({asalto:'round',asaltos:'rounds',comba:'cuerda',combas:'cuerdas','móvil':'celular'});
var MIRROR=(function(){var m=caseVariants({izquierda:'derecha',derecha:'izquierda',izquierdo:'derecho',derecho:'izquierdo',izquierdas:'derechas',derechas:'izquierdas',zurda:'ortodoxa',ortodoxa:'zurda',zurdo:'ortodoxo',ortodoxo:'zurdo'});m.ED='EI';m.EI='ED';m.RD='RI';m.RI='RD';return m;})();
function rx(map){return new RegExp('(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])('+Object.keys(map).sort(function(a,b){return b.length-a.length;}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('|')+')(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])','g');}
var RX_LATAM=rx(LATAM),RX_MIRROR=rx(MIRROR);
function L10N(t,noMirror){if(!t||!S.state)return t;if(zurdo()&&!noMirror)t=t.replace(RX_MIRROR,function(_,a,w){return a+MIRROR[w];});if(region()==='latam')t=t.replace(RX_LATAM,function(_,a,w){return a+LATAM[w];});return t;}
var L10N_DONE=new WeakMap();
function l10nNode(n){if(n.nodeType===3){if(L10N_DONE.get(n)===n.nodeValue)return;var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;var nm=!!(p.closest&&p.closest('[data-nomirror]'));var out=L10N(n.nodeValue,nm);L10N_DONE.set(n,out);if(out!==n.nodeValue)n.nodeValue=out;return;}
  if(n.nodeType===1){var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null),x,list=[];while((x=w.nextNode()))list.push(x);list.forEach(l10nNode);}}
function l10nAll(){l10nNode(document.body);}
var L10N_OBS=new MutationObserver(function(ms){if(!S.state)return;ms.forEach(function(m){if(m.type==='characterData')l10nNode(m.target);else m.addedNodes.forEach(l10nNode);});});
L10N_OBS.observe(document.body,{childList:true,subtree:true,characterData:true});

/* Tema */
function applyTheme(){var t=(S.state&&cfg().theme)||'dark';if(t==='auto')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#F3EEE4':'#0D0D0D');nativeBars(t);}
try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){if(S.state&&cfg().theme==='auto')applyTheme();});}catch(e){}

/* Material: la sesión se adapta a lo que tienes */
function hasMat(k){var m=(S.state&&cfg().mat)||{};return m[k]!==false;}
function adaptBlocks(blocks){return (blocks||[]).map(function(b){var x=b;
  if(b.k==='saco'&&!hasMat('saco')){x=Object.assign({},b,{k:'sombra',name:(b.name?b.name.replace(/^Saco/,'Sombra'):'Sombra')+' (sin saco)'});}
  else if(b.k==='pera'&&!hasMat('pera')){x=Object.assign({},b,{k:'sombra',rate:Math.max(b.rate||12,14),name:'Sombra rápida (sin pera)',note:'Golpes cortos y rápidos, moviendo la cabeza tras cada combo.'});}
  else if(b.k==='comba'&&!hasMat('comba')){x=Object.assign({},b,{name:(b.name||'Comba').replace(/[Cc]omba/,'Saltos sin cuerda'),note:'Sin comba: mismo ritmo saltando sobre las puntas.'});}
  if(x.M&&!hasMat('mancuernas')){x=Object.assign({},x,{M:false});if(x.k==='hombros')x.note='Sin mancuernas: mismo trabajo, con los brazos estirados y la guardia alta.';}
  return x;});}

/* Niveles del público: Inicio, Intermedio, Avanzado y Competición */
function tier(){return (S.state&&cfg().tier)||'intermedio';}
function tierName(t){var r=TIERS.filter(function(x){return x[0]===t;})[0];return r?r[1]:'Todos los niveles';}
var TIER_SET={inicio:{maxLen:3,def:'nunca',feet:'no',exits:'aveces',rate:-2,quick:8},intermedio:{maxLen:4,def:'aveces',feet:'vez',exits:'aveces',rate:-1,quick:10},avanzado:{maxLen:5,def:'aveces',feet:'vez',exits:'aveces',rate:0,quick:12},competicion:{maxLen:6,def:'siempre',feet:'si',exits:'siempre',rate:1,quick:13}};
function recommendedProg(){var t=tier(),g=cfg().goal,m=cfg().sessMin;
  if(t==='inicio')return 'p-fund';
  if(t==='competicion')return 'p-compite';
  if(g==='forma')return m<=20?'p-20':'p-quema';
  if(t==='avanzado')return g==='competir'?'p-compite':'p-contra';
  return hasMat('saco')?'p-saco':'p-defensa';}

/* Gratis y Premium */
function proInfo(){return S.state.pro||null;}
function isPro(){var p=proInfo();return !!(p&&(p.active||(p.trialEnd&&p.trialEnd>Date.now())));}
function trialDaysLeft(){var p=proInfo();return p&&p.trialEnd?Math.max(0,Math.ceil((p.trialEnd-Date.now())/864e5)):0;}
function weekKey(){var d=new Date(weekStart(0));return dayKey(d.getTime());}
function freeInicioLeft(){var f=S.state.freeUse||{};return f.wk===weekKey()&&f.n>=1?0:1;}
function useFreeInicio(){S.state.freeUse={wk:weekKey(),n:1};saveState();}
function lock(){return isPro()?'':' <span class="badge gold">Premium</span>';}
var PAY_PLAN='year';
function openPaywall(why){PAY_PLAN='year';
  sheet('<div class="row"><div class="grow"><div class="kick">Heavy Hands Premium</div><h2>'+esc(why||'El entrenador completo')+'</h2></div><button class="btn sm ghost" data-act="close" aria-label="Cerrar">✕</button></div>'+
   '<ul class="blocks"><li><b>Programas</b><span>Todos los programas por nivel y la preparación de combate</span></li><li><b>Voz</b><span>Modos mixto y tema, esquina en cada descanso y rival imaginario</span></li><li><b>EVO</b><span>Rutinas que suben o bajan solas según cómo vas</span></li><li><b>Carga</b><span>Registro del gimnasio, carga semanal, peso y estadísticas completas</span></li></ul>'+
   '<div class="plans" role="radiogroup" aria-label="Plan">'+
   '<button class="plan" role="radio" data-plan="year" aria-checked="true"><span class="badge">Ahorras un '+PRICE.save+'</span><b>Anual</b><span class="p">'+PRICE.year+' al año</span><span class="small muted">Sale a '+PRICE.yearMonth+' al mes</span></button>'+
   '<button class="plan" role="radio" data-plan="month" aria-checked="false"><b>Mensual</b><span class="p">'+PRICE.month+' al mes</span><span class="small muted">Cancela cuando quieras</span></button></div>'+
   (isPro()?'<p class="small">Ya tienes Premium'+(proInfo().trialEnd&&!proInfo().active?': te quedan '+trialDaysLeft()+' días de prueba.':'.')+'</p>':'<button class="btn primary big" data-act="trial-start">Probar 7 días gratis</button>')+
   '<p class="small muted">'+(BETA?'Versión de prueba: todavía no se cobra nada. La prueba se activa solo en este móvil. ':'Tras la prueba se cobra el plan elegido salvo que canceles antes. ')+'Gratis para siempre: cronómetro de asaltos, intervalos, cantador en dictado, retos de 21 días, rival del día y fichas de los seis golpes.</p>');}
function needPro(why){if(isPro())return false;openPaywall(why);return true;}

/* Rival del día: uno distinto cada día */
function rivalOfDay(){var d=Math.floor(new Date(todayKey()+'T12:00').getTime()/864e5);return RIVALES[d%RIVALES.length];}
function rivalSessionObj(v){return {src:{t:'rival',id:v.id},title:'Rival del día',name:'Contra un '+v.name.toLowerCase(),sub:'',blocks:v.blocks};}

/* Sesión rápida: el cantador de combos ajustado a tu tiempo, nivel y material. Gratis, en dictado. */
function quickSession(){var m=+cfg().sessMin||30,T0=TIER_SET[tier()]||TIER_SET.intermedio,r=T0.quick,ml=T0.maxLen,b;
  var sh=function(n,w,rr){return blk('sombra',n,w,rr,{rate:r,maxLen:ml});},sb=function(n,w,rr){return blk('saco',n,w,rr,{rate:r+1,maxLen:ml,exit:.3});};
  if(m<=20)b=[C(3,{name:'Calentamiento: comba'}),sh(1,120,30),sb(3,tier()==='inicio'?120:180,45)];
  else if(m<=30)b=[C(5,{name:'Calentamiento: comba'}),sh(2,tier()==='inicio'?120:180,45),sb(4,tier()==='inicio'?120:180,60)];
  else if(m<=45)b=[C(7,{name:'Calentamiento: comba'}),sh(3,180,60),sb(6,180,60),T('Plancha 40"',3)];
  else b=[C(10,{name:'Calentamiento: comba'}),sh(3,180,60),sb(8,180,60),FIN];
  return {src:{t:'rapida'},title:'Sesión rápida',name:'Combos a tu nivel',sub:'Unos '+m+' minutos · '+tierName(tier()),blocks:b};}
function firstRound(){var T0=TIER_SET[tier()]||TIER_SET.intermedio;return {src:{t:'rapida'},title:'Tu primer asalto',name:'Sombra con la voz',sub:'',blocks:[blk('sombra',1,120,0,{rate:Math.max(6,T0.quick-2),maxLen:Math.min(3,T0.maxLen),theme:'Guardia arriba y golpes rectos',vm:'dictado',cmb:['1','1-1','1-2','1-1-2','1-2-3']})]};}

/* Fichas de técnica */
function tecById(id){return TEC.filter(function(x){return x.id===id;})[0];}
function tecFree(f){return !!f.free;}
function tecBody(){var h='<p class="small muted">Tres claves y dos errores típicos de cada golpe y defensa. Toca «Escuchar» y la voz te las lee.</p><div class="list">';
  TEC.forEach(function(f){h+='<button class="item" data-act="tec-open" data-id="'+f.id+'"><div class="grow"><div class="t">'+esc(f.n)+'</div><div class="d">'+esc(f.k[0])+'</div></div>'+(tecFree(f)?'':lock())+'</button>';});
  return h+'</div>';}
function openTec(id){var f=tecById(id);if(!f)return;if(!tecFree(f)&&needPro('Fichas de defensa y movimiento'))return;
  sheet('<div class="row"><div class="grow"><div class="kick">Técnica</div><h2>'+esc(f.n)+'</h2></div><button class="btn sm ghost" data-act="close" aria-label="Cerrar">✕</button></div>'+
   '<section class="card"><h3>Claves</h3><ul class="blocks">'+f.k.map(function(x,i){return '<li><b>'+(i+1)+'</b><span>'+esc(x)+'</span></li>';}).join('')+'</ul></section>'+
   '<section class="card accent"><h3>Errores típicos</h3><ul class="blocks">'+f.e.map(function(x){return '<li><b>✕</b><span>'+esc(x)+'</span></li>';}).join('')+'</ul></section>'+
   '<button class="btn" data-act="tec-say" data-id="'+f.id+'">Escuchar</button>');}

/* Arranque: 8 preguntas con botones */
var OB=null;
var OB_Q=[
 {k:'region',q:'¿Dónde entrenas?',why:'Para hablarte como en tu gimnasio.',o:[['es','España'],['latam','Latinoamérica']]},
 {k:'exp',q:'¿Has boxeado antes?',o:[['nunca','Nunca'],['poco','Un poco'],['anos','Años'],['compito','Compito']]},
 {k:'goal',q:'¿Para qué entrenas?',o:[['forma','Ponerme en forma'],['aprender','Aprender'],['mejorar','Mejorar'],['competir','Competir']]},
 {k:'mat',q:'¿Qué material tienes?',why:'Marca todo lo que tengas. Sin nada también se entrena.',multi:true,o:[['saco','Saco'],['comba','Comba'],['pera','Pera'],['mancuernas','Mancuernas']]},
 {k:'guard',q:'¿Con qué guardia boxeas?',why:'Si eres zurdo, la app invierte todo: golpes, defensas y la regla de la esquina.',o:[['orto','Ortodoxa (diestro)'],['zurdo','Zurda']]},
 {k:'days',q:'¿Cuántos días a la semana?',o:[['2','2'],['3','3'],['4','4'],['5','5 o más']]},
 {k:'sessMin',q:'¿Cuánto tiempo por sesión?',o:[['20','20 min'],['30','30 min'],['45','45 min'],['60','60 min o más']]},
 {k:'gym',q:'¿Entrenas también en un gimnasio?',o:[['si','Sí'],['no','No']]},
 {k:'voice',q:'¿Cómo quieres que te hable la voz?',o:[['dictado','Dictado'],['mixto','Mixto'],['tema','Tema']],why:'Dictado: te canta combos todo el asalto. Mixto: 20 s dictados y 20 s tuyos. Tema: te da el objetivo y te deja boxear.'}];
function obStart(){OB={i:0,a:{mat:{saco:false,comba:false,pera:false,mancuernas:false}}};renderOb();}
function renderOb(){document.querySelector('.tabbar').hidden=true;var h='';
  if(OB.i===-1){/* bienvenida */}
  if(OB.i<OB_Q.length){var Q=OB_Q[OB.i],cur=OB.a[Q.k];
    h+='<header class="top" data-nomirror><p class="sub">Pregunta '+(OB.i+1)+' de '+OB_Q.length+'</p><div class="bar"><i style="width:'+Math.round(OB.i/OB_Q.length*100)+'%"></i></div><h1 style="margin-top:12px">'+esc(Q.q)+'</h1>'+(Q.why?'<p class="sub">'+esc(Q.why)+'</p>':'')+'</header>';
    h+='<div class="stack" data-nomirror>'+Q.o.map(function(o){var on=Q.multi?!!(cur&&cur[o[0]]):cur===o[0];return '<button class="btn big ob-opt" data-ob="'+o[0]+'" aria-pressed="'+on+'">'+esc(o[1])+'</button>';}).join('')+'</div>';
    h+='<div class="row">'+(OB.i>0?'<button class="btn grow" data-ob-nav="back">Atrás</button>':'')+(Q.multi?'<button class="btn primary grow" data-ob-nav="next">'+(Object.keys(cur).some(function(k){return cur[k];})?'Seguir':'No tengo nada')+'</button>':'')+'</div>';}
  else{var t=obTier(),pr=progById(obRecommend());
    h+='<header class="top"><div class="kick">Tu plan</div><h1>'+(t==='inicio'?'Empezamos desde la guardia':'Listo para entrenar')+'</h1><p class="sub">Nivel '+esc(tierName(t))+' · '+esc(OB.a.days)+' días a la semana · unos '+esc(OB.a.sessMin)+' minutos</p></header>';
    h+='<section class="card hero"><div class="kick">Programa recomendado</div><h2>'+esc(pr.name)+'</h2><p class="small">'+esc(pr.desc)+'</p></section>';
    h+='<section class="card"><h3>Antes de empezar</h3><p class="small">Heavy Hands es una ayuda para entrenar: no sustituye a un entrenador ni a un médico. Si tienes alguna lesión o problema de salud, consulta antes. Calienta siempre y para si notas dolor.</p><label class="row small"><input type="checkbox" id="ob-ok"> Lo he leído</label><p class="small" id="ob-msg" role="alert"></p></section>';
    h+='<button class="btn primary big" data-ob-nav="first">Mi primer asalto · 2 minutos</button><button class="btn" data-ob-nav="done">Ir a la app</button><button class="btn ghost" data-ob-nav="back">Atrás</button>';}
  $('main').innerHTML=h;$('main').scrollTop=0;}
function obTier(){var e=OB.a.exp,g=OB.a.goal;if(e==='nunca')return 'inicio';if(e==='poco')return 'intermedio';if(e==='compito'||(e==='anos'&&g==='competir'))return 'competicion';return 'avanzado';}
function obRecommend(){var keep=S.state.cfg;S.state.cfg=Object.assign({},keep,obCfg());var r=recommendedProg();S.state.cfg=keep;return r;}
function obCfg(){var a=OB.a,t=obTier(),T0=TIER_SET[t];
  return {region:a.region||'es',goal:a.goal||'mejorar',mat:a.mat,guard:a.guard||'orto',weekGoal:+a.days||3,sessMin:+a.sessMin||30,gymToo:a.gym==='si',voiceMode:a.voice||'dictado',tier:t,maxLen:T0.maxLen,def:T0.def,feet:T0.feet,exits:T0.exits};}
function obAnswer(v){var Q=OB_Q[OB.i];if(Q.multi){OB.a[Q.k][v]=!OB.a[Q.k][v];renderOb();return;}
  OB.a[Q.k]=v;if(Q.k==='region'){cfg().region=v;}if(Q.k==='guard'){cfg().guard=v;}OB.i++;renderOb();}
function obFinish(first){var ok=$('ob-ok');if(!ok||!ok.checked){var m=$('ob-msg');m.style.color='var(--danger)';m.textContent='Marca la casilla para seguir.';return;}
  var c=obCfg();Object.assign(cfg(),c);S.state.adj.rate=TIER_SET[c.tier].rate;cfg().onboarded=true;cfg().healthOk=Date.now();
  S.state.plan={id:recommendedProg(),done:0,startedAt:Date.now()};
  saveState();OB=null;S.ui.tab='hoy';route();
  if(first)startSession(firstRound());else if(!isPro())openPaywall('Prueba el entrenador completo');}

/* ====== App de Android (Capacitor): voz nativa, pantalla encendida, barras del sistema y botón atrás ====== */
var NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()&&window.Capacitor.registerPlugin);
var NP={};
function nplug(n){if(!NATIVE)return null;try{return NP[n]||(NP[n]=window.Capacitor.registerPlugin(n));}catch(e){return null;}}
function nsafe(p){try{if(p&&p.catch)p.catch(function(){});}catch(e){}}
function nativeSay(text,urgent){var t=nplug('TextToSpeech');if(!t)return false;
  nsafe(t.speak({text:text,lang:region()==='latam'?'es-US':'es-ES',rate:cfg().vrate||1.05,pitch:1,volume:1,queueStrategy:urgent?0:1}));return true;}
function nativeStopVoice(){var t=nplug('TextToSpeech');if(t)nsafe(t.stop());}
function nativeAwake(on){var k=nplug('KeepAwake');if(!k)return false;nsafe(on?k.keepAwake():k.allowSleep());return true;}
function nativeBars(theme){var b=window.capacitorExports&&window.capacitorExports.SystemBars;if(NATIVE&&b)nsafe(b.setStyle({style:theme==='light'?'LIGHT':'DARK'}));}
if(NATIVE){var APP=nplug('App');if(APP)nsafe(APP.addListener('backButton',function(){
  if(P){if(!P.paused)playerAction('pause');return;}
  if($('modal').innerHTML){if(OB)return;closeSheet();return;}
  if(OB){if(OB.i>0){OB.i--;renderOb();}return;}
  if(S.ui.tab!=='hoy'){S.ui.tab='hoy';route();return;}
  nsafe(APP.exitApp());}));}
