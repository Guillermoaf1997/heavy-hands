/* ====== Corner Pro · contenido ======
   Bloques: k = comba | sombra | saco | pera | hombros | tarea | test
   n asaltos, w segundos de trabajo, r segundos de descanso.
   mode: combos (por defecto), libre, defensa, pies, contra, lista
   rate = combinaciones por minuto, cmb = combinaciones preferidas,
   def/feet/body = probabilidad de defensa, pies o golpe al cuerpo,
   bursts = [cada s, dura s, palabra, desfase s], sw = cambio de guardia cada s,
   tempo = cambios de ritmo dictados, power = combos de potencia, M = con mancuernas. */
function blk(k,n,w,r,o){var b={k:k,n:n,w:w,r:r};if(o)for(var x in o)b[x]=o[x];return b;}
function C(min,o){return blk('comba',1,min*60,0,Object.assign({mode:'libre'},o||{}));}
function CR(n,w,r,o){return blk('comba',n,w,r,Object.assign({mode:'libre'},o||{}));}
function SH(n,o){return blk('sombra',n,180,60,o);}
function MS(n,o){return blk('sombra',n,180,60,Object.assign({M:true,rate:10},o||{}));}
function SB(n,o){return blk('saco',n,180,60,o);}
function PR(n,o){return blk('pera',n,180,60,o);}
function T(text,n,o){return blk('tarea',n||1,0,30,Object.assign({text:text},o||{}));}
var WARM=C(10,{name:'Calentamiento: comba freestyle',warm:true});
var FIN=blk('hombros',4,45,15,{mode:'lista',M:true,name:'Resistencia de hombros',items:['Golpes rectos con mancuernas','Elevaciones frontales','Guardia alta inmóvil','Ganchos cortos con mancuernas']});
var SUAVE=SH(3,{mode:'libre',name:'Sombra suave y movilidad',easy:true});

/* Tu sesión tipo, ~65 min: técnica fresca, potencia, ráfagas y un último asalto con las piernas cansadas */
var MI_SESION={id:'mi-sesion',name:'Mi sesión',desc:'Comba, sombra con mancuernas, 9 asaltos de saco por fases, pera y hombros.',blocks:[
  WARM,
  MS(2,{name:'Sombra con mancuernas',theme:'Manos rápidas, guardia arriba'}),
  SB(9,{rate:12,name:'Saco: técnica, potencia y fondo',rounds:[
    {theme:'Jab: dobla, entra y sal',cmb:['1','1-1','1-2','1-1-2','1-Sa'],rate:11},
    {theme:'Cabeza y cuerpo',body:.45,cmb:['1-2-3b','1-2-3b-3','1b-2-3','3b-3-2']},
    {theme:'Contraataque: defiende y responde',mode:'contra',every:6},
    {theme:'Potencia: pocos golpes, todos fuertes, y fuera',power:true,rate:7,exit:.8,cmb:['1-2','2-3','3-2','1-2-3']},
    {theme:'Potencia al cuerpo y arriba',power:true,rate:7,exit:.7,body:.4,cmb:['2b-3','3b-3','1-2-3b-3']},
    {theme:'Combos largos con salida',rate:12,exit:.8,cmb:['1-2-3-2','1-6-3-2','1-2-Rd-2']},
    {theme:'Volumen sin parar',rate:16,bursts:[45,15,'¡Ráfaga!',25]},
    {theme:'Ráfagas: tres de diez segundos',rate:12,bursts:[50,10,'¡Ráfaga!',30]},
    {theme:'Tercer asalto de la velada: técnica limpia con las piernas cansadas',rate:14,tempo:true,exit:.6}]}),
  PR(2,{rate:10,def:.25,theme:'Precisión y esquiva al rebote'}),
  FIN]};
/* Sesión suave para después de un día duro en el gimnasio */
var RECUP={id:'recup',name:'Sesión de recuperación',desc:'Técnica suelta para recuperar sin parar.',blocks:[
  C(8,{name:'Comba suave'}),
  SH(3,{mode:'libre',easy:true,name:'Sombra suelta',theme:'Técnica suelta, sin apretar'}),
  SB(4,{rate:8,easy:true,name:'Saco técnico',vm:'tema',theme:'Golpes limpios al 60 %'}),
  PR(2,{rate:8,easy:true})]};
/* Sprints de golpes: 3" a tope y 10" de descanso, 14 repeticiones por bloque */
function SPR(n){return blk('sprint',n,3,10,{name:'Sprints de golpes 3"/10"',gap:60,note:'Rectos a máxima velocidad durante 3 segundos.'});}
var SPRINTS={id:'sprints',name:'Sprints de golpes',desc:'3 bloques de 14 sprints de 3" con 10" de descanso.',blocks:[C(8,{name:'Calentamiento: comba'}),SH(2,{rate:10,name:'Sombra para entrar en calor'}),SPR(14),SPR(14),SPR(14),PR(2,{rate:10})]};

