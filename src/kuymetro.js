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
   It is the LAST of the chase (plaza kn1, avenue kn2, market kn3, metro kn4). Beaten, it sinks between the rails, and the
   tower rises out of the metro (kmRaise: an animated cutaway from the platform up through the street to the crown).
   Then the emergency stairs lead up to the street between the glass towers, where the whole tower is seen for the first
   time (kmReveal), and the climb begins.
   Art: tools/kuyfi_extra.py -> src/kuyextra.js (the figure cut from Kewün's strip; the kuku at full size for battle).
   New Mapudungun, unverified: Ngoymayaymi, Ngoymalayan, Konlayaymi, Konan, Konlayan, Koni, Fey ta Ngoymatulfe.
   ============================================================ */
const KXEI={};
if(typeof KXE!=='undefined'){const ld=(u,f)=>{const i=new Image();i.onload=()=>{f(i);knWoundArt()};i.src=u;return i};
  KXEI.kuku=ld(KXE.kuku,()=>{});if(KXE.kukub)KXEI.kukub=KXE.kukub.map(u=>ld(u,()=>{}));KXEI.close=ld(KXE.close,()=>{});KXEI.map=ld(KXE.map,()=>{});KXEI.bat=KXE.bat.map(u=>ld(u,()=>{}))}
function knWoundArt(){if(typeof GEMI==='undefined'||!GEMI.en)return;const ok=i=>i&&i.complete&&i.naturalWidth;if(!KXEI.bat||!KXEI.bat.every(ok)||!ok(KXEI.map))return;
  if(GEMI.en.ng_wound===KXEI.bat[1])return;GEMI.en.ng_wound=KXEI.bat[1];GEMI.idl=GEMI.idl||{};GEMI.idl.ng_wound=[KXEI.bat[0],KXEI.bat[1],KXEI.bat[0]];GEMI.mp.ng_wound=KXEI.map;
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
const KM_C=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "%________________%__%%___S_%", "%__%__%__%__%____%_________%", "%________________%_________%", "%________________K_________%", "%________________%_________%", "%__%__%__%__%____%_________%", "%________________%___%%____%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%"],KM_P=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "______________________________C%", "%___%_____%____%____%____%_____%", "%______________________________%", "%______________________________%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%______________________________%", "%______________________________%", "%___%_____%____%____%____%___S_%", "%______________________________%", "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%"];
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
const KM_TRAIN_NO=[N('La escalera de emergencia sube hacia la calle, pero la puerta de arriba está cerrada, y no se abre mientras eso siga ahí, en la boca del túnel.','The emergency stairs go up toward the street, but the door at the top is shut, and it will not open while that thing is still there, at the mouth of the tunnel.')];
kmAdd('kf_m1',Object.assign({},kmBase,{name:'Metro · andén',g:{es:'El metro, en otro tiempo: el andén',en:'The metro, in another time: the platform'},rows:KM_P,
  screens:[[7,1],[18,1],[12,12]],rails:[5,7,1,30],bridge:[6,7],tunnel:1,
  chests:{'30,1':'lawen1'},edges:{left:{to:'kf_metro',x:24,y:2}},
  stairs:{to:'kf_torres',x:18,y:9,req:'ky_raised',reqMsg:KM_TRAIN_NO},
  ents:[{kind:'enemy',x:12,y:3,party:['tromu','kuruf']},{kind:'enemy',x:16,y:9,party:['kuruf','tromu','kuruf']},
    {id:'kn_m_w3',kind:'npc',look:'walker',x:12,y:1,path:[[3,1],[24,1]],pause:30,talk:()=>say([N('Camina por el borde del andén contando los pasos con los labios, sin voz.','He walks along the edge of the platform counting his steps with his lips, with no voice.')])},
    {id:'kn_ng_wound',kind:'enemy',x:27,y:9,party:['ng_wound'],fixed:1,boss:1,req:'kn3',flag:'kn4',
      pre:[N('Al final del andén, donde empieza el túnel, algo flota un palmo sobre los rieles. Una capucha, dos cuernos, una capa hecha jirones, y en el pecho unas grietas rojas, como una herida que no se ha cerrado. Se aprieta la herida con las manos.','At the end of the platform, where the tunnel begins, something floats a hand\'s breadth above the rails. A hood, two horns, a cloak in rags, and across its chest red cracks, like a wound that has not closed. It is pressing on the wound with its hands.'),
        N('Ya lo viste una vez: por una grieta en el aire, sobre la isla, al final de todo. Flotaba sobre estas mismas torres.','You have seen it once before: through a tear in the air over the island, at the end of everything. It was floating over these same towers.'),
        L('Kuku','Fey ta Ngoymatulfe. Fey kisu.','Ese es Ngoymatulfe. Él mismo, sin cara prestada.','That is Ngoymatulfe. Itself, with no borrowed face.'),
        {...N('Se da vuelta, despacio, como esa vez. Y abre los ojos.','It turns, slowly, as it did that time. And it opens its eyes.'),fx:()=>knEyes()},
        L('Ngoymatulfe','Ngoymayaymi.','Vas a olvidar.','You will forget.'),
        L(S&&S.name||'','Ngoymalayan!','¡No voy a olvidar!','I will not forget!')],
      post:()=>kmRaise()}]}));
