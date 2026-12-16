/* ============================================================
   FIGHTS ON THE TOWER (Dec 16, Brandon: "the tower body in battle, the falling stone, and a sense of height").
   - The ground: the painted tower backdrops end in a stone terrace with a railing, as if the fight were on a balcony.
     On the climb you are on the tower's own body, so the bottom of the battle is that body: the same stone skin,
     plate seams, a bronze band, violet light in the cracks and a moonlit rim where the stone meets the sky.
   - Height: a sea of cloud over the city that rises section by section (the city sinks under it as you climb), wind
     streaks that thicken higher up, and stones the tower sheds falling past behind the fighters.
   - The falling stone: every third round the tower shakes and a stone carved with an oath (-la-a-y, "will not") comes
     down at you. Answer it in -pe, as at the rings, and it bursts in the air; otherwise it lands (a sixth of your
     strength, never the last heart). The rings' own verbs, already reviewed.
   ============================================================ */
const KXF={strip:{},clouds:null,rocks:[],next:0};
const kxfOn=()=>typeof B!=='undefined'&&B&&typeof M!=='undefined'&&M&&M.climb&&mode==='battle';
const kxfN=()=>{const n=+(String(CUR||'').match(/^kx(\d)/)||[])[1];return n>=1&&n<=5?n:1};
const KXF_Y=124;   // where the tower's rim runs (the fighters' feet are at 138)
const kxfEdge=x=>KXF_Y+2.2*Math.sin(x/41)+1.4*Math.sin(x/17+1);