/* ====== Programas (adaptados: nivel avanzado, 3'/1', sin carrera, sin core ni fuerza) ====== */
var PROGRAMS=[
{id:'p-compite',name:'Preparación para competir',lvl:'Nivel 8–10',weeks:12,days:5,star:true,desc:'Tu programa principal para las veladas interclub. Cuatro fases hasta la puesta a punto y se encadena con la semana de combate. Los simulacros van a 3×3\'/1\'; confirma el formato con tu federación.',next:'p-semana',phases:[
 {name:'Base',weeks:4,sessions:[
  {name:'Técnica y saco',blocks:[WARM,SH(4,{rate:12}),SB(6,{rate:14}),FIN]},
  {name:'Comba y pera',blocks:[CR(5,180,60,{bursts:[60,30,'¡Rápido!',20],name:'Comba en intervalos'}),PR(4,{rate:10})]},
  {name:'Pera y defensa',blocks:[WARM,PR(5,{rate:10}),SH(4,{mode:'defensa',every:5,name:'Sombra: defensa'})]},
  {name:'Saco a ritmo constante',blocks:[WARM,SB(9,{rate:12}),FIN]},
  {name:'Fondo con comba',blocks:[C(20,{name:'Comba continua 20\'',note:'Opcional: cambia la comba por cuestas, 8 subidas de 30" a tope bajando andando.'})]}]},
 {name:'Desarrollo',weeks:4,sessions:[
  {name:'Potencia con ráfagas',blocks:[WARM,SB(6,{power:true,rate:8,cmb:['1-2','3-2','2-3-2','2','3'],bursts:[30,10,'¡A tope!',20],name:'Saco de potencia'}),PR(2,{rate:12}),FIN]},
  {name:'Comba explosiva y saco',blocks:[CR(5,180,60,{bursts:[60,30,'¡Rápido!',20],name:'Comba en intervalos'}),SB(4,{rate:12,bursts:[30,10,'¡Ráfaga!',20]})]},
  {name:'Pera y contraataque',blocks:[WARM,PR(6,{rate:12,def:.3}),SH(4,{mode:'contra',every:5,name:'Sombra: contraataque'})]},
  {name:'Saco a ritmo alto',blocks:[WARM,SB(9,{rate:16}),FIN]},
  {name:'Fondo con comba',blocks:[C(20,{name:'Comba continua 20\'',note:'Opcional: 10 cuestas de 30" a tope.'})]}]},
 {name:'Específico',weeks:3,sessions:[
  {name:'Simulacro de combate',blocks:[WARM,SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Simulacro 3×3\' a ritmo de combate'}),SB(6,{rate:12,name:'Saco técnico'}),FIN]},
  {name:'Técnica y pera',blocks:[WARM,PR(6,{rate:12,def:.3}),SH(4,{mode:'rival',every:6,name:'Sombra: rival imaginario'})]},
  {name:'Simulacro de combate',blocks:[WARM,SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Simulacro 3×3\' a ritmo de combate'}),SH(4,{mode:'contra',every:4,name:'Sombra: contraataque'}),FIN]},
  {name:'Técnica al cuerpo',blocks:[WARM,SB(6,{rate:12,body:.4}),PR(4,{rate:12})]},
  {name:'Fondo con comba',blocks:[C(20,{name:'Comba continua 20\''})]}]},
 {name:'Puesta a punto',weeks:1,sessions:[
  {name:'Simulacro corto',blocks:[C(6,{name:'Calentamiento: comba'}),SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Simulacro 3×3\''})]},
  {name:'Pera y sombra',blocks:[C(6,{name:'Calentamiento: comba'}),PR(4,{rate:12}),SH(3,{rate:12})]},
  {name:'Simulacro corto',blocks:[C(6,{name:'Calentamiento: comba'}),SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Simulacro 3×3\''})]},
  {name:'Sombra fluida',blocks:[SH(3,{rate:10,easy:true,name:'Sombra fluida'})]},
  {name:'Comba suave',blocks:[C(10,{name:'Comba suave'})]}]}]},
{id:'p-semana',name:'Semana de combate',lvl:'Nivel 9–10',weeks:1,days:5,desc:'La última semana antes de la velada. Nada de bajadas bruscas de peso: planifícalo con tu entrenador o el médico de la federación.',phases:[
 {name:'Semana de combate',weeks:1,sessions:[
  {name:'D−6 · Simulacro',blocks:[WARM,SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Simulacro 3×3\' a ritmo de combate'})]},
  {name:'D−5 · Sombra y pera',blocks:[SH(4,{rate:10,easy:true,name:'Sombra suave'}),PR(4,{rate:10})]},
  {name:'D−4 · Ritmo vivo',blocks:[SB(4,{rate:14}),C(10,{name:'Comba 10\''})]},
  {name:'D−3 · Descanso activo',blocks:[SUAVE]},
  {name:'D−2 · Sombra fluida',blocks:[SH(3,{rate:10,easy:true,name:'Sombra fluida'})]}]}]},
{id:'p-sprints',name:'Sprints de golpes',lvl:'Nivel 5–10',weeks:4,days:3,desc:'Método probado en boxeadores amateur: series de 3" golpeando a tope con 10" de descanso, 3 bloques de 14. Unos 2 minutos de golpeo a tope por sesión, 3 días por semana durante 4 semanas, mejoró el golpeo y la potencia aeróbica de brazos.',phases:[
 {name:'Adaptación',weeks:1,sessions:[{blocks:[C(8,{name:'Calentamiento: comba'}),SH(2,{rate:10}),SPR(10),SPR(10),SPR(10),PR(2,{rate:10})]}]},
 {name:'Protocolo completo',weeks:3,sessions:[{blocks:SPRINTS.blocks}]}]},
{id:'p-saco',name:'Saco: técnica y volumen',lvl:'Nivel 4–6',weeks:6,days:3,desc:'Combinaciones de 3, 4 y 5 golpes cada vez más rápidas, con defensas a partir de la segunda fase.',phases:[
 {name:'Tres golpes',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(9,{rate:12,cmb:['1-2-3','1-2-5','2-3-2','1-1-2']}),PR(2),FIN]}]},
 {name:'Cuatro golpes con defensa',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(9,{rate:14,def:.25,cmb:['1-2-3-2','1-2-Ed-2-3','1-6-3-2','1-2-5-2']}),PR(2),FIN]}]},
 {name:'Cinco golpes',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(10,{rate:15,cmb:['1-2-3-2-3b','1-2-5-2-3','1-1-2-3-2','1-6-3-2-3']}),PR(2),FIN]}]}]},
{id:'p-potencia',name:'Potencia en el saco',lvl:'Nivel 5–7',weeks:6,days:3,desc:'Para tu estilo de pegador: mecánica de cadera, combinaciones cortas a tope y potencia que aguanta los tres asaltos.',phases:[
 {name:'Mecánica',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(6,{power:true,rate:6,cmb:['2','3','2','3','2-3'],note:'Cada golpe al 100 %: gira cadera y pie.'}),PR(2),FIN]}]},
 {name:'Combinaciones cortas',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(8,{power:true,rate:8,cmb:['1-2','3-2','2-3-2','1-2-3'],bursts:[30,10,'¡A tope!',20]}),PR(2),FIN]}]},
 {name:'Potencia-resistencia',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(9,{power:true,rate:10,bursts:[60,20,'¡Potencia!',30]}),PR(2),FIN]}]}]},
{id:'p-cardio',name:'Cardio de boxeador',lvl:'Nivel 3–5',weeks:6,days:4,desc:'Para llegar entero al tercer asalto: base, intervalos y densidad, sin correr.',phases:[
 {name:'Base',weeks:2,sessions:[{blocks:[WARM,SB(9,{rate:12}),PR(2),FIN]}]},
 {name:'Intervalos',weeks:2,sessions:[{blocks:[WARM,SB(9,{rate:12,bursts:[60,20,'¡Ráfaga!',30]}),CR(3,180,60,{bursts:[60,30,'¡Rápido!',15],name:'Comba en intervalos'})]}]},
 {name:'Densidad',weeks:2,sessions:[{blocks:[WARM,blk('saco',10,180,45,{rate:14,bursts:[45,15,'¡Ráfaga!',20]}),T('10 burpees',3)]}]}]},
{id:'p-velocidad',name:'Velocidad de manos',lvl:'Nivel 5–7',weeks:6,days:3,desc:'Pera, sombra con mancuernas y ráfagas en el saco.',phases:[
 {name:'Ritmo',weeks:2,sessions:[{blocks:[WARM,PR(4,{rate:10,cmb:['1','1-1','1-2']}),MS(3,{rate:14,cmb:['1-2','1-1-2']}),SB(4,{rate:12,bursts:[40,10,'¡Rápido!',20]}),FIN]}]},
 {name:'Combinaciones rápidas',weeks:2,sessions:[{blocks:[WARM,PR(4,{rate:12,cmb:['1-1-2','1-2-1','1-2']}),SH(4,{rate:18}),SB(4,{rate:14}),FIN]}]},
 {name:'Máxima velocidad',weeks:2,sessions:[{blocks:[WARM,PR(4,{rate:12}),SB(8,{rate:12,bursts:[45,15,'¡A tope!',20]}),FIN]}]}]},
{id:'p-pera',name:'Pera de suelo a techo',lvl:'Nivel 2–8',weeks:6,days:3,desc:'Precisión y esquivar el rebote, lo que más usas de la pera.',phases:[
 {name:'Vista y ritmo',weeks:2,sessions:[{blocks:[WARM,PR(6,{rate:10,cmb:['1','1-1','1-2']}),SB(4,{rate:12}),FIN]}]},
 {name:'Combinaciones',weeks:2,sessions:[{blocks:[WARM,PR(6,{rate:12,cmb:['1-2','1-1-2','1-2-1']}),SB(4,{rate:12}),FIN]}]},
 {name:'Defensa con el rebote',weeks:2,sessions:[{blocks:[WARM,PR(6,{rate:12,def:.4,cmb:['1-Ed','1-2-Rd','1-1-Ed-2']}),SB(4,{rate:12}),FIN]}]}]},
{id:'p-defensa',name:'Defensa y esquivas',lvl:'Nivel 4–6',weeks:6,days:3,desc:'La voz te pide esquivas, rodadas, bloqueos y pasos atrás.',phases:[
 {name:'Bloqueos y esquivas',weeks:2,sessions:[{blocks:[WARM,SH(4,{mode:'defensa',every:5,name:'Sombra: defensa'}),SB(6,{rate:10,def:.2}),PR(2),FIN]}]},
 {name:'Rodar y pasos',weeks:2,sessions:[{blocks:[WARM,SH(4,{rate:10,def:.3,cmb:['1-2-Rd-2-3','Ri-3-2','Ed-2-3']}),PR(4,{def:.35}),SB(4,{rate:12}),FIN]}]},
 {name:'Defensa en combinación',weeks:2,sessions:[{blocks:[WARM,SH(3,{mode:'rival',every:6,name:'Sombra: rival imaginario'}),SB(9,{rate:12,def:.35,cmb:['1-2-Rd-2-3','Ri-3-2','Bl-2-3']}),PR(2),FIN]}]}]},
{id:'p-contra',name:'Contraataque',lvl:'Nivel 6–8',weeks:6,days:3,desc:'Esquiva y responde: la voz te marca la defensa y la respuesta.',phases:[
 {name:'Esquiva y responde',weeks:2,sessions:[{blocks:[WARM,SH(4,{mode:'contra',every:5,name:'Sombra: contraataque'}),SB(6,{rate:12}),FIN]}]},
 {name:'Timing con la pera',weeks:2,sessions:[{blocks:[WARM,PR(6,{mode:'contra',every:4}),SB(4,{rate:12}),FIN]}]},
 {name:'Intercambios',weeks:2,sessions:[{blocks:[WARM,SH(3,{mode:'rival',every:6,name:'Sombra: rival imaginario'}),SB(9,{mode:'contra',every:4,rate:12,name:'Saco: ataca y responde'}),PR(2),FIN]}]}]},
{id:'p-cuerpo',name:'Trabajo al cuerpo',lvl:'Nivel 4–7',weeks:4,days:3,desc:'Cambios de nivel con las piernas, no con la espalda.',phases:[
 {name:'Cambios de nivel',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(9,{rate:12,body:.35,cmb:['1-2b','3b-3','2b-3']}),PR(2),FIN]}]},
 {name:'Cabeza y cuerpo',weeks:2,sessions:[{blocks:[WARM,MS(2),SB(9,{rate:13,body:.45,cmb:['1-2-3b-3','5b-2-3','1-2-3b-2']}),PR(2),FIN]}]}]},
{id:'p-pies',name:'Juego de pies',lvl:'Nivel 2–4',weeks:4,days:3,desc:'Entrar, salir, pivotar y cambiar de ángulo.',phases:[
 {name:'Desplazamientos',weeks:2,sessions:[{blocks:[WARM,SH(4,{mode:'pies',every:6,name:'Sombra: desplazamientos'}),SB(6,{rate:10,feet:.3,cmb:['1-2-Pa','1-Pv','1-2-3-Pv']}),PR(2),FIN]}]},
 {name:'Entrar y salir',weeks:2,sessions:[{blocks:[WARM,SH(4,{rate:12,feet:.35,cmb:['1-2-Pa','1-2-Pv','1-1-2-Pa']}),SB(8,{rate:12,feet:.3,cmb:['1-2-3-Pv','1-2-Pa','2-3-2-Pv']}),PR(2),FIN]}]}]},
{id:'p-guardia',name:'Zurdo y cambio de guardia',lvl:'Nivel 6–8',weeks:4,days:3,desc:'Boxear en guardia contraria y cambiar a la voz.',phases:[
 {name:'Guardia contraria',weeks:2,sessions:[{blocks:[WARM,SH(4,{rate:10,cmb:['1','1-2','1-1-2'],note:'Todo en guardia zurda.'}),SB(6,{rate:10,note:'Todo en guardia zurda.'}),FIN]}]},
 {name:'Cambios de guardia',weeks:2,sessions:[{blocks:[WARM,SH(4,{rate:10,sw:30}),SB(8,{rate:12,sw:45}),FIN]}]}]},
{id:'p-hombros',name:'Resistencia de hombros',lvl:'Todos los niveles',weeks:4,days:3,desc:'Para no bajar la guardia en el tercer asalto.',phases:[
 {name:'Guardia alta',weeks:2,sessions:[{blocks:[WARM,MS(3,{rate:12,note:'Guardia alta todo el asalto.'}),SB(6,{rate:12}),FIN]}]},
 {name:'Contraste',weeks:2,sessions:[{blocks:[WARM,MS(4,{rate:12,bursts:[180,60,'¡Suelta las mancuernas! Máxima velocidad',120],note:'Los últimos 60 s suelta las mancuernas y a máxima velocidad.'}),SB(6,{rate:12}),FIN]}]}]},
{id:'p-comba',name:'Comba freestyle',lvl:'Todos los niveles',weeks:6,days:4,desc:'Ritmo, intervalos, dobles y cruces, con saco después.',phases:[
 {name:'Ritmo',weeks:2,sessions:[{blocks:[CR(5,180,60,{name:'Comba: boxer step y cruces'}),SB(4,{rate:12}),FIN]}]},
 {name:'Intervalos',weeks:2,sessions:[{blocks:[CR(5,180,60,{bursts:[60,30,'¡Rápido!',20],name:'Comba en intervalos'}),SB(4,{rate:12}),FIN]}]},
 {name:'Dobles y trucos',weeks:2,sessions:[{blocks:[CR(6,180,60,{bursts:[45,15,'¡Dobles!',20],name:'Comba: dobles y cruces'}),C(10,{name:'Prueba: 10\' seguidos'})]}]}]},
{id:'p-quema',name:'Quema grasa boxeando',lvl:'Todos los niveles',weeks:6,days:4,desc:'Circuitos de comba, saco y peso corporal para ir dando el peso.',phases:[
 {name:'Arranque',weeks:2,sessions:[{blocks:circuito(3)}]},
 {name:'Constancia',weeks:2,sessions:[{blocks:circuito(4)}]},
 {name:'Más exigencia',weeks:2,sessions:[{blocks:circuito(5)}]}]},
{id:'p-20',name:'Boxeo en 20 minutos',lvl:'Todos los niveles',weeks:4,days:5,desc:'Para los días con poco tiempo.',phases:[
 {name:'Esencial',weeks:2,sessions:[{blocks:[C(3,{name:'Comba 3\''}),SH(1,{rate:12}),blk('saco',3,180,30,{rate:12})]}]},
 {name:'Intenso',weeks:2,sessions:[{blocks:[C(3,{name:'Comba 3\''}),blk('saco',4,180,30,{rate:14,bursts:[40,10,'¡Ráfaga!',20]})]}]}]}
];
function circuito(n){var b=[C(5,{name:'Calentamiento: comba'})];for(var i=1;i<=n;i++){b.push(CR(1,180,0,{name:'Ronda '+i+' · Comba',chain:true}),blk('saco',1,180,0,{rate:12,name:'Ronda '+i+' · Saco',chain:true}),T('10 burpees',1,{chain:true}),T('20 sentadillas',1,{r:60}));}return b;}

