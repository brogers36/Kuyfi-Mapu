/* ============================================================
   THE METRO OF ANOTHER TIME, its own (Dec 13). Brandon: "make the metro unique to Kuyfi. Have the player confront
   Ngoymatulfe in the metro and have it be the form at the end credit scene of Kewün."
   Not Game 1's station recoloured: two maps of this game's own.
     kf_metro  the concourse: a hall of lit pillars, a line map whose stations have no names, blank boards, a row of
               turnstiles that tells you «Konlayaymi» until you tell it «Konan», the escalator down
     kf_m1     the platform: two platforms either side of the track pit, a lit footbridge, the tunnel mouth; at the
               far end, where the tunnel starts, Fütra Ngoymatulfe itself
   The form is the one the player saw through the tear in the air at the end of Kewün (src/finale.js there, FIN.ngw):
   hooded, horned, its rags cracked red like a wound that has not closed, floating over the towers of a future Santiago.
   Here it turns, as it turned then, and its eyes open; the fight plays Kewün's own song from that scene (riftDread).
   Beaten, it slides into the tunnel; a train of light pulls in and carries you to the market, where the chase goes on.
   Order of the chase now: plaza (kn1), avenue (kn2), metro (kn4), market (kn3), towers.
   Art: tools/kuyfi_extra.py -> src/kuyextra.js (the figure cut from Kewün's strip; the kuku at full size for battle).
   New Mapudungun, unverified: Ngoymayaymi, Ngoymalayan, Konlayaymi, Konan, Konlayan, Koni, Fey ta Ngoymatulfe.
   ============================================================ */
const KXEI={};
if(typeof KXE!=='undefined'){const ld=(u,f)=>{const i=new Image();i.onload=()=>{f(i);knWoundArt()};i.src=u;return i};
  KXEI.kuku=ld(KXE.kuku,()=>{});KXEI.close=ld(KXE.close,()=>{});KXEI.map=ld(KXE.map,()=>{});KXEI.bat=KXE.bat.map(u=>ld(u,()=>{}))}
function knWoundArt(){if(typeof GEMI==='undefined'||!GEMI.en)return;const ok=i=>i&&i.complete&&i.naturalWidth;if(!KXEI.bat||!KXEI.bat.every(ok)||!ok(KXEI.map))return;
  if(GEMI.en.ng_wound===KXEI.bat[1])return;GEMI.en.ng_wound=KXEI.bat[1];GEMI.idl=GEMI.idl||{};GEMI.idl.ng_wound=[KXEI.bat[0],KXEI.bat[1],KXEI.bat[1]];GEMI.mp.ng_wound=KXEI.map;
  if(typeof ECACHE!=='undefined')for(const k in ECACHE)if(k.indexOf('ng_wound')>=0)delete ECACHE[k]}
