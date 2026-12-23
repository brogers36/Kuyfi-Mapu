/* ============================================================
   Dec 22 (Brandon: do steps 1 to 4 · 3: a defeat animation for every boss that had none). These used to blink out. Each now goes the way
   it lived, drawn with its own battle picture in the defeat engine (src/defeat.js):
     Fütra koypu    slumps and runs back into water, a puddle with rings        Fütra dewü   swells and bursts into the wheat it ate
     Fütra mañke    falls out of the sky in dark feathers                       Fütra ngürü  a trick to the end: it was a heap of dry leaves
     Fütra püdü     goes to leaf from the feet up, with a small light           Fiura        crumbles from the head down, moss and rot
     Fütra trewa    frays away as smoke                                         Ngürüfe      dives, and the water closes over it
     the Keeper of Noon   cracks with light and lets the sun go                 Rakikurafe   its counted stones drop one by one
     Ñamlu antü     (its last form) winds itself up to a point, and opens as one day of light
   A or B skips. The bosses play it after the right answer; the lesser ones when they are the last standing (quizPend holds them).
   ============================================================ */
const KDF={
  fkoypu:{m:'melt',T:210,c:['#7fb4d8','#cfe8f8','#5a7c94']},ngurufe:{m:'melt',T:190,c:['#7fb4d8','#e2f2ff','#466a88']},
  fdewu:{m:'grain',T:280,c:['#f0c850','#d89c30','#fff0b0']},fnguru:{m:'leaves',T:280,c:['#c8642c','#e0a03c','#8c3c20','#b88430'],dir:1},
  fpudu:{m:'leaves',T:300,c:['#a8b850','#d0a038','#7c5424','#c87430'],dir:0,orb:1},fiura:{m:'crumble',T:270,c:['#5c7838','#3c4a28','#8c9c50'],n:80,puff:'#4a5a34'},
  ftrewa:{m:'smoke',T:230,c:['#e8eef6','#aab6c8','#ffffff']},ed_noon:{m:'light',T:300,c:['#fff2b0','#ffc848','#ffffff'],orb:1},
  ed_counter:{m:'stones',T:330,c:['#b8b0a4','#e8e0d0','#8c8478'],n:22},ed_heart2:{m:'wind',T:300,c:['#ffe9a0','#a8b8ff','#ffffff'],orb:1}};
for(const t in KDF)if(ET[t]&&!DEFEAT[t]){DEFEAT[t]={T:KDF[t].T,base:()=>enemyCanvas(t,ET[t].bs,(typeof GEM_ON!=='undefined'&&GEM_ON&&GEMI.idl&&GEMI.idl[t])?10:0)};DEFX[t]=[kdfSet,kdfStep,kdfDraw]}
/* the condor falls the way the giant hummingbird does, in its own colours */
DEFEAT.fmanke={T:300,base:()=>enemyCanvas('fmanke',ET.fmanke.bs,(typeof GEM_ON!=='undefined'&&GEM_ON&&GEMI.idl&&GEMI.idl.fmanke)?10:0)};
DEFX.fmanke=[DEFX.fpinda[0],function(A,D){DEFX.fpinda[1](A,D);for(const p of A.fx){if(p.col==='#8affb4')p.col='#d8dce8';else if(p.col==='#3fd07a')p.col='#4a4c5c'}},DEFX.fpinda[2]];

const kdfC=K=>K.c[Math.floor(Math.random()*K.c.length)];
function kdfSet(A){const Q=A.Q,K=KDF[A.k];A.K=K;A.cx=A.x0+Q.W/2;A.cy=A.y0+Q.H/2;A.lv=[];A.orb=null;A.sq=0;A.sc=1;A.rot=0;A.al=1;A.br=0;
  A.lo=Q.H-1;A.hi=0;if(Q.px){let f=0;for(let y=0;y<Q.H;y++)for(let x=0;x<Q.W;x++)if(Q.px[(y*Q.W+x)*4+3]>10){if(!f){A.hi=y;f=1}A.lo=y;break}}
  A.by=A.y0+A.lo;   // where its feet are on the screen
  if(K.m==='melt'||K.m==='wind')return;
  A.wait=1;         // drawn whole until it starts to go
  if(K.m==='light')A.cr=dCracks(Q.W/2,Q.H*.45,11,70,11)}