/* ====== Rutinas EVO: escalera de 8 peldaños (0 = fácil, 7 = difícil) ====== */
function L(a,b,t){return Math.round(a+(b-a)*t);}
var EVO=[
 {id:'e-sombra',name:'Sombra guiada',mat:'Sombra',adj:'Rondas, longitud de combos y ritmo',f:function(t){return [SH(L(3,6,t),{rate:L(8,18,t),maxLen:L(2,5,t)})];}},
 {id:'e-volumen',name:'Saco volumen',mat:'Saco',adj:'Asaltos y combinaciones por minuto',f:function(t){return [WARM,SB(L(5,10,t),{rate:L(10,18,t)}),FIN];}},
 {id:'e-potencia',name:'Saco potencia',mat:'Saco',adj:'Golpes de potencia y ráfagas',f:function(t){return [WARM,SB(L(4,8,t),{power:true,rate:L(4,10,t),bursts:t>.3?[L(60,30,t),L(10,20,t),'¡A tope!',20]:null}),FIN];}},
 {id:'e-pera',name:'Pera de suelo a techo',mat:'Pera',adj:'Asaltos, combinaciones y esquivas al rebote',f:function(t){return [PR(L(4,6,t),{rate:L(8,14,t),maxLen:L(1,3,t),def:t*.4})];}},
 {id:'e-comba',name:'Comba',mat:'Comba',adj:'Tiempo seguido e intervalos de dobles',f:function(t){return [CR(L(4,3,t),L(120,300,t),60,{bursts:t>.2?[60,L(10,30,t),'¡Dobles!',20]:null,name:'Comba'})];}},
 {id:'e-defensa',name:'Defensa',mat:'Sombra',adj:'Frecuencia y variedad de defensas',f:function(t){return [SH(L(3,5,t),{mode:'defensa',every:L(6,2,t),mix:t*.5,name:'Sombra: defensa'})];}},
 {id:'e-contra',name:'Contraataque',mat:'Sombra y pera',adj:'Tiempo de respuesta tras la orden',f:function(t){return [SH(L(3,4,t),{mode:'contra',every:L(6,3,t),maxLen:L(1,3,t),name:'Sombra: contraataque'}),PR(L(2,4,t),{mode:'contra',every:L(6,3,t),maxLen:L(1,3,t)})];}},
 {id:'e-rival',name:'Rival imaginario',mat:'Sombra',adj:'Combos del rival más largos y más seguidos',f:function(t){return [SH(L(3,5,t),{mode:'rival',every:L(7,4,t),maxLen:L(2,4,t),name:'Sombra: rival imaginario'})];}},
 {id:'e-cuerpo',name:'Trabajo al cuerpo',mat:'Saco',adj:'Proporción cabeza–cuerpo',f:function(t){return [WARM,SB(L(5,9,t),{rate:12,body:.2+t*.3})];}},
 {id:'e-pies',name:'Juego de pies',mat:'Sombra y comba',adj:'Frecuencia y tipo de desplazamiento',f:function(t){return [CR(2,180,60,{name:'Comba'}),SH(L(3,5,t),{mode:'pies',every:L(8,3,t),name:'Sombra: desplazamientos'})];}},
 {id:'e-sprints',name:'Sprints de golpes',mat:'Saco',adj:'Sprints por bloque y número de bloques',f:function(t){var n=L(8,14,t),k=L(2,3,t),b=[C(8,{name:'Calentamiento: comba'})];for(var i=0;i<k;i++)b.push(SPR(n));return b;}},
 {id:'e-velocidad',name:'Velocidad de manos',mat:'Saco y pera',adj:'Ráfagas por asalto y su duración',f:function(t){var e=L(60,30,t),d=L(10,20,t);return [WARM,SB(L(4,6,t),{rate:12,bursts:[e,d,'¡Rápido!',15]}),PR(2,{rate:12})];}},
 {id:'e-guardia',name:'Guardia de hierro',mat:'Mancuernas',adj:'Tiempo con peso y asaltos',f:function(t){return [blk('sombra',L(3,4,t),L(60,180,t),60,{M:true,rate:10,name:'Sombra con mancuernas',note:'Sin bajar la guardia.'})];}},
 {id:'e-simulacro',name:'Simulacro de combate',mat:'Saco y sombra',adj:'Ritmo base, ráfagas y cambios de ritmo',f:function(t){return [WARM,SB(3,{rate:L(12,18,t),tempo:t>.3,bursts:t>.5?[30,10,'¡Ráfaga!',15]:null,name:'Simulacro 3×3\''})];}},
 {id:'e-acond',name:'Acondicionamiento',mat:'Saco y peso corporal',adj:'Ejercicios y repeticiones entre asaltos',f:function(t){var n=L(5,9,t),ex=['10 burpees','20 sentadillas','15 sprawls','20 escaladores'].slice(0,L(1,4,t));return [WARM,SB(n,{rate:12,restNote:'En el descanso: '+ex.join(', ')})];}},
 {id:'e-completa',name:'Sesión completa',mat:'Todo',adj:'Duración total, de 30 a 60 minutos',f:function(t){return [C(L(5,10,t),{name:'Calentamiento: comba'}),MS(L(1,2,t)),SB(L(4,9,t),{rate:12}),PR(L(1,2,t)),FIN];}}
];