setInterval(knWoundArt,1500);
/* ---- the form ---- */
ET.ng_wound={name:'Fütra Ngoymatulfe',hp:280,atk:15,xp:420,gold:[160,160],boss:true,bs:128,spres:1,ngw:1,forget:1};   // it is the forgetting itself: a fog, not a walker
if(typeof KY_HABIT!=='undefined')KY_HABIT.ng_wound={r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'};
if(typeof BEST!=='undefined'&&Array.isArray(BEST))BEST.push(['ng_wound','Fütra Ngoymatulfe, herido: el mismo que se vio por la grieta del aire al final de Kewün, flotando sobre las torres de otro Santiago. Lo que quedaba de él después de la isla. Se juntaba los pedazos de la sombra con las manos.','Fütra Ngoymatulfe, wounded: the same one seen through the tear in the air at the end of Kewün, floating over the towers of another Santiago. What was left of it after the island. It held the pieces of its shadow together with its hands.']);
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(!T.ngw)return _ea.apply(this,arguments);e.wk=(e.wk||0)+1;
  if(e.wk%3===0&&e.hp<e.max){const h=Math.min(20,e.max-e.hp);e.hp+=h;fx.push('Fütra Ngoymatulfe se aprieta la herida y junta los pedazos de su sombra (+'+h+').');fxe.push('Fütra Ngoymatulfe presses on its wound and gathers the pieces of its shadow (+'+h+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#ff6070')});return true}
  if(e.wk%4===2){if((S.sp||0)>0)S.sp--;hitP(e,1.6,{es:' te mira con los ojos rojos, y por un momento olvidas qué ibas a decir',en:' looks at you with its red eyes, and for a moment you forget what you were going to say'});hitsFx.push(()=>{B.shake=8});return true}
  return _ea.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(party,o){if(party&&party.indexOf('ng_wound')>=0)o=Object.assign({},o,{song:SONGS.kfDread?'kfDread':'kfChase'});return _sb.call(this,party,o)}}
/* Kewün's own song for the moment it looked at the player (riftDread), a little faster for a fight */
SONGS.kfDread=mkSong({bpm:132,loop:1,ch:[
  {w:'sawtooth',v:.09,dist:1,soft:1,t:'D2 D2 . D2 D2 . D#2 . | D2 D2 . D2 D2 . C2 . | A#1 A#1 . A#1 A#1 . A1 . | G#1 - - - A1 - - -'},
  {w:'square',v:.045,t:'D4 - - - - - - - | D4 - - - - - - - | D4 - - - - - - - | D#4 - - - D4 - - -'},
  {w:'square',v:.04,t:'A4 - - - - - - - | G#4 - - - - - - - | F4 - - - - - - - | G#4 - - - A4 - - -'},
  {w:'triangle',v:.22,t:'D5 - - - F5 - E5 - | D#5 - - - - - - - | D5 - C5 - A#4 - A4 - | G#4 - - - A4 - - -'},
  {d:1,v:.6,t:'k . . k s . . . | k . . k s . k k | k . . k s . . . | k k s k s s k s'}]});
/* the metro's own music: the street song emptied out, an echo under the city */
{const j=a=>a.join(' | ');
  SONGS.kfMetro=mkSong({bpm:150,loop:1,ch:[
    {w:'sine',v:.16,t:j(['E2 - - - - - - - - - - - - - - -','C2 - - - - - - - - - - - - - - -','A1 - - - - - - - - - - - - - - -','B1 - - - - - - - - - - - - - - -'])},
    {w:'sine',v:.08,t:j(['B4 - - - - - - - G4 - - - - - - -','G4 - - - - - - - E4 - - - - - - -','E4 - - - - - - - C5 - - - - - - -','F#4 - - - - - - - D#4 - - - - - - -'])},
    {w:'square',v:.028,t:j(['E5 . . . B4 . . . G5 . . . . . . .','C5 . . . G4 . . . E5 . . . . . . .','A4 . . . E4 . . . C5 . . . . . . .','B4 . . . F#4 . . . D#5 . . . . . . .'])},
    {w:'triangle',v:.12,t:j(['. . . . . . . . . . . . E6 . . .','. . . . . . . . . . . . . . . .','. . . . . . . . . . . . A5 . . .','. . . . . . . . F#5 . . . . . . .'])},
    {d:1,v:.25,t:'k . . . . . . . s . . . . . . .'}]})}
/* ---- the eyes ---- */
function knEyes(done){const im=KXEI.close;if(!im||!im.naturalWidth){if(done)done();return}
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH,ov=document.createElement('canvas');ov.width=W;ov.height=H;
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;pointer-events:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;let t=0;try{sfx('boom')}catch(e){}
  (function f(){t++;c.fillStyle='#05030a';c.fillRect(0,0,W,H);const z=1+Math.min(t,90)/260,w=im.naturalWidth*z,h=im.naturalHeight*z;
    if(t<100)c.drawImage(im,Math.round(W/2-w/2),Math.round(H/2-h/2),Math.round(w),Math.round(h));
    if(t>=70&&t<100){for(let k=0;k<7;k++){const y0=Math.floor(Math.random()*H),hh=2+Math.floor(Math.random()*12),dx=Math.floor((Math.random()-.5)*50);const sl=c.getImageData(0,y0,W,Math.min(hh,H-y0));c.putImageData(sl,dx,y0)}
      c.fillStyle='rgba('+(Math.random()<.5?'255,0,80':'0,220,255')+',.14)';c.fillRect(0,0,W,H);if(t===70)try{sfx('zap')}catch(e){}}
    if(t<108)return requestAnimationFrame(f);ov.remove();if(done)done()})()}
/* ---- the maps ---- */
const KM_C=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "%________________%__%%___S_%", "%__%__%__%__%____%_________%", "%________________%_________%", "%________________K_________%", "%________________%_________%", "%__%__%__%__%____%_________%", "%________________%___%%____%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%"],KM_P=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "%_____________________________C%", "%___%_____%____%____%____%_____%", "%______________________________%", "%______________________________%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%______________________________%", "%______________________________%", "%___%_____%____%____%____%___S_%", "%______________________________%", "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%"];
const kmAdd=(id,d)=>{d.w=d.rows[0].length;d.h=d.rows.length;MAPS[id]=d};
const kmBase={region:'future',era:'future',fog:0,cyber:1,indoor:1,kuku:1,song:'kfMetro',floor:'_',bg:'cave',pal:'metro',dungeon:1,doors:{},signs:{},chests:{},konew:{},holo:[]};
kmAdd('kf_metro',Object.assign({},kmBase,{name:'Metro · ka antü',g:{es:'El metro, en otro tiempo: la estación',en:'The metro, in another time: the station'},rows:KM_C,
  screens:[[19,1],[22,7]],linemap:[2,8,9],
  edges:{down:{to:'kf_calle',x:31,y:7}},stairs:{to:'kf_m1',x:2,y:1},
  konew:{'17,4':{gram:1,sign:1,q:L('Ngoymatulfe','Konlayaymi.','Los torniquetes tienen pantallas en blanco. Cuando te acercas se encienden todas, con una sola frase: «no entrarás». Contéstales: «yo entraré».','The turnstiles have blank screens. As you come near they all light up, with a single phrase: "you will not enter". Answer them: "I will enter".'),
    okMsg:N('Las pantallas se quedan en blanco otra vez, y el torniquete gira solo.','The screens go blank again, and the turnstile turns by itself.'),
    opts:[{m:'Konan',es:'yo entraré',en:'I will enter',ok:1},{m:'Konlayaymi',es:'no entrarás',en:'you will not enter'},{m:'Konlayan',es:'no entraré',en:'I will not enter'},{m:'Koni',es:'entró',en:'it went in'}]}},
  ents:[{id:'kn_m_w1',kind:'npc',look:'walker',x:8,y:4,path:[[3,4],[14,4]],pause:24,talk:()=>say([N('Mira el plano de las líneas. Todas las estaciones están encendidas, y ninguna tiene nombre.','He is looking at the map of the lines. Every station on it is lit, and not one has a name.')])},
    {id:'kn_m_w2',kind:'npc',look:'gatherer',fem:1,x:23,y:5,dir:'left',fixed:1,talk:()=>say([N('«Bajo aquí todos los días», dice en castellano, bajito, «y todos los días se me olvida cómo se llama mi estación.»','"I come down here every day," she says in Spanish, quietly, "and every day I forget what my station is called."')])},
    {id:'kn_busker',kind:'npc',look:'walker',x:5,y:6,dir:'down',fixed:1,bub:['...'],talk:()=>{const F=S.flags;
      if(F.kn_h3)return say([L('Ülkantufe','♪ ...','(canta)','(he sings)'),N('Canta la línea que le quedó, una y otra vez. Dos personas se han parado a escuchar.','He sings the one line he has left, over and over. Two people have stopped to listen.')]);
      say([N('Un hombre con una guitarra sin cuerdas. Mueve los dedos como si tocara. «Yo sabía una canción», dice, «pero se me fue la letra. Me acuerdo de que no se cantaba solo.»','A man with a guitar that has no strings. He moves his fingers as if he were playing. "I used to know a song," he says, "but the words went. I remember it was not sung alone."'),
        N('Tu kuku se le para al lado y tararea, bajito. Te mira a ti.','Your kuku stands beside him and hums, softly. She looks at you.')],()=>kyAsk({m:'ülkantu___!',es:'A él: «¡Cantemos, los dos!» (tú y él)',en:'To him: "Let\'s sing, the two of us!" (you and he)'},[['ülkantuyu','cantemos los dos','let\'s sing, the two of us'],['ülkantunge','canta (tú)','sing (you)'],['ülkantuiñ','cantemos todos','let\'s all sing']],'ülkantuyu',
          {ülkantunge:['-nge lo manda a él solo, y él dijo que no se cantaba solo: -yu.','-nge sends him alone, and he said it was not sung alone: -yu.'],_:['-iñ son tres o más. Ahora son tú y él: -yu.','-iñ is three or more. Right now it is you and he: -yu.']},
          ()=>{F.kn_h3=1;if(S.hp<maxHP()){S.hp=maxHP();sfx('heal')}persist();say([N('Cantan una línea. Es todo lo que alcanza a volverle, pero le vuelve entera.','You sing one line. It is all that comes back to him, but it comes back whole.'),L('Ülkantufe','Chaltu.','Gracias.','Thank you.')])}))}}]}));