function kdfFrac(A,n){A.wait=0;A.frags=dFrac(A.Q,()=>true,n)}
function kdfLeaf(A,x,y,vx,vy){const K=A.K;A.lv.push({x,y,vx,vy,a:Math.random()*6.28,va:(Math.random()-.5)*.25,col:kdfC(K),s:2+Math.random()*2.4,p:Math.random()*6.28,rest:0})}
function kdfOrb(A,y){A.orb={x:A.cx,y:y==null?A.cy:y,t:0}}
function kdfStep(A){const t=A.t,K=A.K,Q=A.Q,c0=K.c[0];
  if(t===1){B.flash=6;dSparks(A,A.cx,A.cy,12,c0,2);dCrack(.7)}
  A.ox=t<36?(t%4<2?2:-2):0;
  for(const l of A.lv){if(l.rest)continue;l.p+=.09;l.vy=Math.min(1.1,l.vy+.03);l.vx*=.985;l.x+=l.vx+Math.sin(l.p)*.7;l.y+=l.vy;l.a+=l.va;if(l.y>=A.gy-1-Math.random()*3){l.rest=1;l.y=A.gy-Math.random()*4}}
  if(A.orb){A.orb.t++;A.orb.y-=.4;A.orb.x+=Math.sin(A.orb.t*.08)*.35}
  if(K.m==='melt'){                                       // sinks into its own puddle
    if(t===38){dRumble(.8,.08);noiseBurst(.5,.1,700)}
    if(t>38&&t<130){A.sq=SSd((t-38)/92);if(t%3===0)A.fx.push({k:'s',x:A.cx+(Math.random()-.5)*Q.W*.7,y:A.by-(1-A.sq)*Q.H*.5*Math.random(),vx:(Math.random()-.5)*1.4,vy:-1-Math.random(),g:.12,dr:.98,col:kdfC(K),l:26,fl:12,floor:A.by});
      if(t%12===0){noiseBurst(.14,.07,900);dTick(420+Math.random()*200,.03)}}
    if(t===130){noiseBurst(.4,.14,1100);for(let i=0;i<22;i++)A.fx.push({k:'s',x:A.cx+(Math.random()-.5)*30,y:A.by-2,vx:(Math.random()-.5)*3.4,vy:-1.6-Math.random()*2.2,g:.13,dr:.99,col:kdfC(K),l:34,fl:12,floor:A.by})}
    return}
  if(K.m==='grain'){
    if(t>36&&t<78){A.sc=1+.16*SSd((t-36)/42)+(t%4<2?.012:0);if(t%6===0)dTick(500+t*10,.05)}
    if(t===78){kdfFrac(A,46);A.sc=1;B.shake=12;B.flash=6;dThud(1);noiseBurst(.5,.16,2600);for(const F of A.frags)dBurst(A,F,Q.W/2,Q.H*.6,3,1.6);
      for(let i=0;i<150;i++)A.fx.push({k:'c',x:A.cx+(Math.random()-.5)*Q.W*.5,y:A.cy+(Math.random()-.5)*Q.H*.4,vx:(Math.random()-.5)*4.4,vy:-1-Math.random()*3.6,g:.14,col:kdfC(K),l:150+Math.random()*50,fl:30,floor:A.gy-Math.random()*3})}
    if(t>78&&t<150&&t%4===0)noiseBurst(.05,.05,3400);
    return}
  if(K.m==='leaves'){
    if(t===44){kdfFrac(A,64);A.ord=A.frags.slice().sort(K.dir?(a,b)=>b.f.cx-a.f.cx:(a,b)=>b.f.cy-a.f.cy);A.k0=0;sfx('cast')}
    if(t>44&&t<150&&A.ord){const n=Math.floor((t-44)/92*A.ord.length);while(A.k0<n&&A.k0<A.ord.length){const F=A.ord[A.k0++];F.rel=1;F.rest=1;F.gone=1;const x=A.x0+F.f.cx,y=A.y0+F.f.cy;for(let i=0;i<4;i++)kdfLeaf(A,x+(Math.random()-.5)*F.f.w,y+(Math.random()-.5)*F.f.h,(K.dir?1:0)+(Math.random()-.5)*1.6,-.6-Math.random()*.9)}
      A.frags=A.frags.filter(F=>!F.gone);if(t%7===0)noiseBurst(.1,.05,4200)}
    if(t===150&&K.orb){kdfOrb(A,A.gy-14);sfx('heal')}
    return}
  if(K.m==='crumble'||K.m==='stones'){
    if(t===44){kdfFrac(A,K.n);dRumble(.5,.12)}
    if(t>=44&&A.frags.length){const st=K.m==='stones',ev=st?Math.max(4,10-Math.floor((t-44)/40)*2):2;
      if((t-44)%ev===0){const up=A.frags.filter(F=>!F.rel).sort((a,b)=>a.f.cy-b.f.cy);for(let k=0;k<(st?1:2)&&k<up.length;k++){const F=up[k];dRel(A,F,(Math.random()-.5)*(st?2.4:1.1),-Math.random()*(st?1.4:.6),(Math.random()-.5)*.2);
          if(st){tone('triangle',660-Math.min(440,(t-44)*2),440-Math.min(300,(t-44)*1.4),.09,.1);dSparks(A,F.x,F.y,3,K.c[1],1)}else if(Math.random()<.5)A.fx.push({k:'d',x:F.x,y:F.y,vx:(Math.random()-.5)*.5,vy:-.3-Math.random()*.4,dr:.98,r:3,gr:.2,a:.5,col:K.puff,l:60,fl:40})}
        if(!up.length&&!A.end){A.end=1;dThud(.8);dDust(A,A.cx,A.gy,14,2)}}}
    return}
  if(K.m==='smoke'){
    if(t>=36&&t<150){A.sq=SSd((t-36)/114);if(t%2===0){const y=A.by-A.sq*(A.lo-A.hi);A.fx.push({k:'d',x:A.cx+(Math.random()-.5)*Q.W*.6,y,vx:.5+Math.random()*.8,vy:-.5-Math.random()*.7,dr:.99,r:3+Math.random()*3,gr:.18,a:.5,col:kdfC(K),l:60+Math.random()*30,fl:46})}
      if(t%18===0)noiseBurst(.3,.05,600)}
    if(t===40)tone('sine',420,150,1.1,.07);
    return}
  if(K.m==='light'){
    if(t<120){A.br=SSd(t/120);if(t%Math.max(3,14-Math.floor(t/11))===0)dTick(900+t*12,.05)}
    if(t===120){kdfFrac(A,60);B.flash=14;B.shake=14;dThud(1);sfx('lvl');for(const F of A.frags)dBurst(A,F,Q.W/2,Q.H*.45,4,1);dSparks(A,A.cx,A.cy,50,K.c[0],3.6);kdfOrb(A,A.cy-6)}
    return}
  if(K.m==='wind'){                                       // turns ever faster and smaller, then opens
    if(t>30&&t<140){const k=(t-30)/110;A.rot-=.02+k*k*.5;A.sc=1-.96*SSd(k);if(t%2===0){const a=Math.random()*6.28,r=60*(1-k*.5);A.fx.push({k:'s',x:A.cx+Math.cos(a)*r,y:A.cy+Math.sin(a)*r*.7,vx:-Math.cos(a)*r/16,vy:-Math.sin(a)*r*.7/16,g:0,dr:1,col:kdfC(K),l:16,fl:8})}
      if(t%Math.max(2,10-Math.floor(k*9))===0)dTick(500+k*1900,.05)}
    if(t===140){A.al=0;B.flash=16;B.shake=8;sfx('lvl');dSparks(A,A.cx,A.cy,60,K.c[0],3.4);dSparks(A,A.cx,A.cy,20,K.c[1],2.2);kdfOrb(A)}}
}
function kdfSprite(c,A,al){const Q=A.Q,K=A.K,x=A.x0+A.ox,H=A.lo+1;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al*A.al;
  if(K.m==='melt'){const k=A.sq,h=H*(1-k),w=Q.W*(1+k*.5);if(h>1){c.globalAlpha=al*(1-k*k*.5);for(let i=0;i<h;i+=2){const wob=Math.sin(i*.25+A.t*.2)*k*5;c.drawImage(Q.mir,0,Math.min(H-1,i/h*H),Q.W,Math.max(1,2/h*H),Math.round(A.cx+A.ox-w/2+wob),Math.round(A.by+1-h+i),w,2)}}
    if(k>0){const pw=Q.W*(.25+.4*k),e=(a,r,s)=>{c.globalAlpha=al*a;c.beginPath();c.ellipse(A.cx,A.by+1,pw*r,pw*r*.17,0,0,6.283);if(s){c.strokeStyle=K.c[1];c.lineWidth=1;c.stroke()}else{c.fillStyle=K.c[2];c.fill()}};e(.6*k,1,0);for(let i=0;i<3;i++){const q=((A.t+i*22)%66)/66;e((1-q)*.7*k,.15+q*.85,1)}}
    c.restore();return}
  if(K.m==='smoke'){const h=Math.max(0,Math.round((A.lo-A.hi)*A.sq));const keep=H-h;if(keep>0)for(let y=0;y<keep;y++){const d=keep-y;if(d<10&&((y*7+A.t)%10)>d)continue;c.drawImage(Q.mir,0,y,Q.W,1,x+(d<14?Math.round(Math.sin(y+A.t*.3)*(14-d)*.25):0),A.y0+y,Q.W,1)}c.restore();return}
  c.translate(Math.round(A.cx+A.ox),K.m==='grain'?A.by:Math.round(A.cy));if(A.rot)c.rotate(A.rot);c.scale(A.sc,A.sc);c.drawImage(Q.mir,-Q.W/2,K.m==='grain'?-A.lo:-Q.H/2);
  if(A.br>0){c.globalCompositeOperation='lighter';c.globalAlpha=al*A.br*.8;c.drawImage(Q.mir,-Q.W/2,-Q.H/2)}c.restore()}