/* ====== Retos de 21 días ======
   Días 7 y 14: descanso activo. Volumen ×1, ×1,2 y ×1,4 por semana. Día 21: prueba final. */
function X(n,m){return Math.max(1,Math.round(n*m));}
var RETOS=[
 {id:'r-comba',name:'Comba sin fallos',d:function(m){return [CR(X(4,m),180,60,{name:'Comba'})];},fin:[CR(3,300,60,{name:'Prueba: 3×5\' sin tropezar'})]},
 {id:'r-dobles',name:'Doble salto',d:function(m){return [CR(3,180,60,{name:'Comba'}),T(X(10,m)+' dobles saltos',5)];},fin:[CR(1,120,0,{name:'Comba de calentamiento'}),T('50 dobles saltos seguidos',1)]},
 {id:'r-sombra',name:'Sombra diaria',d:function(m){return [SH(X(3,m),{rate:12,maxLen:3})];},fin:[SH(6,{rate:14,maxLen:5,name:'Prueba: 6×3\' con combos de 5'})]},
 {id:'r-1000',name:'1.000 golpes',d:function(m){return [C(5,{name:'Calentamiento: comba'}),T('50 golpes al saco',X(10,m))];},fin:[C(5,{name:'Calentamiento: comba'}),T('50 golpes al saco',20,{note:'1.000 golpes en una sesión'})]},
 {id:'r-jab',name:'Jab perfecto',d:function(m){return [T('50 jabs con técnica (sombra o saco)',X(4,m))];},fin:[T('50 jabs con técnica',10,{note:'500 jabs hoy'})]},
 {id:'r-pera',name:'Pera de suelo a techo',d:function(m){return [blk('pera',X(4,m),60,30,{rate:10,maxLen:2})];},fin:[blk('pera',1,120,0,{rate:10,maxLen:2,name:'Prueba: 2\' sin perder el rebote'})]},
 {id:'r-guardia',name:'Guardia de hierro',d:function(m){return [blk('sombra',3,X(60,m),60,{M:true,rate:10,name:'Sombra con mancuernas'})];},fin:[blk('sombra',3,180,60,{M:true,rate:10,name:'Prueba: 3×3\' sin bajar la guardia'})]},
 {id:'r-pies',name:'Juego de pies',d:function(m){return [SH(X(3,m),{mode:'pies',every:5,name:'Desplazamientos dictados'})];},fin:[blk('sombra',1,600,0,{mode:'pies',every:4,name:'Prueba: 10\' seguidos'})]},
 {id:'r-defensa',name:'Defensa',d:function(m){return [SH(X(3,m),{mode:'defensa',every:L(5,3,(m-1)/0.4),name:'Sombra: defensa'})];},fin:[SH(3,{mode:'defensa',every:2,name:'Prueba: defensa cada 2"'})]},
 {id:'r-cuerpo',name:'Al cuerpo',d:function(m){return [SB(X(3,m),{rate:12,body:1,name:'Saco: solo al cuerpo'})];},fin:[SB(3,{rate:14,body:1,name:'Prueba: 3×3\' al cuerpo sin bajar el ritmo'})]},
 {id:'r-velocidad',name:'Velocidad',d:function(){return [C(5,{name:'Calentamiento: comba'}),blk('test',3,30,60,{name:'Test: golpes en 30"',note:'Cuenta tus golpes al saco en cada serie.'})];},fin:[C(5,{name:'Calentamiento: comba'}),blk('test',3,30,60,{name:'Prueba: supera tu marca del día 1'})]},
 {id:'r-resist',name:'Resistencia',d:function(m){return [WARM,SB(X(6,m),{rate:12})];},fin:[WARM,SB(12,{rate:12,name:'Prueba: 12 asaltos de saco'})]},
 {id:'r-combate',name:'Combate',d:function(m){return [WARM,SB(X(2,m),{rate:15,tempo:true})];},fin:[WARM,SB(3,{rate:16,tempo:true,bursts:[30,10,'¡Ráfaga!',15],name:'Prueba: 3×3\' a ritmo de competición'})]},
 {id:'r-burpees',name:'Burpees de boxeador',d:function(m){return [T('10 burpees con 1-2 al levantarte',X(3,m))];},fin:[T('10 burpees con 1-2 al levantarte',10,{note:'100 en una sesión'})]},
 {id:'r-10min',name:'10 minutos al día',d:function(){return [C(3,{name:'Comba 3\''}),blk('sombra',1,180,0,{rate:12}),blk('saco',1,240,0,{rate:12})];},fin:null},
 {id:'r-hombros',name:'Hombros de acero',d:function(m){return [blk('sombra',1,X(120,m),0,{M:true,rate:10,name:'Sombra con mancuernas'})];},fin:[blk('sombra',1,300,0,{M:true,rate:10,name:'Prueba: 5\' seguidos con mancuernas'})]},
 {id:'r-quema',name:'Quema grasa',d:function(m){return circuito(X(2,m));},fin:circuito(4)},
 {id:'r-zurdo',name:'Zurdo por un mes',d:function(m){return [SH(X(3,m),{rate:10,note:'En guardia zurda.'})];},fin:[SB(3,{rate:12,name:'Prueba: 3×3\' de saco en guardia zurda'})]},
 {id:'r-constancia',name:'Constancia',d:function(){return [blk('saco',1,600,0,{mode:'libre',name:'10\' mínimo de lo que quieras'})];},fin:null}
];