/* the ways in and out */
MAPS.kf_calle.metroGate={x:31,y:6,w:2,to:'kf_metro',tx:12,ty:10};
MAPS.kf_feria.metroGate={x:7,y:3,w:2,to:'kf_m1',tx:3,ty:9};
MAPS.kf_torres.metroGate={x:19,y:6,w:2,to:'kf_m1',tx:28,ty:10};   // back down the emergency stairs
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
    /* after the tower has risen: where the tunnel mouth was, a shaft broken up through the roof, violet light falling down it */
    if(S.flags.ky_raised){const X=(x1-4)*T-cx,Y=y0*T-cy-8,W2=5*T,H2=(y1-y0+1)*T+16;const g=c.createLinearGradient(0,Y,0,Y+H2);g.addColorStop(0,'rgba(190,120,255,.55)');g.addColorStop(1,'rgba(190,120,255,.08)');c.fillStyle='#05030a';c.fillRect(X,Y,W2,H2);c.fillStyle=g;c.fillRect(X+8,Y,W2-16,H2);
      for(let k=0;k<9;k++){c.fillStyle='#2a2838';c.fillRect(X+((k*29)%W2),Y+H2-6-((k*7)%10),6+(k%3)*3,4+(k%2)*3)}}}
  /* the line map: a lit line, stations as rings, and where the names should be, nothing */
  if(M.linemap){const [lx0,ly,lw]=M.linemap,X=lx0*T-cx,Y=ly*T-cy+3;if(X>-lw*T&&X<LW){c.fillStyle='rgba(6,6,16,.92)';c.fillRect(X,Y,lw*T,11);c.strokeStyle='rgba(90,240,255,.8)';c.strokeRect(X+.5,Y+.5,lw*T-1,10);
    c.fillStyle='rgba(255,80,200,.95)';c.fillRect(X+6,Y+5,lw*T-12,1);for(let k=0;k<9;k++){const sx=X+8+k*((lw*T-16)/8);c.fillStyle=k===4?'#ffe890':'#f4fbff';c.fillRect(Math.round(sx)-1,Y+4,3,3);if((frame>>5)%9===k){c.fillStyle='rgba(255,232,144,.5)';c.fillRect(Math.round(sx)-3,Y+2,7,7)}}}}
  return r}}
/* the turnstile wall is the metro's own colour, not the street's */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(M&&M.indoor&&(id==='kf_metro'||id==='kf_m1'))knWoundArt();return r}}