/* the body strip, at twice the grain, once per section */
function kxfStrip(n){const key=n+':'+LW;if(KXF.strip[key])return KXF.strip[key];
  if(typeof KXA==='undefined'||!KXA.stone||!KXA.stone.naturalWidth)return null;
  const W=LW*2,Hh=(LH-KXF_Y+6)*2,[cv,c]=mk(W,Hh),top=x=>(kxfEdge(x/2)-KXF_Y+6)*2;
  c.save();c.beginPath();c.moveTo(0,Hh);for(let x=0;x<=W;x+=4)c.lineTo(x,top(x));c.lineTo(W,Hh);c.closePath();c.clip();
  // the body's own stone: big dark plates (the stone skin only as grain under them, so it does not read as a cobbled wall)
  c.fillStyle='#262838';c.fillRect(0,0,W,Hh);
  c.save();c.globalAlpha=.22;c.translate(-n*61,-n*29);c.fillStyle=c.createPattern(KXA.stone,'repeat');c.fillRect(n*61,n*29,W,Hh);c.restore();
  const rows=[0,30,66,110,166,236].map(v=>v+10);   // courses widen toward you: the ledge seen from just above
  for(let r=0;r<rows.length-1;r++){const pw=[70,84,104,130,160][r],off=((r*37+n*19)%pw);
    for(let x=-off;x<W;x+=pw){const y0=x0=>top(x0)+rows[r],y1=x0=>top(x0)+rows[r+1];const xm=x+pw/2,h=y1(xm)-y0(xm);
      const v=kxH(r,Math.floor(x/pw),n),base=30+Math.floor(v*14);
      c.fillStyle='rgba('+base+','+(base+2)+','+(base+16)+',.55)';c.beginPath();c.moveTo(x+2,y0(x)+2);c.lineTo(x+pw-2,y0(x+pw)+2);c.lineTo(x+pw-2,y1(x+pw)-2);c.lineTo(x+2,y1(x)-2);c.closePath();c.fill();
      c.fillStyle='rgba(150,160,210,.22)';c.fillRect(x+3,y0(x)+2,pw-6,2);                         // the plate's lit top edge
      c.fillStyle='rgba(0,0,8,.55)';c.fillRect(x+3,y0(x)+h-4,pw-6,3);c.fillRect(x+pw-4,y0(x)+3,3,h-6); // its shadowed lower and right edges
      if(v>.78){c.strokeStyle='rgba(8,6,16,.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(x+pw*.3,y0(x)+3);c.lineTo(x+pw*.42,y0(x)+h*.5);c.lineTo(x+pw*.36,y0(x)+h-3);c.stroke()}}}
  // the bronze band
  if(KXA.bronze&&KXA.bronze.naturalWidth){const by=x=>top(x)+46;for(let x=0;x<W;x+=4){const s=(x/2)%KXA.bronze.naturalWidth;c.drawImage(KXA.bronze,s,0,2,12,x,by(x),4,16)}
    c.fillStyle='rgba(0,0,0,.35)';for(let x=0;x<W;x+=4)c.fillRect(x,by(x)+16,4,3)}
  // cracks, where the violet light comes through (the glow itself pulses, drawn each frame)
  KXF.cr=[];const CR=(KXA.cracks||[]).filter(i=>i&&i.naturalWidth);
  for(let k=0;k<4&&CR.length;k++){const im=CR[(k+n)%CR.length],x=40+((k*157+n*61)%(W-120)),y=top(x)+30+((k*53)%110);c.drawImage(im,x,y,im.naturalWidth*1.6,im.naturalHeight*1.6);
    KXF.cr.push([x/2+im.naturalWidth*.4,KXF_Y-6+y/2+im.naturalHeight*.4])}
  // light from above on the rim, the body turning away into shadow below
  let g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'rgba(170,180,230,.16)');g.addColorStop(.25,'rgba(0,0,10,0)');g.addColorStop(1,'rgba(0,0,12,.62)');c.fillStyle=g;c.fillRect(0,0,W,Hh);
  c.restore();
  c.strokeStyle='rgba(205,215,255,.75)';c.lineWidth=2;c.beginPath();for(let x=0;x<=W;x+=4)x?c.lineTo(x,top(x)+1):c.moveTo(x,top(x)+1);c.stroke();
  c.strokeStyle='rgba(10,8,20,.55)';c.lineWidth=3;c.beginPath();for(let x=0;x<=W;x+=4)x?c.lineTo(x,top(x)+5):c.moveTo(x,top(x)+5);c.stroke();
  cv._cr=KXF.cr;return KXF.strip[key]=cv}

/* the cloud sea: soft banks at the horizon, higher and thicker each section */
function kxfClouds(c,n){if(!KXF.clouds){KXF.clouds=[];for(let k=0;k<26;k++)KXF.clouds.push({x:(k*97)%600,y:(k*37)%22,w:28+(k*13)%40,h:5+(k*7)%6,s:.05+((k*7)%5)*.02})}
  if(n<2)return;const lvl=[0,0,112,104,96,88][n],th=[0,0,.55,.75,.9,1][n];
  const g=c.createLinearGradient(0,lvl-14,0,lvl+30);g.addColorStop(0,'rgba(150,160,205,0)');g.addColorStop(.45,'rgba(150,160,205,'+(th*.55).toFixed(2)+')');g.addColorStop(1,'rgba(120,128,180,'+(th*.8).toFixed(2)+')');
  c.fillStyle=g;c.fillRect(0,lvl-14,LW,LH-lvl+14);
  for(const q of KXF.clouds){const x=((q.x+(KXF.cd||0)*q.s)%(LW+80)+LW+80)%(LW+80)-40,y=lvl+q.y-8;
    c.fillStyle='rgba(190,198,235,'+(th*.35).toFixed(2)+')';c.beginPath();c.ellipse(x,y,q.w/2,q.h,0,0,6.283);c.fill();
    c.fillStyle='rgba(235,238,255,'+(th*.22).toFixed(2)+')';c.beginPath();c.ellipse(x-3,y-2,q.w/3,q.h*.6,0,0,6.283);c.fill()}}

/* the wind comes and goes (Dec 16, Brandon: "the ebbing and flowing of the wind at times, as opposed to it being constant"):
   calm stretches, then a gust that builds, holds a few seconds and dies away. In a gust the fighters' hair and cloth blow
   back (the _wind battle sheets, src/kuyherob.js), the streaks thicken and the clouds race. Two slow waves, so no two
   gusts come at the same interval. */
function kxfGust(){const t=frame;let g=Math.sin(t/150)*.75+Math.sin(t/61+1.7)*.45-.42;return Math.max(0,Math.min(1,g*1.6))}
const kxfWindy=()=>kxfOn()&&kxfGust()>.3;
/* wind, and the stones the tower sheds, behind the fighters */
function kxfAir(c,n){c.save();
  const gu=kxfGust(),ns=Math.round(2+n+gu*(6+n*3));if(KXF.lf!==frame){KXF.lf=frame;KXF.wx=(KXF.wx||0)+1+gu*1.4;KXF.cd=(KXF.cd||0)+1+gu*2}   // accumulated, so a gust speeds things up without a jump
  for(let k=0;k<ns;k++){const sp=(1.6+(k%4)*.7),len=(10+(k*7)%22)*(1+gu*.8),y=12+((k*41)%100),x=-40+((KXF.wx*sp+k*113)%(LW+120));
    c.strokeStyle='rgba(225,230,255,'+((.08+.05*(k%3))*(.6+gu)).toFixed(2)+')';c.lineWidth=.6;c.beginPath();c.moveTo(x,y);c.lineTo(x-len,y+len*.08);c.stroke()}   // Dec 16: the wind blows from the enemies toward you, so hair and shawls stream out behind (the _wind sheets)
  if(frame>=KXF.next){KXF.next=frame+120+((frame*7)%140);KXF.rocks.push({x:30+((frame*53)%(LW-60)),y:-10,vy:.4,r:2+(frame%3),a:0})}
  KXF.rocks=KXF.rocks.filter(r=>r.y<KXF_Y+6);
  for(const r of KXF.rocks){r.vy+=.05;r.y+=r.vy;r.x+=.35;r.a+=.08;c.save();c.translate(r.x,r.y);c.rotate(r.a);
    c.fillStyle='rgba(40,40,58,.85)';c.beginPath();c.moveTo(-r.r,-r.r*.6);c.lineTo(r.r*.8,-r.r);c.lineTo(r.r,r.r*.7);c.lineTo(-r.r*.5,r.r);c.closePath();c.fill();
    c.fillStyle='rgba(180,140,255,.5)';c.fillRect(-r.r*.6,-r.r*.6,r.r*.9,.7);c.restore();
    c.fillStyle='rgba(200,200,230,.18)';c.fillRect(r.x+1,r.y-6,.7,5)}
  c.restore()}

/* drawn right after the painted backdrop, before the fighters */
{const _ap=animPainted;animPainted=function(c,a){if(!kxfOn())return _ap.apply(this,arguments);let r;try{r=_ap.apply(this,arguments)}catch(e){}
  const n=kxfN();try{kxfClouds(c,n);kxfAir(c,n);const st=kxfStrip(n);
    if(st){c.drawImage(st,0,KXF_Y-6,LW,st.height/2);
      if(st._cr){c.save();c.globalCompositeOperation='lighter';for(const [x,y] of st._cr){const p=.5+.5*Math.sin(frame/23+x);const g=c.createRadialGradient(x,y,0,x,y,9);
        g.addColorStop(0,'rgba(190,120,255,'+(.35*p).toFixed(2)+')');g.addColorStop(1,'rgba(120,60,220,0)');c.fillStyle=g;c.fillRect(x-9,y-9,18,18)}c.restore()}}
    kxfStone(c)}catch(e){}
  return r}}

/* ---------------- the falling stone ---------------- */
const KXF_OATH=[['Ülkantu','no cantarán','they will not sing','canté','I sang','Ülkantun'],['Nütramka','no conversarán','they will not talk together','conversé','I talked','Nütramkan'],
  ['Kim','no sabrán','they will not know','supe','I knew','Kimün'],['Wiño','no volverán','they will not come back','volví','I came back','Wiñon'],
  ['Tukulpa','no recordarán','they will not remember','recordé','I remembered','Tukulpan'],['Dungu','no hablarán','they will not speak','hablé','I spoke','Dungun']];
function kxfStone(c){const s=B.kxSt;if(!s)return;s.t++;
  const hx=LW-40,tx=s.state==='hang'?hx:hx;let y;
  if(s.state==='hang')y=-6+Math.min(62,s.t*1.6)+Math.sin(s.t/3)*1.2;
  else if(s.state==='fall'){y=56+(s.t*s.t)*.08;if(y>=110&&!s.hit){s.hit=1;B.red=10;B.shake=8;sfx('hurt');if(s.dmg)pop(LW-40,96,'-'+s.dmg,'#ff7060');setTimeout(()=>{if(B)B.kxSt=null},350)}}
  else if(s.state==='burst'){if(s.t>36){B.kxSt=null;return}const k=s.t/36;c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const a=i*0.449,d=k*30;c.fillStyle='rgba(200,150,255,'+(.8*(1-k)).toFixed(2)+')';c.fillRect(tx+Math.cos(a)*d,58+Math.sin(a)*d+k*k*12,2,2)}
    const g=c.createRadialGradient(tx,58,0,tx,58,24*(1-k)+4);g.addColorStop(0,'rgba(255,240,255,'+(.7*(1-k)).toFixed(2)+')');g.addColorStop(1,'rgba(160,100,255,0)');c.fillStyle=g;c.fillRect(tx-30,28,60,60);c.restore();return}
  if(y>124)return;
  c.save();c.translate(tx,y);c.rotate(Math.sin(s.t/9)*.08);c.scale(1.35,1.35);
  const gl=c.createRadialGradient(0,0,4,0,0,20);gl.addColorStop(0,'rgba(170,110,255,.35)');gl.addColorStop(1,'rgba(120,60,220,0)');c.fillStyle=gl;c.fillRect(-20,-20,40,40);
  const P=()=>{c.beginPath();c.moveTo(-13,-8);c.lineTo(-4,-13);c.lineTo(11,-10);c.lineTo(14,4);c.lineTo(6,12);c.lineTo(-10,10);c.lineTo(-15,1);c.closePath()};
  c.fillStyle='#3a3a50';P();c.fill();c.strokeStyle='rgba(200,160,255,.85)';c.lineWidth=.8;P();c.stroke();
  c.fillStyle='#5c5c78';c.beginPath();c.moveTo(-11,-7);c.lineTo(-4,-11);c.lineTo(9,-8);c.lineTo(10,-2);c.lineTo(-12,-1);c.closePath();c.fill();
  c.fillStyle='rgba(0,0,10,.45)';c.beginPath();c.moveTo(-12,4);c.lineTo(12,4);c.lineTo(6,11);c.lineTo(-9,9);c.closePath();c.fill();
  // the carved oath: a glowing line of marks across its face
  c.strokeStyle='rgba(215,170,255,'+(.65+.3*Math.sin(s.t/5)).toFixed(2)+')';c.lineWidth=.9;c.beginPath();
  for(let i=0;i<6;i++){const x=-9+i*3.4;c.moveTo(x,1);c.lineTo(x+1.6,-2);c.lineTo(x+2.6,1.5)}c.stroke();
  c.restore()}
function kxfStoneEvent(go){const en=typeof enL==='function'&&enL();const o=KXF_OATH[(B.turn+kxfN()*2)%KXF_OATH.length],root=o[0],oath=root+'layay',ans=root+'pe';
  B.kxSt={t:0,state:'hang',word:oath.toUpperCase()};sfx('charge');B.shake=5;
  const opts=[[ans,'que '+o[1].replace('no ',''),'let them '+o[2].replace('they will not ','')],[oath,o[1],o[2]],[root+'yu','… los dos','… the two of us'],[o[5],o[3],o[4]]];
  // the Spanish "que + subjunctive" from the oath's future: written out per verb
  const QUE={Ülkantu:['que canten','let them sing'],Nütramka:['que conversen','let them talk together'],Kim:['que sepan','let them know'],Wiño:['que vuelvan','let them come back'],Tukulpa:['que recuerden','let them remember'],Dungu:['que hablen','let them speak']};
  const DUO={Ülkantu:['cantemos los dos','let\'s sing, the two of us'],Nütramka:['conversemos los dos','let\'s talk, the two of us'],Kim:['sepamos los dos','let us two know'],Wiño:['volvamos los dos','let\'s go back, the two of us'],Tukulpa:['recordemos los dos','let us two remember'],Dungu:['hablemos los dos','let\'s talk, the two of us']};
  opts[0]=[ans,QUE[root][0],QUE[root][1]];opts[2]=[root+'yu',DUO[root][0],DUO[root][1]];
  say([N('La torre se sacude. Una piedra se suelta de arriba y cae hacia ti. Trae un juramento grabado: «'+oath+'» ('+o[1]+').','The tower shakes. A stone breaks loose above and falls toward you. It carries an oath carved in it: "'+oath+'" ('+o[2]+').'),
    N('Contéstalo, como en los anillos, y se rompe en el aire.','Answer it, as at the rings, and it breaks in the air.')],()=>{
    choose({m:'«'+oath+'» → ___',es:'Contesta el juramento: «'+QUE[root][0]+'».',en:'Answer the oath: "'+QUE[root][1]+'".'},kyShuf(opts.map(q=>({m:q[0],v:q[0],g:S.hints?G({es:q[1],en:q[2]}):''}))),v=>{if(v===null)v='';
      if(v===ans){B.kxSt={t:0,state:'burst',word:''};sfx('shatter');B.flash=8;
        return say([N('«'+ans+'». La piedra se parte en el aire y cae como arena violeta, lejos de ti.','"'+ans+'". The stone splits in the air and falls as violet sand, far from you.')],go)}
      const d=Math.min(Math.max(0,S.hp-1),Math.max(2,Math.round(maxHP()/6)));S.hp-=d;B.kxSt={t:0,state:'fall',word:oath.toUpperCase(),dmg:d};
      const why=v===oath?['Repetiste el juramento: -la- (no) y -a- (futuro). Hay que contestarlo con -pe.','You repeated the oath: -la- (not) and -a- (future). It has to be answered with -pe.']
        :v===root+'yu'?['-yu son tú y otra persona. El juramento habla de ellos: se contesta con -pe.','-yu is you and one other. The oath is about them: it is answered with -pe.']
        :['-n cuenta lo que tú hiciste. El juramento se contesta pidiendo por ellos: -pe.','-n tells what you did. The oath is answered by asking on their behalf: -pe.'];
      say([N('La piedra cae sobre ti (−'+d+').','The stone lands on you (−'+d+').'),N(why[0],why[1]),N('Era «'+ans+'».','It was "'+ans+'".')],go)},true)})}
{const _ep=enemyPhase;enemyPhase=function(){const self=this,a=arguments;
  if(kxfOn()&&!B.kxDone&&B.turn%3===2&&B.kxLast!==B.turn&&aliveE().some(e=>e.hp>0)&&S.hp>0){B.kxLast=B.turn;return kxfStoneEvent(()=>_ep.apply(self,a))}
  return _ep.apply(this,arguments)}}