/* ====== Rival del día: preparar el combate según el estilo del contrario ====== */
function rivalSession(sh,sb,pr){return [WARM,SH(3,{name:'Sombra contra este rival',rounds:sh}),SB(6,{rate:12,name:'Saco: plan de combate',rounds:sb}),PR(2,{rate:10,rounds:pr}),FIN];}
var RIVALES=[
 {id:'v-zurdo',name:'Zurdo',plan:['Tu pie adelantado por fuera del suyo.','El directo de derecha por el centro es tu golpe.','Después de pegar, sal hacia tu izquierda, lejos de su mano izquierda.','Gancho de izquierda cuando entre con su jab.'],
  blocks:rivalSession([{theme:'Pie por fuera y directo',cmb:['2','1-2','2-3','1-2-3']},{theme:'Su izquierda: esquiva y contra',mode:'contra',every:5},{theme:'Pega y sal a tu izquierda',exit:.8,cmb:['2-3-Sa','1-2-Sa']}],
   [{theme:'Directo por el centro',cmb:['2','1-2','2-3','2-3-2']},{theme:'Gancho cuando entra',cmb:['3','3-2','Ei-3-2']},{theme:'Pie por fuera, directo y fuera',exit:.8,cmb:['1-2-Sa','2-3-Pv']}],
   [{theme:'Directo de derecha preciso',cmb:['2','1-2']}])},
 {id:'v-presion',name:'Presionador',plan:['No retrocedas en línea recta: pivota y sal en ángulo.','Jab de parada cuando entra.','Uppercut cuando baja la cabeza para entrar.','Castiga su entrada y vuelve a salir.'],
  blocks:rivalSession([{theme:'Jab de parada y lateral',feet:.5,cmb:['1-Sa','1-1-Pv','1-2-Sa']},{theme:'Uppercut cuando entra',cmb:['5-2','6-3','5-2-3']},{theme:'Defiende su ataque',mode:'rival',every:5,rival:['1-2-3','3-2','2-3-2','1-2-3-2','3b-3']}],
   [{theme:'Pivota y castiga',exit:.8,cmb:['1-2-Pv','3-Pv','1-2-3-Pv']},{theme:'Uppercuts por dentro',cmb:['5-2','6-3-2','1-6-3']},{theme:'Jab de parada',rate:14,cmb:['1','1-1','1-Sa','1-2']}],
   [{theme:'Defensa al rebote',def:.4}])},
 {id:'v-alto',name:'Alto y largo',plan:['Entra con la cabeza en movimiento, nunca en línea recta.','Jab al cuerpo para acortar distancia.','Dentro, trabaja el cuerpo: le cuesta defenderse.','Corta el ring: no le sigas, córtale el paso.'],
  blocks:rivalSession([{theme:'Entra por debajo de su jab',def:.4,cmb:['Ed-2-3','Ei-3-2','1b-2-3']},{theme:'Corta el ring',mode:'pies',every:5},{theme:'Dentro y al cuerpo',body:.5,cmb:['3b-3','2b-3-2','1-2b-3']}],
   [{theme:'Entra esquivando',def:.45,cmb:['Ed-2-3','Ei-3-2','Rd-2-3b']},{theme:'Cuerpo dentro',body:.55,cmb:['3b-3','2b-3-2','3b-3b-2']},{theme:'Jab al cuerpo y entra',cmb:['1b-2-3','1b-2b-3','1-1b-2']}],
   [{theme:'Entra y sal',exit:.7}])},
 {id:'v-contra',name:'Contragolpeador',plan:['Finta antes de entrar: haz que se mueva primero.','Doble jab para sacarle de su sitio.','Combos largos y sal: no te quedes a recibir su contra.','Cambia el ritmo para que no te lea.'],
  blocks:rivalSession([{theme:'Doble jab y finta',cmb:['1-1-2','1-1-2-3'],note:'Finta antes de cada entrada.'},{theme:'Combos largos con salida',exit:.9,cmb:['1-2-3-2-Sa','1-2-Rd-2','1-6-3-2-Pv']},{theme:'Cambios de ritmo',tempo:true}],
   [{theme:'Doble jab y entra',cmb:['1-1-2','1-1-2-3','1-1-2-3b']},{theme:'Pega, rueda y vuelve',exit:.9,cmb:['1-2-Rd-2','2-3-Rd-2-3','1-2-3-Rd-2']},{theme:'Cambia el ritmo',tempo:true,rate:14}],
   [{theme:'Combinaciones y salida',exit:.7}])},
 {id:'v-pegador',name:'Pegador',plan:['No cambies golpes con él.','Jab y fuera: que golpee el aire.','Rueda bajo sus ganchos y contesta.','En el tercer asalto llega cansado: ahí aprietas.'],
  blocks:rivalSession([{theme:'Jab y fuera',cmb:['1-Sa','1-2-Pa','1-1-Pv']},{theme:'Rueda bajo sus ganchos',mode:'rival',every:5,rival:['3','2-3','3-2','1-2-3','3-3']},{theme:'Aprieta al final',bursts:[40,15,'¡Aprieta!',60]}],
   [{theme:'Jab, jab y fuera',cmb:['1','1-1','1-Sa','1-2-Pa']},{theme:'Rueda y contesta',mode:'contra',every:5},{theme:'Tercer asalto: aprieta',rate:15,bursts:[40,15,'¡Aprieta!',60]}],
   [{theme:'Esquiva el rebote y contesta',def:.45}])}
];