/* ============================================================
   THE TOWER RISES OUT OF THE METRO (Dec 13). Brandon: "have the tower be raised out of the metro. Let's also have an
   animation of the raising. The players have to leave the metro to the surface, where they see the full extent of the
   tower and then begin the climb."
   kmRaise: the last words, then kmRaiseAnim: Gemini's six painted keyframes (ilu_rise_01-06) once at least four are in,
   with camera moves, shake, debris and dissolves; until then a cutaway drawn by code: the platform underground with the two of you, it
   sinking between the rails; the floor splits; the first ring breaks up through the platform and the street; the camera
   rises with it past the lit blocks, the arms come down on the two hills, the spheres, the clouds, the crown with
   Kallfüray's face. Skippable. Then the platform is a ruin with a shaft of violet light, and the emergency stairs are open.
   kmReveal: in the street between the glass towers, the whole tower (Gemini's ilu_future_tower), and the climb.
   ============================================================ */
function kmRaise(){const F=S.flags;F.kn4=1;persist();
  say([N('No cae. Las grietas rojas se encienden todas a la vez, y se hunde despacio entre los rieles, como en agua.','It does not fall. The red cracks all flare at once, and it sinks slowly between the rails, as if into water.'),
    L('Ngoymatulfe','Dungulayay.','No hablarán.','They will not speak.'),
    N('La voz que no es suya tiembla. Y el andén entero empieza a temblar con ella.','The voice that is not its own shakes. And the whole platform begins to shake with it.')],()=>
    kmRaiseAnim(()=>{F.ky_raised=1;persist();kyHidePanel&&kyHidePanel();
      say([N('Cuando el polvo baja, el andén ya no tiene techo. Donde estaba la boca del túnel hay un pozo, y por el pozo cae una luz violeta.','When the dust settles, the platform has no roof. Where the mouth of the tunnel was there is a shaft, and violet light falls down it.'),
        N('Y mientras subía, se iba vaciando. De cada anillo salía una luz, un «no hablarán» dicho alguna vez en una casa, y la niebla se lo llevaba volando hacia otro año.','And as it rose, it emptied. Out of each ring came a light, a "they will not speak" said once in some house, and the fog carried it off toward another year.'),
        L('Kuku','Rangiñ mew müley Kallfüray. Wenu mew.','Kallfüray está en el centro. Arriba.','Kallfüray is at the centre. Up there.'),
        N('Al fondo del andén, la puerta de la escalera de emergencia se abrió sola con el temblor. Sube hacia la calle.','At the end of the platform, the door of the emergency stairs has sprung open in the quake. It leads up to the street.')])}))}