function kdfDraw(c,A){const K=A.K,al=dFade(A);
  if(K.m==='light'&&A.br>0&&A.t<150){const a=A.t<120?A.br:1-(A.t-120)/30;c.save();c.globalCompositeOperation='lighter';c.translate(A.cx,A.cy);c.rotate(A.t*.006);for(let i=0;i<10;i++){c.rotate(.628);c.globalAlpha=a*.16*(i%2?1:.6);c.fillStyle=K.c[i%2];c.beginPath();c.moveTo(0,0);c.lineTo(150,-9);c.lineTo(150,9);c.fill()}c.restore()}
  if(A.wait||K.m==='melt'||K.m==='smoke'||(K.m==='wind'&&A.al>0))kdfSprite(c,A,al);
  if(K.m==='light'&&A.wait)drawCracks(c,A.cr,A.t/100,A.x0+A.ox,A.y0,true);
  if(A.frags.length)drawFrags(c,A,al);
  c.save();for(const l of A.lv){c.save();c.globalAlpha=al;c.translate(l.x,l.y);c.rotate(l.a);c.fillStyle=l.col;c.beginPath();c.ellipse(0,0,l.s,l.s*(l.rest?.4:.25+.35*Math.abs(Math.sin(l.p))),0,0,6.283);c.fill();c.restore()}c.restore();
  drawFX(c,A,al);
  if(A.orb){const o=A.orb,a=al*Math.max(0,Math.min(1,o.t/12))*Math.max(0,1-o.t/160),r=K.m==='leaves'?14:26;if(a>0){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(o.x,o.y,1,o.x,o.y,r);
    g.addColorStop(0,'rgba(255,250,220,'+(.95*a).toFixed(2)+')');g.addColorStop(.35,'rgba(255,220,130,'+(.55*a).toFixed(2)+')');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(o.x-r-1,o.y-r-1,r*2+2,r*2+2);c.restore()}}}

/* the lesser bosses: when one is the last standing it staggers instead of blinking out, and then plays its defeat */
const kdfMini=e=>!!(e&&KDF[e.t]&&ET[e.t]&&!ET[e.t].boss&&B&&!B.defA&&!(B.en||[]).some(x=>x!==e&&!x.dead&&x.hp>0));
{const _qp=quizPend;quizPend=function(e){return kdfMini(e)||_qp.apply(this,arguments)}}
{const _v=victory;victory=function(){
  if(B&&B.en&&!B.defA&&!(B.o&&B.o.final)){
    const vb=B.en.find(e=>e.hp<=0&&!e.dead&&(kdfMini(e)||(ET[e.t]&&ET[e.t].boss&&DEFX[e.t]&&e.t!=='fpinda')));
    if(vb){const ask=ET[vb.t].boss&&S.flags&&S.flags.ky_open&&!B.kyQok&&!B.ngenA&&!(B.o&&(B.o.arena||B.o.kytut));
      if(!ask){vb.stag=0;defStart(vb);return}}}
  return _v.apply(this,arguments)}}