/* ====== Golpes y combinaciones (guardia ortodoxa; el zurdo invierte los lados) ======
   Regla de esquina: hacia donde te mueves, carga esa mano.
   Esquivar o rodar a la izquierda carga la izquierda (gancho, uppercut); a la derecha, la derecha (directo, gancho derecho). */
var NAMES={'1':'jab','2':'directo','3':'gancho','4':'gancho derecho','5':'uppercut','6':'uppercut derecho',
  Ed:'esquiva derecha',Ei:'esquiva izquierda',Rd:'rueda derecha',Ri:'rueda izquierda',Bl:'bloquea',Pa:'paso atrás',Pv:'pivota',Sa:'sal en ángulo',
  E:'esquiva',R:'rueda'};
var SHORT={Ed:'ED',Ei:'EI',Rd:'RD',Ri:'RI',Bl:'BL',Pa:'PA',Pv:'PV',Sa:'SAL'};
/* Qué contraataque deja cargado cada defensa */
var COUNTER={Ed:['2','2','4','2-3'],Ei:['3','3','3b','5','3-2'],Rd:['2','2','4','2-3'],Ri:['3','3','3b','3-2'],Pa:['2','1-2','2-3'],Bl:['2','3-2','2-3']};
/* Transiciones naturales entre golpes: se alternan manos y no se vuelve a media distancia tras entrar */
var FLOW={'1':{'2':6,'1':1.2,'6':1,'4':.6},'2':{'3':6,'5':1.4,'3b':1.6,'1':.3},'3':{'2':5,'4':1,'6':1,'3b':.6},'4':{'3':3,'5':1.5},'5':{'2':3,'3':1.2,'4':1},'6':{'3':4,'5':1}};
var LIB=['1-1','1-2','2-3','3-2','1-6','1-1-2','1-2-3','1-2-5','2-3-2','1-6-3','1-2-3b','3b-3-2','1-2-3-2','1-2-5-2','1-6-3-2','1-1-2-3','1-2-3b-3','2-3-2-3','1-2-3-2-3b','1-2-5-2-3','1-1-2-3-2','1-2-3b-3-2','1-6-3-2-3'];
var DEF_LIB=['1-2-Rd-2','1-2-3-Rd-2','Ed-2-3','Ei-3-2','Ri-3-2','Rd-2-3','Pa-2','Pa-1-2','Bl-2-3','1-2-Sa','1-2-3-Pv','2-3-Rd-2-3','1-Ed-2','1-2-Ei-3-2'];
/* Repertorio con nombre: la voz dice el nombre y tú lanzas el combo de memoria */
var NAMED=[
 {c:'1-2',n:'El uno-dos'},{c:'1-1-2',n:'Doble jab'},{c:'1-2-3-2',n:'El clásico'},{c:'1-2-3b-3',n:'El martillo'},
 {c:'1-6-3-2',n:'Por dentro'},{c:'2-3-2',n:'Derecha-izquierda-derecha'},{c:'1-2-Rd-2',n:'Pega, rueda y vuelve'},
 {c:'1-2-3-Sa',n:'Tres y fuera'},{c:'Ed-2-3',n:'Contra al jab'},{c:'Ei-3-2',n:'Contra al directo'},
 {c:'Ri-3b-3',n:'Bajo el gancho'},{c:'1b-2-3',n:'Abajo-arriba'}];