const KM_TRAIN_NO=[N('Al final del andén espera un tren de luz con las puertas abiertas, sin conductor y sin destino en la frente. No se mueve mientras eso siga ahí, en la boca del túnel.','At the end of the platform a train of light waits with its doors open, no driver and no destination on its front. It will not move while that thing is still there, at the mouth of the tunnel.')];
kmAdd('kf_m1',Object.assign({},kmBase,{name:'Metro · andén',g:{es:'El metro, en otro tiempo: el andén',en:'The metro, in another time: the platform'},rows:KM_P,
  screens:[[7,1],[18,1],[12,12]],rails:[5,7,1,30],bridge:[6,7],tunnel:1,
  chests:{'30,1':'lawen1'},edges:{},
  stairs:{to:'kf_feria',x:8,y:6,req:'kn4',reqMsg:KM_TRAIN_NO},
  ents:[{kind:'enemy',x:12,y:3,party:['tromu','kuruf']},{kind:'enemy',x:16,y:9,party:['kuruf','tromu','kuruf']},
    {id:'kn_m_w3',kind:'npc',look:'walker',x:12,y:1,path:[[3,1],[24,1]],pause:30,talk:()=>say([N('Camina por el borde del andén contando los pasos con los labios, sin voz.','He walks along the edge of the platform counting his steps with his lips, with no voice.')])},
    {id:'kn_ng_wound',kind:'enemy',x:27,y:9,party:['ng_wound'],fixed:1,boss:1,req:'kn2',flag:'kn4',
      pre:[N('Al final del andén, donde empieza el túnel, algo flota un palmo sobre los rieles. Una capucha, dos cuernos, una capa hecha jirones, y en el pecho unas grietas rojas, como una herida que no se ha cerrado. Se aprieta la herida con las manos.','At the end of the platform, where the tunnel begins, something floats a hand\'s breadth above the rails. A hood, two horns, a cloak in rags, and across its chest red cracks, like a wound that has not closed. It is pressing on the wound with its hands.'),
        N('Ya lo viste una vez: por una grieta en el aire, sobre la isla, al final de todo. Flotaba sobre estas mismas torres.','You have seen it once before: through a tear in the air over the island, at the end of everything. It was floating over these same towers.'),
        L('Kuku','Fey ta Ngoymatulfe. Fey kisu.','Ese es Ngoymatulfe. Él mismo, sin cara prestada.','That is Ngoymatulfe. Itself, with no borrowed face.'),
        {...N('Se da vuelta, despacio, como esa vez. Y abre los ojos.','It turns, slowly, as it did that time. And it opens its eyes.'),fx:()=>knEyes()},
        L('Ngoymatulfe','Ngoymayaymi.','Vas a olvidar.','You will forget.'),
        L(S&&S.name||'','Ngoymalayan!','¡No voy a olvidar!','I will not forget!')],
      post:()=>{persist();say([N('No cae. Las grietas rojas se encienden todas a la vez; se envuelve la herida en los jirones y se mete en el túnel, más rápido que un tren. Por un momento todavía se le ven los ojos, allá adentro.','It does not fall. The red cracks all flare at once; it wraps its rags round the wound and slips into the tunnel, faster than a train. For a moment its eyes can still be seen, far inside.'),
        N('Después, un viento tibio, y un tren de luz entra al andén, vacío, con las puertas abiertas.','Then a warm wind, and a train of light pulls into the platform, empty, its doors open.'),
        L('Kuku','Amuyu!','¡Vamos, los dos!','Let\'s go, the two of us!')])}}]}));