function kmReveal(){const F=S.flags;if(F.kx_reveal)return;const fr=(F.kn_h1?1:0)+(F.kn_h2?1:0)+(F.kn_h3?1:0);
  say([{...N('Salen a la calle, entre dos torres de vidrio, y la ven entera por primera vez.','You come out into the street, between two glass towers, and you see it whole for the first time.'),fx:()=>kzPan('ilu_future_tower')},
    N('Sube desde el agujero del metro, anillo sobre anillo, más alta que todas las torres de la ciudad. Los brazos caen sobre los cerros. Más arriba, alrededor de la cabeza, giran las esferas. Y sobre las nubes, la corona, con una luz violeta en el centro.','It rises from the hole of the metro, ring on ring, taller than every tower in the city. Its arms come down on the hills. Higher up, around the head, the spheres turn. And above the clouds, the crown, with a violet light at its centre.')]
    .concat(fr?[N(fr>=2?'Detrás de ustedes, por la escalera, sube gente: los que liberaste, y otros que los siguieron. No dicen nada. Se quedan.':'Detrás de ustedes, por la escalera, sube gente que los siguió. No dicen nada. Se quedan.',fr>=2?'Behind you, up the stairs, people come: the ones you freed, and others who followed them. They say nothing. They stay.':'Behind you, up the stairs, come people who followed you. They say nothing. They stay.')]:[])
    .concat([N('«Lo que queda atrás es piedra sin juramento. La piedra se rompe. Tú la rompes, y yo canto. Y cuando lleguemos arriba, hablo yo.»','"What is left behind is stone with no oath in it. Stone breaks. You break it, and I sing. And when we reach the top, I am the one who speaks."')]),
    ()=>kyAsk({m:'püra___!',es:'«¡Subamos, los dos!» (tu kuku y tú)',en:'"Let\'s climb, the two of us!" (your kuku and you)'},[['pürayu','subamos los dos','let\'s climb, the two of us'],['püraiñ','subamos todos','let\'s all climb'],['pürange','sube (tú)','climb (you)']],'pürayu',
      {püraiñ:['-iñ son tres o más. Son tu kuku y tú: -yu.','-iñ is three or more. It is your kuku and you: -yu.'],_:['-nge la manda a ella sola. Suben juntos: -yu.','-nge sends her alone. You climb together: -yu.']},
      ()=>{F.kx_reveal=1;persist();kyHidePanel();say([L(S.name,'Pürayu!','¡Subamos, los dos!','Let\'s climb, the two of us!')],()=>loadMap('kx1',10,38,true))}))}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(id==='kf_torres'&&F&&F.ky_raised&&!F.kx_reveal)setTimeout(()=>{if(CUR==='kf_torres'&&!active)kmReveal()},600);return r}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;MSET.kmrev=s=>{s.flags.kx_reveal=1};
  for(const c of MCHK)if(/^Kuyfi · Final [45]/.test(c.m)&&c.set&&c.set.includes('kyraised')&&!/superficie/.test(c.m)&&!c.set.includes('kmrev'))c.set=c.set.concat(['kmrev'])},0);