/* Combinaciones que te lanza el rival imaginario y cómo se defienden */
var RIVAL_COMBOS=['1','1-1','1-2','1-2-3','2','2-3','3','1-3','1-2-3-2','3b-3','1-6-3','2-3-2'];
var RIVAL_DEF={'1':['Ed','Bl','Pa'],'2':['Ei','Bl','Pa'],'3':['Rd'],'4':['Ri','Bl'],'5':['Bl','Pa'],'6':['Bl','Pa'],'1b':['Bl'],'2b':['Bl'],'3b':['Bl']};
/* Consejos de esquina */
var CORNER_TIPS=['Barbilla abajo y manos a la cara.','Después de pegar, sal en ángulo.','Más jab: el jab lo abre todo.','Suelta el aire con cada golpe.','Golpea al cuerpo y la cabeza caerá.','Gira el pie de atrás en el directo.','Mueve la cabeza después de cada combinación.','Relaja los hombros: la velocidad sale de soltar.','No te quedes en la misma línea.','Termina cada combinación con la guardia arriba.'];
var CORNER_SHOUTS=['¡Manos arriba!','¡Barbilla abajo!','¡Mueve la cabeza!','¡Respira!','¡Pies vivos!','¡Jab!','¡Sal en ángulo!','¡Al cuerpo!'];

/* ====== Heavy Hands · nivel Inicio, niveles por programa y fichas de técnica ====== */
var INICIO=[
{id:'p-fund',name:'Fundamentos del boxeo',lvl:'Inicio',weeks:4,days:3,desc:'Desde cero: la guardia, los seis golpes y la defensa básica antes de pedirte combinaciones. Asaltos cortos de 2 minutos.',phases:[
 {name:'Guardia, jab y directo',weeks:2,sessions:[{blocks:[C(5,{name:'Calentamiento: comba suave'}),blk('sombra',3,120,60,{rate:6,maxLen:2,cmb:['1','1-1','1-2'],name:'Sombra: guardia, jab y directo',theme:'Guardia arriba y golpes rectos',note:'La mano que no pega, siempre en la cara.'}),blk('saco',3,120,60,{rate:6,maxLen:2,cmb:['1','1-2','1-1-2']}),T('Plancha 30"',3)]}]},
 {name:'Ganchos, uppercuts y defensa',weeks:2,sessions:[{blocks:[C(5,{name:'Calentamiento: comba suave'}),blk('sombra',3,120,60,{rate:7,maxLen:3,cmb:['1-2-3','2-3','1-2-5','1-6'],name:'Sombra: ganchos y uppercuts'}),blk('sombra',2,120,60,{rate:6,maxLen:2,def:.35,cmb:['Bl-2','Pa-2','1-2-Pa'],name:'Sombra: bloquea, paso atrás y contesta',theme:'Defiende y contesta'}),blk('saco',4,120,60,{rate:8,maxLen:3}),T('Plancha 30"',3)]}]}]},
{id:'p-primeras',name:'Primeras combinaciones',lvl:'Inicio',weeks:4,days:3,next:'p-saco',desc:'Combinaciones de tres y cuatro golpes con lógica de boxeo, y a salir después de pegar.',phases:[
 {name:'Combos de tres',weeks:2,sessions:[{blocks:[C(6,{name:'Calentamiento: comba'}),blk('sombra',3,180,60,{rate:8,maxLen:3}),blk('saco',4,180,60,{rate:9,maxLen:3,exit:.3}),T('Plancha 40"',3)]}]},
 {name:'Combos de cuatro y salidas',weeks:2,sessions:[{blocks:[C(6,{name:'Calentamiento: comba'}),blk('sombra',3,180,60,{rate:9,maxLen:4,def:.15}),blk('saco',5,180,60,{rate:10,maxLen:4,exit:.45}),FIN]}]}]}];