/* the ways in and out */
MAPS.kf_calle.metroGate={x:31,y:6,w:2,to:'kf_metro',tx:12,ty:10};
MAPS.kf_feria.metroGate={x:7,y:3,w:2,to:'kf_m1',tx:28,ty:9};
delete MAPS.kf_torres.metroGate;
/* ---- how it looks: drawn once per map on the ground, and live over it ---- */
{const _kg=kcGround;kcGround=function(cv,f){const r=_kg.apply(this,arguments);if(!M||!M.indoor)return r;const c=cv.getContext('2d'),w=M.w,h=M.h,at=(x,y)=>x<0||y<0||x>=w||y>=h?'%':M.rows[y][x];
  /* pillars: a column of light on each */
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(at(x,y)==='%'&&at(x-1,y)!=='%'&&at(x+1,y)!=='%'){const X=x*T,Y=y*T,n=KC_NEON[(x+y)%2];
    c.fillStyle='#0c0e1e';c.fillRect(X+2,Y-6,T-4,T+6);c.fillStyle='rgba('+n.join(',')+',.9)';c.fillRect(X+5,Y-4,2,T+2);c.fillRect(X+9,Y-4,2,T+2);c.fillStyle='rgba('+n.join(',')+',.18)';c.fillRect(X,Y-8,T,T+10)}
  /* the track pit: dark, two rails, sleepers, a lit footbridge */
  if(M.rails){const [y0,y1,x0,x1]=M.rails,Y0=y0*T,Y1=(y1+1)*T;c.fillStyle='#03030a';c.fillRect(x0*T,Y0,(x1-x0+1)*T,Y1-Y0);
    for(let x=x0*T;x<(x1+1)*T;x+=6){c.fillStyle='#1a1626';c.fillRect(x,Y0+10,4,Y1-Y0-20)}
    for(const ry of [Y0+14,Y1-14]){c.fillStyle='#46506a';c.fillRect(x0*T,ry,(x1-x0+1)*T,2);c.fillStyle='rgba(90,240,255,.3)';c.fillRect(x0*T,ry+2,(x1-x0+1)*T,1)}
    c.fillStyle='rgba(255,190,90,.8)';c.fillRect(x0*T,Y0,(x1-x0+1)*T,1);c.fillRect(x0*T,Y1-1,(x1-x0+1)*T,1);
    if(M.bridge){const [b0,b1]=M.bridge;c.fillStyle='#22263c';c.fillRect(b0*T,Y0,(b1-b0+1)*T,Y1-Y0);c.fillStyle='rgba(90,240,255,.85)';c.fillRect(b0*T,Y0,1,Y1-Y0);c.fillRect((b1+1)*T-1,Y0,1,Y1-Y0);
      for(let y=Y0;y<Y1;y+=4){c.fillStyle='rgba(90,240,255,.12)';c.fillRect(b0*T+1,y,(b1-b0+1)*T-2,1)}}
    if(M.tunnel){const g=c.createLinearGradient((x1-3)*T,0,(x1+1)*T,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=g;c.fillRect((x1-3)*T,Y0,4*T,Y1-Y0)}}
  return r}}
{const _ko=kcOver;kcOver=function(c){const r=_ko.apply(this,arguments);if(!M||!M.indoor)return r;const cx=CAM.x,cy=CAM.y-VY;
  /* light running along the rails, away from the footbridge */
  if(M.rails){const [y0,y1,x0,x1]=M.rails;c.save();c.globalCompositeOperation='lighter';
    for(let k=0;k<3;k++){const u=((frame*2.2+k*190)%((x1-x0+8)*T))+(x0-4)*T,X=u-cx;if(M.bridge&&u>M.bridge[0]*T-24&&u<(M.bridge[1]+1)*T+24)continue;
      for(const ry of [y0*T+14,(y1+1)*T-14]){const g=c.createLinearGradient(X-40,0,X,0);g.addColorStop(0,'rgba(90,240,255,0)');g.addColorStop(1,'rgba(160,250,255,.9)');c.fillStyle=g;c.fillRect(X-40,ry-cy-1,40,4)}}
    c.restore();
    /* the train of light, once it has come */
    if(S.flags.kn4){const X=(x1-7)*T-cx,Y=y0*T-cy+3,W2=8*T,H2=(y1-y0+1)*T-6;c.fillStyle='rgba(20,30,60,.92)';c.fillRect(X,Y,W2,H2);c.strokeStyle='rgba(160,250,255,.95)';c.strokeRect(X+.5,Y+.5,W2-1,H2-1);
      for(let k=0;k<6;k++){c.fillStyle='rgba(255,236,190,'+(.55+.2*Math.sin(frame/20+k))+')';c.fillRect(X+6+k*20,Y+8,14,H2-22)}c.fillStyle='rgba(255,80,200,.9)';c.fillRect(X,Y+H2-6,W2,2)}}
  /* the line map: a lit line, stations as rings, and where the names should be, nothing */
  if(M.linemap){const [lx0,ly,lw]=M.linemap,X=lx0*T-cx,Y=ly*T-cy+3;if(X>-lw*T&&X<LW){c.fillStyle='rgba(6,6,16,.92)';c.fillRect(X,Y,lw*T,11);c.strokeStyle='rgba(90,240,255,.8)';c.strokeRect(X+.5,Y+.5,lw*T-1,10);
    c.fillStyle='rgba(255,80,200,.95)';c.fillRect(X+6,Y+5,lw*T-12,1);for(let k=0;k<9;k++){const sx=X+8+k*((lw*T-16)/8);c.fillStyle=k===4?'#ffe890':'#f4fbff';c.fillRect(Math.round(sx)-1,Y+4,3,3);if((frame>>5)%9===k){c.fillStyle='rgba(255,232,144,.5)';c.fillRect(Math.round(sx)-3,Y+2,7,7)}}}}
  return r}}
/* the turnstile wall is the metro's own colour, not the street's */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(M&&M.indoor&&(id==='kf_metro'||id==='kf_m1'))knWoundArt();return r}}