/* ---- the animation ---- */
function kmRaiseAnim(done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH,ov=document.createElement('canvas');ov.width=W;ov.height=H;ov.id='kfov';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;touch-action:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;const en=S.gloss==='en';
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';sk.style.cssText='position:fixed;right:'+(innerWidth-rc.right+8)+'px;top:'+(rc.top+8)+'px;z-index:9001;font:12px monospace;background:#1a1230;color:#ffe890;border:1px solid #6a5aa0;padding:3px 8px';document.body.appendChild(sk);
  let t=0,fin=false;const end=()=>{if(fin)return;fin=true;ov.remove();sk.remove();try{playSong(mapSong())}catch(e){}if(done)done()};sk.onclick=end;
  /* the painted version, once Gemini's six keyframes are in (docs/Kuyfi_Mapu_torre_sube_Gemini.docx): each held a moment with its own camera move */
  {const pi=k=>typeof KYPAN!=='undefined'&&KYPAN[k]&&KYPAN[k].complete&&KYPAN[k].naturalWidth?KYPAN[k]:null;
    const SH=[['ilu_rise_01',150,'push',0],['ilu_rise_02',115,'shake',5],['ilu_rise_03',135,'up',4],['ilu_rise_04',135,'up',3],['ilu_rise_05',150,'out',2],['ilu_rise_06',200,'up',1]].filter(q=>pi(q[0]));
    if(SH.length>=4){try{sfx('boom');playSong('kfDread')}catch(e){}let si=0,st=0;const deb=[],TOT=SH.reduce((a,q)=>a+q[1],0);
      const draw=(q,k,al)=>{const im=pi(q[0]),iw=im.naturalWidth,ih=im.naturalHeight,s0=Math.max(W/iw,H/ih),e=k*k*(3-2*k);
        let z=1.04,ox=0,oy=0;if(q[2]==='push')z=1.02+.14*e;else if(q[2]==='shake')z=1.08-.03*e;else if(q[2]==='up')z=1.22;else if(q[2]==='out')z=1.24-.2*e;
        const s=s0*z,w=iw*s,h=ih*s;let x=(W-w)/2,y=(H-h)/2;if(q[2]==='up')y=(H-h)*(1-e);
        const sh=q[3]*(1-k*.6);x+=(Math.random()-.5)*sh;y+=(Math.random()-.5)*sh;c.globalAlpha=al;c.imageSmoothingEnabled=true;c.drawImage(im,Math.round(x),Math.round(y),Math.round(w),Math.round(h));c.imageSmoothingEnabled=false;c.globalAlpha=1};
      (function f(){if(fin)return;t++;st++;const q=SH[si],k=st/q[1];c.fillStyle='#05030a';c.fillRect(0,0,W,H);draw(q,Math.min(1,k),1);
        if(si+1<SH.length&&st>q[1]-18)draw(SH[si+1],0,(st-(q[1]-18))/18);   // each shot dissolves into the next
        if(q[3]>=3&&t%3===0)deb.push({x:Math.random()*W,y:-6,v:1.5+Math.random()*3,s:1+Math.random()*3});
        for(const d of deb){d.y+=d.v;c.fillStyle='rgba(40,36,52,.9)';c.fillRect(Math.round(d.x),Math.round(d.y),Math.ceil(d.s),Math.ceil(d.s))}while(deb.length&&deb[0].y>H)deb.shift();
        if(st<14&&si===1){c.fillStyle='rgba(235,220,255,'+(1-st/14)+')';c.fillRect(0,0,W,H)}
        if(st===1)try{sfx(si===0?'enc':'bad')}catch(e){}
        if(si===SH.length-1&&k>.35){c.globalAlpha=Math.min(1,(k-.35)*4);c.fillStyle='rgba(8,6,18,.7)';c.fillRect(0,H-22,W,22);c.fillStyle='#f3ead2';c.font='bold 12px serif';c.textAlign='center';c.fillText('Fütra Langümkewünfe',W/2,H-7);c.globalAlpha=1}
        if(si===SH.length-1&&k>.8){c.fillStyle='rgba(246,240,255,'+Math.min(1,(k-.8)*5)+')';c.fillRect(0,0,W,H)}
        if(st>=q[1]){si++;st=0;if(si>=SH.length)return end()}
        requestAnimationFrame(f)})();return}}
  const hh=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
  const ease=k=>k<0?0:k>1?1:k*k*(3-2*k),cx=W/2,HILL=300;
  /* the camera pulls back as it rises, so that at the end the whole tower stands over the whole city */
  const city=[];for(let i=0;i<70;i++){const w=16+hh(i,1)*30,x=-760+i*25+hh(i,2)*10,h=50+hh(i,3)*190;if(Math.abs(x+w/2-cx)<40)continue;city.push([x,w,h,i])}
  const deb=[];const hero=ctCharSprite(heroLook(),'up',0),kuku=ctCharSprite('kuku','up',0);
  try{sfx('boom');playSong('kfDread')}catch(e){}
  const stoneCol='#3c3b4a',bronze='#9a7238';
  (function f(){if(fin)return;t++;
    const rise=ease((t-110)/330),topY=160-rise*1000,vb=130-90*ease((t-110)/110),vt=Math.min(vb-H,topY-30),sc=Math.min(1,H/(vb-vt));
    const sh=t>90&&t<470?(t<160?6:3):0,shx=(Math.random()-.5)*sh,shy=(Math.random()-.5)*sh;
    c.setTransform(1,0,0,1,0,0);
    /* sky, in screen space */
    const hi=Math.min(1,-vt/800),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgb('+Math.round(20-8*hi)+','+Math.round(12-6*hi)+','+Math.round(44-16*hi)+')');g.addColorStop(1,'rgb(46,26,72)');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0;i<90;i++){c.fillStyle='rgba(235,230,255,'+(.25+.6*hh(i,6))*(.4+.6*hi)+')';c.fillRect(Math.round(hh(i,4)*W),Math.round(hh(i,5)*H*.8),1,1)}
    /* everything else in world space: y 0 is the street, up is negative */
    c.setTransform(sc,0,0,sc,W/2-(W/2)*sc+shx,-vt*sc+shy);const lw=1/sc;
    for(let i=0;i<14;i++){c.fillStyle='rgba(120,100,160,.25)';c.beginPath();c.ellipse(((hh(i,9)*2400+t*.3*(1+i%3))%2400)-900,-700-hh(i,8)*40,140+i*12,20,0,0,6.3);c.fill()}
    for(const [x,w,h,i] of city){c.fillStyle='#0c0e1e';c.fillRect(x,-h,w,h);
      for(let yy=-h+5;yy<-4;yy+=6)for(let xx=3;xx<w-3;xx+=5){const k=hh(i*31+xx,yy);if(k<.45)continue;const n=KC_NEON[Math.floor(k*30)%3];c.fillStyle='rgba('+n.join(',')+','+(.35+.4*k)+')';c.fillRect(x+xx,yy,2,2)}}
    for(const hx of [cx-HILL,cx+HILL]){c.fillStyle='#1c1630';c.beginPath();c.ellipse(hx,2,140,86,0,Math.PI,0);c.fill();c.fillStyle='rgba(255,190,90,.5)';for(let k=0;k<12;k++)c.fillRect(hx-90+hh(k,hx)*180,-8-hh(k,hx+1)*50,2,2)}   // Santa Lucía and San Cristóbal, in front of the blocks
    c.fillStyle='#1a1424';c.fillRect(-2000,0,5000,600);c.fillStyle='#2a2236';c.fillRect(-2000,0,5000,3);
    c.fillStyle='#0a0a16';c.fillRect(-2000,62,5000,52);c.fillStyle='#2a3048';c.fillRect(-2000,102,5000,4);c.fillStyle='rgba(90,240,255,.5)';c.fillRect(-2000,106,5000,1);c.fillStyle='rgba(255,190,90,.6)';c.fillRect(-2000,62,5000,1);
    c.drawImage(hero,cx-86,102-hero.height);c.drawImage(kuku,cx-72,102-kuku.height);
    if(t<110&&KXEI.map&&KXEI.map.naturalWidth){const im=KXEI.map,k=Math.min(1,t/100);c.save();c.globalAlpha=1-k;c.beginPath();c.rect(-2000,-2000,5000,2104);c.clip();c.drawImage(im,cx-im.width/2,104-im.height+Math.round(k*im.height));c.restore()}
    /* the floor splits, light from below */
    if(t>70){const k=Math.min(1,(t-70)/40);c.fillStyle='rgba(190,120,255,'+(.45*k)+')';c.fillRect(cx-26*k,0,52*k,160);
      c.strokeStyle='rgba(230,200,255,'+k+')';c.lineWidth=lw;c.beginPath();for(const sg of [-1,1]){let px=cx+sg*4,py=104;c.moveTo(px,py);for(let k2=1;k2<7;k2++){px=cx+sg*(k2*13);py=104+(k2%2?-2:2);c.lineTo(px,py)}}c.stroke()}
    /* the body */
    if(topY<160){c.save();c.beginPath();c.rect(-2000,topY,5000,160-topY);c.clip();
      const wAt=y=>y>-260?86:y>-560?74:62;   // broad: zoomed out it must still read as a body, not a mast
      for(let y=160;y>topY;y-=4){const w=wAt(y);c.fillStyle=(Math.floor(-y/4)%3===0)?'#34333f':stoneCol;c.fillRect(cx-w/2,y-4,w,4)}
      for(let y=154;y>topY;y-=26){const w=wAt(y);c.fillStyle=bronze;c.fillRect(cx-w/2-1,y,w+2,4);c.fillStyle='#d8aa60';c.fillRect(cx-w/2,y,w,1)}
      c.strokeStyle='rgba(200,140,255,.85)';c.lineWidth=Math.max(1,lw*.8);for(let i=0;i<30;i++){const y=160-i*34-hh(i,21)*20;if(y<topY)break;const x0=cx-28+hh(i,22)*56;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+hh(i,23)*8-4,y-8);c.lineTo(x0+hh(i,24)*10-5,y-15);c.stroke()}
      for(let i=0;i<7;i++){const y=-20-i*32;if(y<topY)break;c.strokeStyle='#4a4858';c.lineWidth=10;c.beginPath();c.ellipse(cx,y,104-i*5,16,(i%2?.08:-.08),0,6.3);c.stroke();c.strokeStyle=bronze;c.lineWidth=3;c.stroke()}
      /* the arms come down on the two hills */
      if(topY<-420){const k=ease((-420-topY)/200);for(const sg of [-1,1]){const sx=cx+sg*36,sy=-380,ex=cx+sg*(HILL-20),ey=-46,mx=sx+(ex-sx)*k,my=sy+(ey-sy)*k;
        c.strokeStyle='#3a3948';c.lineWidth=34;c.lineCap='round';c.beginPath();c.moveTo(sx,sy);c.lineTo(mx,my);c.stroke();c.strokeStyle=bronze;c.lineWidth=6;
        for(let q=.12;q<k;q+=.14){const qx=sx+(ex-sx)*q,qy=sy+(ey-sy)*q;c.beginPath();c.moveTo(qx-12,qy-13*sg);c.lineTo(qx+12,qy+13*sg);c.stroke()}
        if(k>=1){c.fillStyle='#2e2d3a';c.beginPath();c.ellipse(ex,ey+4,36,18,0,0,6.3);c.fill()}}}
      if(topY<-650){c.fillStyle='#34333f';c.beginPath();c.arc(cx,-620,40,0,6.3);c.fill();
        for(let i=0;i<3;i++){const a=t*.02+i*2.1,sx=cx+Math.cos(a)*120,sy=-620+Math.sin(a)*22;c.fillStyle=i===1?'#c9b48a':'#a8a8b8';c.beginPath();c.arc(sx,sy,18,0,6.3);c.fill();c.strokeStyle='rgba(255,240,200,.8)';c.lineWidth=2;c.beginPath();c.arc(sx,sy,18,.4,2.2);c.stroke()}}
      /* the crown: flat rings turning slowly around a small violet light with her face in it */
      if(topY<-770){for(let i=0;i<3;i++){c.strokeStyle=bronze;c.lineWidth=8;c.beginPath();c.ellipse(cx,-790+i*8-8,130-i*16,20-i*3,Math.sin(t*.015+i*2)*.12,0,6.3);c.stroke();c.strokeStyle='#e0b870';c.lineWidth=1.5;c.stroke()}
        const gl=.6+.4*Math.sin(t*.1);c.fillStyle='rgba(170,90,255,'+gl+')';c.beginPath();c.arc(cx,-792,18,0,6.3);c.fill();c.fillStyle='rgba(250,240,255,.95)';c.fillRect(cx-8,-797,5,3);c.fillRect(cx+3,-797,5,3);c.fillRect(cx-2,-789,4,5)}
      c.restore()}
    if(t>110&&t<420&&t%2===0)deb.push({x:cx+(Math.random()-.5)*60,y:0,vx:(Math.random()-.5)*2.4,vy:-2-Math.random()*3,s:2+Math.random()*4});
    for(const d of deb){d.x+=d.vx;d.y+=d.vy;d.vy+=.12;c.fillStyle='#4a4458';c.fillRect(d.x,d.y,d.s,d.s)}
    while(deb.length>160)deb.shift();
    if(t%40===0&&t>100&&t<460)try{sfx('bad')}catch(e){}
    c.setTransform(1,0,0,1,0,0);
    c.textAlign='center';c.font='bold 12px serif';
    if(t>460&&t<620){c.globalAlpha=Math.min(1,(t-460)/30);c.fillStyle='rgba(8,6,18,.7)';c.fillRect(0,H-22,W,22);c.fillStyle='#f3ead2';c.fillText('Fütra Langümkewünfe',W/2,H-7);c.globalAlpha=1}
    if(t>600){const k=Math.min(1,(t-600)/40);c.fillStyle='rgba(246,240,255,'+k+')';c.fillRect(0,0,W,H)}
    if(t>=650)return end();requestAnimationFrame(f)})()}