INICIO[0].next='p-primeras';
PROGRAMS=INICIO.concat(PROGRAMS);
var TIERS=[['inicio','Inicio'],['intermedio','Intermedio'],['avanzado','Avanzado'],['competicion','Competición']];
var PROG_TIER={'p-fund':'inicio','p-primeras':'inicio','p-pies':'inicio','p-comba':'todos','p-quema':'todos','p-20':'todos','p-hombros':'todos','p-cardio':'intermedio','p-pera':'intermedio','p-saco':'intermedio','p-defensa':'intermedio','p-cuerpo':'intermedio','p-potencia':'avanzado','p-velocidad':'avanzado','p-contra':'avanzado','p-guardia':'avanzado','p-sprints':'avanzado','p-compite':'competicion','p-semana':'competicion'};
PROGRAMS.forEach(function(p){p.tier=PROG_TIER[p.id]||'todos';delete p.star;});
(function(){var c=PROGRAMS.filter(function(p){return p.id==='p-compite';})[0];if(c)c.desc='Doce semanas hasta la velada: base, específico, intensidad y puesta a punto. Termina enlazando con la semana de combate.';})();

/* Fichas de técnica. Escritas para guardia ortodoxa: con guardia zurda la app invierte izquierda y derecha. */
var TEC=[
 {id:'guardia',n:'La guardia',free:true,k:['Pies a la anchura de los hombros: el de adelante apunta al rival y el talón de atrás, levantado.','Manos a la cara y codos pegados, protegiendo el cuerpo.','Barbilla abajo, mirando por encima de los guantes.'],e:['Pies en la misma línea: pierdes el equilibrio al pegar.','Bajar la mano de atrás cuando pega la de adelante.']},
 {id:'1',n:'Jab',free:true,k:['Sale recto desde la guardia, sin echar la mano atrás antes.','Gira el puño al final, con los nudillos arriba, y el hombro tapa la barbilla.','Vuelve por el mismo camino, más rápido de lo que sale.'],e:['Bajar la mano al volver.','Echar el cuerpo hacia delante en vez de dar un paso.']},
 {id:'2',n:'Directo',free:true,k:['Gira el pie de atrás como si aplastaras una colilla: la cadera empuja el golpe.','El brazo se estira entero, con la barbilla detrás del hombro.','La mano de adelante se queda en la cara.'],e:['Abrir el codo: el golpe va en arco y se ve venir.','Dejar todo el peso delante y quedarte sin equilibrio.']},
 {id:'3',n:'Gancho de izquierda',free:true,k:['Codo a la altura del puño, con el brazo en ángulo.','Gira el pie de adelante y la cadera: el golpe sale del cuerpo, no del brazo.','Corto: el puño no pasa de tu línea central.'],e:['Abrir el brazo y hacer un golpe largo y lento.','Bajar la mano derecha mientras pegas.']},
 {id:'4',n:'Gancho de derecha',free:true,k:['Gira el pie de atrás y la cadera hacia dentro.','Codo a la altura del puño y golpe corto.','La mano izquierda cubre la cara.'],e:['Echar el brazo atrás para coger impulso.','Girar de más y quedarte de espaldas.']},
 {id:'5',n:'Uppercut de izquierda',free:true,k:['Flexiona un poco la rodilla de adelante y sube con las piernas.','El puño sube por dentro, con la palma hacia ti.','Corto, a la barbilla o al plexo.'],e:['Bajar la mano antes de pegar: se ve venir.','Lanzarlo desde lejos.']},
 {id:'6',n:'Uppercut de derecha',free:true,k:['Carga en la pierna de atrás y empuja hacia arriba girando la cadera.','Codo pegado al cuerpo.','Terminas con el puño a la altura de tu barbilla.'],e:['Echarte hacia atrás al pegar.','Dejar la barbilla al aire.']},
 {id:'esquiva',n:'Esquiva',k:['Saca la cabeza unos centímetros de la línea del golpe, doblando un poco las rodillas.','Los ojos, siempre en el rival.','Hacia donde te mueves, carga esa mano y contesta con ella.'],e:['Doblarte de cintura hacia delante.','Moverte de más y perder la posición.']},
 {id:'rodada',n:'Rodada',k:['Dobla las rodillas y pasa la cabeza en forma de U por debajo del gancho.','Espalda recta y manos arriba.','Sales con la mano cargada, lista para contestar.'],e:['Agachar la cabeza mirando al suelo.','Quedarte abajo después de pasar.']},
 {id:'bloqueo',n:'Bloqueo',k:['Guante pegado a la cara y codo al cuerpo: absorbe con todo el cuerpo.','No salgas a buscar el golpe con la mano.','Contesta enseguida.'],e:['Cerrar los ojos.','Quedarte tapado sin devolver nada.']},
 {id:'atras',n:'Paso atrás',k:['Primero el pie de atrás y luego el de adelante, la misma distancia.','En cuanto falla, vuelve con el directo.','No cruces los pies.'],e:['Retroceder en línea recta mucho rato.','Levantar la barbilla al retroceder.']},
 {id:'pivote',n:'Pivote',k:['Gira sobre la punta del pie de adelante; el de atrás dibuja un cuarto de círculo.','Cambias el ángulo y quedas fuera de su línea.','Manos arriba durante el giro.'],e:['Pivotar sobre el talón.','Girar de más y quedarte de lado.']}];
