/* ============================================================
   THE CLIMB, outside (Dec 12, later). Brandon: "I envisioned the player actually going up the tower climbing the exterior,
   dodging enemies and confronting bosses at the critical points, so you see the body of the tower the whole time".
   The five parts (kx1-kx5, tools/kuyfi_maps.py tclimb) are tall maps whose walkable tiles are the tower's own body:
     1 the coil that winds up from the river   2 the two hands and the wrists   3 the arm and the shoulder
     4 the neck and the head, the spheres beside it   5 the rings of the crown
   - the body is painted here in place of cave tiles: cracked dark stone plates, carved bronze bands, violet light in the
     cracks, a moonlit rim wherever stone meets sky; plates that stand proud of the surface are the obstacles
   - behind it the night sky and Santiago far below (the city strip of Gemini's crown backdrop), which sinks as you climb;
     from the head upward the crown's rings hang overhead
   - stones the tower shakes loose roll down its body: step aside. A stone costs half a heart (never the last one) and
     knocks you two steps down. The wekufü that cling to it can be walked around or fought.
   - each part's ring stands in a one-tile neck, and its boss in another at the critical point above it
   ============================================================ */
const KX={n:0,cell:null,body:null,scr:[],hz:[],t:0,inv:0,flash:0,sky:null,city:null,crown:null};
/* the painted pieces (Gemini, Dec 13; tools/kuyfi_climb.py): used wherever they have loaded, the code drawing otherwise */
const KXA={n:0,need:0};
if(typeof KXAD!=='undefined'){const ld=(u,set)=>{KXA.need++;const i=new Image();i.onload=()=>{set(i);if(++KXA.n>=KXA.need&&typeof M!=='undefined'&&M&&M.climb&&KX.cell){KX.body=[0,1,2].map(kxPaintBody);kxParts()}};i.src=u};
  ld(KXAD.bronze,i=>KXA.bronze=i);ld(KXAD.ring,i=>KXA.ring=i);ld(KXAD.burst,i=>KXA.burst=i);
  KXA.cracks=[];KXAD.cracks.forEach((u,k)=>ld(u,i=>KXA.cracks[k]=i));KXA.plates=[];KXAD.plates.forEach((u,k)=>ld(u,i=>KXA.plates[k]=i));KXA.stones=[];KXAD.stones.forEach((u,k)=>ld(u,i=>KXA.stones[k]=i));
  KXA.hero={};KXA.herok={};for(const h in KXAD.hero){KXA.hero[h]=[];KXAD.hero[h].forEach((u,k)=>ld(u,i=>KXA.hero[h][k]=i))}for(const h in KXAD.herok){KXA.herok[h]=[];KXAD.herok[h].forEach((u,k)=>ld(u,i=>KXA.herok[h][k]=i))}
  KXA.parts={};for(const k in KXAD.parts)ld(KXAD.parts[k],i=>KXA.parts[k]=i)}
const kxReady=()=>KXA.need>0&&KXA.n>=KXA.need;
/* the five landmarks stand on the body where their bosses wait, in place of the small figures */
function kxParts(){if(!kxReady()||typeof GEMI==='undefined'||!GEMI.mp)return;for(const k in KXA.parts){if(GEMI.mp[k]===KXA.parts[k])continue;GEMI.mp[k]=KXA.parts[k];if(typeof ECACHE!=='undefined')for(const e in ECACHE)if(e.indexOf('GEMM'+k)===0)delete ECACHE[e]}}
/* the hero's own climbing figure (only Llanka's has been drawn): with the kuku tied on their back while she is with them */
function kxHeroArt(){if(!kxReady())return null;const h=heroLook();return (KXA.herok[h]&&KXA.herok[h].length===12&&KXA.herok[h])||(KXA.hero[h]&&KXA.hero[h].length===12&&KXA.hero[h])||null}
const kxH=(x,y,k)=>{let h=(x*374761393+y*668265263+(k||0)*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296};
function kxCells(){const w=M.w,h=M.h,c=[];
  for(let y=0;y<h;y++){c.push([]);for(let x=0;x<w;x++)c[y].push(M.rows[y][x]==='%'?2:1)}          // 1 body you can stand on (or a ring, a chest), 2 solid
  const q=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x===0||y===0||x===w-1||y===h-1)&&c[y][x]===2){c[y][x]=0;q.push([x,y])}
  while(q.length){const [x,y]=q.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&c[Y][X]===2){c[Y][X]=0;q.push([X,Y])}}}
  // a big hole closed in by body (the gaps between the crown's rings) is open air too, not a plate
  const seen=c.map(r=>r.map(()=>0));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(c[y][x]!==2||seen[y][x])continue;const comp=[[x,y]];seen[y][x]=1;
    for(let i=0;i<comp.length;i++){const [a,b]=comp[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=a+dx,Y=b+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&c[Y][X]===2&&!seen[Y][X]){seen[Y][X]=1;comp.push([X,Y])}}}
    if(comp.length>4)for(const [a,b] of comp)c[b][a]=0}
  return c}                                                                                      // 0 sky, 1 body, 2 a plate standing proud
function kxPaintBody(f){const w=M.w,h=M.h,[cv,c]=mk(w*T,h*T),C=KX.cell,n=KX.n;
  const at=(x,y)=>x<0||y<0||x>=w||y>=h?0:C[y][x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=C[y][x];if(!k)continue;const X=x*T,Y=y*T;
    const v=Math.floor(kxH(x>>1,y,n)*10)-5,b=k===2?74:54;c.fillStyle='rgb('+(b+v)+','+(b+v)+','+(b+v+9)+')';c.fillRect(X,Y,T,T);
    for(let i=0;i<7;i++){const px=Math.floor(kxH(x,y,i+3)*T),py=Math.floor(kxH(x,y,i+11)*T);c.fillStyle=i%2?'rgba(0,0,0,.22)':'rgba(120,120,140,.14)';c.fillRect(X+px,Y+py,1,1)}
    // masonry seams: plates two tiles wide, each course shifted
    c.fillStyle='rgba(8,8,14,.75)';c.fillRect(X,Y+T-1,T,1);if(((x+(y%2))%2)===0)c.fillRect(X,Y,1,T);
    c.fillStyle='rgba(110,110,130,.18)';c.fillRect(X,Y,T,1);
    if(k===2){const pl=kxReady()&&KXA.plates[kxH(x,y,41)<.5?0:1];if(pl){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(X+1,Y+2,T,T);c.drawImage(pl,X,Y)}else{c.fillStyle='rgba(150,150,170,.35)';c.fillRect(X,Y,T,2);c.fillRect(X,Y,2,T);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(X,Y+T-4,T,4);c.fillRect(X+T-2,Y,2,T)}}}
  // bronze bands: every sixth course, carved
  for(let y=2;y<h;y+=6)for(let x=0;x<w;x++){if(!C[y][x])continue;const X=x*T,Y=y*T+3;
    if(kxReady()&&KXA.bronze){const b=KXA.bronze,sx=(x*T)%(b.width-T);c.drawImage(b,sx,0,T,b.height,X,Y-1,T,b.height);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(X,Y-1+b.height,T,2);continue}
    c.fillStyle='#7a5628';c.fillRect(X,Y,T,10);c.fillStyle='#c79a52';c.fillRect(X,Y,T,2);c.fillStyle='#4a3014';c.fillRect(X,Y+8,T,2);
    c.fillStyle='#5a3c1a';for(let i=0;i<4;i++){c.fillRect(X+i*4+1,Y+3+(i%2),2,1);c.fillRect(X+i*4+1,Y+6-(i%2),2,1)}
    c.fillStyle='#e0bc78';c.fillRect(X+((x*5)%13),Y+1,2,1)}
  // violet light in the cracks: more of it the higher you are
  c.lineCap='round';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(C[y][x]!==1||kxH(x,y,77)>.10+n*.018)continue;
    let px=x*T+3+kxH(x,y,5)*10,py=y*T+2+kxH(x,y,6)*4;const pts=[[px,py]];
    for(let i=0;i<4;i++){px+=(kxH(x,y,20+i)-.5)*9;py+=3+kxH(x,y,30+i)*3;pts.push([px,py])}
    const ok=pts.every(p=>at(Math.floor(p[0]/T),Math.floor(p[1]/T)));if(!ok)continue;
    const a=[.55,.8,1][(f+Math.floor(kxH(x,y,9)*3))%3];
    if(kxReady()&&KXA.cracks.length===4){if(kxH(x,y,78)>.45||!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1)||!at(x-1,y-1)||!at(x+1,y+1)||!at(x+1,y-1)||!at(x-1,y+1)||(y%6===2)||((y+1)%6===2)||((y-1)%6===2))continue;const im=KXA.cracks[Math.floor(kxH(x,y,79)*4)];c.globalAlpha=.55+.45*a;c.drawImage(im,x*T+8-(im.width>>1),y*T+8-(im.height>>1));c.globalAlpha=1;continue}
    for(const [lw,col] of [[4,'rgba(120,50,200,'+(.22*a)+')'],[2,'rgba(170,100,255,'+(.5*a)+')'],[1,'rgba(232,200,255,'+(.9*a)+')']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))c.lineTo(p[0],p[1]);c.stroke()}}
  // where stone meets sky: a moonlit rim on the left and on top, shadow on the right, a dark underside
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!C[y][x])continue;const X=x*T,Y=y*T;
    if(!at(x,y-1)){c.fillStyle='#8f8fa6';c.fillRect(X,Y,T,1);c.fillStyle='rgba(150,150,175,.4)';c.fillRect(X,Y+1,T,2)}
    if(!at(x-1,y)){c.fillStyle='#7c7c94';c.fillRect(X,Y,1,T);c.fillStyle='rgba(140,140,165,.3)';c.fillRect(X+1,Y,2,T)}
    if(!at(x+1,y)){c.fillStyle='#07070c';c.fillRect(X+T-1,Y,1,T);c.fillStyle='rgba(0,0,0,.45)';c.fillRect(X+T-4,Y,3,T)}
    if(!at(x,y+1)){c.fillStyle='#07070c';c.fillRect(X,Y+T-2,T,2);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(X,Y+T-6,T,4)}}
  return cv}
/* the sky behind: cut once from the crown backdrop (its rings in the cloud, and the strip of city and mountains under them) */
function kxArt(){if(KX.city||typeof PBGI==='undefined')return;const im=PBGI.tw_crown;if(!im||!im.complete||!im.naturalWidth)return;
  const cut=(sy,sh,f0,f1)=>{const [cv,c]=mk(400,sh);c.drawImage(im,0,sy,400,sh,0,0,400,sh);c.globalCompositeOperation='destination-in';
    const g=c.createLinearGradient(0,0,0,sh);g.addColorStop(0,'rgba(0,0,0,'+(f0?0:1)+')');g.addColorStop(f0||.01,'#000');g.addColorStop(1-(f1||.01),'#000');g.addColorStop(1,'rgba(0,0,0,'+(f1?0:1)+')');
    c.fillStyle=g;c.fillRect(0,0,400,sh);return cv};
  KX.crown=cut(0,104,0,.35);KX.city=cut(92,84,.3,.2)}
const KX_SKY=[['#221a3c','#120e22'],['#1e1838','#0f0c1e'],['#1a1534','#0c0a1a'],['#191232','#0a0816'],['#1c1238','#090614']];
function kxSky(c,x,y,w){const n=KX.n,fr=M?1-P.fy/(M.h-1):0,cols=KX_SKY[n-1]||KX_SKY[0];kxArt();
  const g=c.createLinearGradient(0,y,0,y+LH);g.addColorStop(0,cols[1]);g.addColorStop(1,cols[0]);c.fillStyle=g;c.fillRect(x,y,w,LH);
  for(let i=0;i<46;i++){const sx=kxH(i,n,1)*w,sy=kxH(i,n,2)*LH*(n>=4?1:.7),tw=(frame+i*37)%190<12?.3:1;c.fillStyle='rgba(235,230,255,'+(.25+.6*kxH(i,n,3))*tw+')';c.fillRect(x+Math.floor(sx),y+Math.floor(sy),1,1)}
  const off=Math.round((w-400)/2);
  if(KX.crown&&n>=3){const k=n===3?.35:n===4?.7:1;c.globalAlpha=k;c.drawImage(KX.crown,x+off,y-Math.round((1-fr)*(n===5?14:30)));c.globalAlpha=1}
  if(KX.city&&n<=4){const cy=y+[78,112,142,176][n-1]+Math.round(fr*46);if(cy<y+LH){c.drawImage(KX.city,x+off,cy);c.fillStyle='rgba(8,6,16,.94)';if(cy+84<y+LH)c.fillRect(x,cy+84,w,y+LH-cy-84);
    const hz=c.createLinearGradient(0,cy+50,0,cy+90);hz.addColorStop(0,'rgba(8,6,16,0)');hz.addColorStop(1,'rgba(8,6,16,.94)');c.fillStyle=hz;c.fillRect(x,cy+50,w,40)}}
  if(n>=4)for(let i=0;i<7;i++){const cxp=((kxH(i,9,n)*w*1.6+frame*.05*(1+i%3))%(w+160))-80,cyp=LH-20-kxH(i,8,n)*(n===5?70:30)+fr*20;c.fillStyle='rgba(120,100,160,.10)';c.beginPath();c.ellipse(x+cxp,y+cyp,60+i*9,11+i*2,0,0,6.3);c.fill()}}
/* stones the tower shakes loose: one per chosen column, falling the length of it (past the gaps between the coils too); never down a column with a neck in it, so there is always somewhere to step */
function kxHazards(){const w=M.w,h=M.h,C=KX.cell,cols=[];const st=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&M.rows[y][x]==='_';
  for(let x=0;x<w;x++){let y0=-1,y1=-1,ok=true,n=0;
    for(let y=0;y<Math.min(h,36);y++){if(C[y][x]&&y0<0)y0=y;if(!st(x,y))continue;y1=y;n++;if(!st(x-1,y)&&!st(x+1,y))ok=false}   // never down a neck: there is nowhere to step
    if(ok&&n>=5&&y1-y0>=8)cols.push({x,y0,y1})}
  cols.sort((a,b)=>kxH(a.x,a.y0,KX.n)-kxH(b.x,b.y0,KX.n));const out=[];
  for(const r of cols){if(out.some(o=>Math.abs(o.x-r.x)<2))continue;
    out.push({x:r.x,y0:r.y0,y1:r.y1,per:Math.round((r.y1-r.y0+3)*(15-KX.n)),ph:Math.floor(kxH(r.x,r.y1,5)*900)});if(out.length>=4+KX.n)break}
  return out}
const kxHzY=o=>o.y0-1.5+((KX.t+o.ph)%o.per)/o.per*(o.y1-o.y0+3);
function kxHit(){KX.inv=80;KX.flash=14;KX.burst=[P.x,P.y,16];S.hp=Math.max(1,S.hp-2);sfx('bad');
  let ty=P.y;for(let k=0;k<2;k++){const ny=ty+1;if(ny<M.h&&WALK.has(grid[ny][P.x])&&!ents.some(e=>e.x===P.x&&e.y===ny&&!(e.flag&&S.flags[e.flag])))ty=ny;else break}
  if(ty!==P.y){P.ox=P.x;P.oy=P.y;P.y=ty;P.t=0;P.moving=true;P.spd=.2}
  if(!S.flags.kx_stone){S.flags.kx_stone=1;persist();say([N('Una piedra suelta te da de lleno y te baja dos pasos. La torre se sacude y las suelta: cuando veas venir una, hazte a un lado.','A loose stone hits you squarely and knocks you two steps down. The tower shakes and lets them go: when you see one coming, step aside.')])}}
function kxDrawStone(c,X,Y,o){const r=(KX.t*.21+o.ph)%6.283;
  if(kxReady()&&KXA.stones.length===4){c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(X+8,Y+15,7,2.5,0,0,6.3);c.fill();for(let i=1;i<4;i++){c.fillStyle='rgba(170,120,240,'+(.2-.05*i)+')';c.fillRect(X+5+((i*5+o.ph)%5),Y-2-i*5,2,3)}
    if(o.x%2){const im=KXA.ring;c.save();c.translate(X+8,Y+7);c.rotate(r*.6);c.drawImage(im,-(im.width>>1),-(im.height>>1));c.restore()}else{const im=KXA.stones[Math.floor(KX.t/7+o.ph)%4];c.drawImage(im,X+8-(im.width>>1),Y+8-(im.height>>1))}return}
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X+8,Y+14,6,2.5,0,0,6.3);c.fill();
  for(let i=1;i<4;i++){c.fillStyle='rgba(150,110,220,'+(.16-.04*i)+')';c.fillRect(X+5+((i*5+o.ph)%5),Y-i*5,2,3)}
  c.save();c.translate(X+8,Y+8);c.rotate(r);c.fillStyle='#34343e';c.beginPath();c.moveTo(-6,-3);c.lineTo(-2,-7);c.lineTo(5,-5);c.lineTo(7,1);c.lineTo(3,6);c.lineTo(-4,6);c.closePath();c.fill();
  c.strokeStyle='#0a0a10';c.lineWidth=1;c.stroke();c.fillStyle='#55556a';c.fillRect(-4,-5,5,2);
  c.strokeStyle='rgba(200,150,255,.95)';c.beginPath();c.moveTo(-3,-1);c.lineTo(0,1);c.lineTo(-1,4);c.stroke();c.restore()}
{const _bl=buildLayers;buildLayers=function(){_bl.apply(this,arguments);if(!M||!M.climb){KX.n=0;return}
  KX.n=M.climb;KX.cell=kxCells();KX.body=[0,1,2].map(kxPaintBody);KX.scr=[0,1,2].map(()=>mk(M.w*T,M.h*T));LAYERS=KX.scr.map(s=>s[0]);KX.hz=kxHazards();KX.inv=40;KX.flash=0}}
{const _rm=renderMap;renderMap=function(){
  if(!M||!M.climb||!KX.n||!KX.body)return _rm.apply(this,arguments);
  const mw=M.w*T,mh=M.h*T;let cx=Math.round(P.fx*T+8-LW/2),cy=Math.round(P.fy*T+8-VH/2);
  cx=mw<=LW?-Math.floor((LW-mw)/2):Math.max(0,Math.min(mw-LW,cx));cy=mh<=VH?-Math.floor((VH-mh)/2):Math.max(0,Math.min(mh-VH,cy));
  const wf=Math.floor(frame/18)%3,s=KX.scr[wf][1],vx=Math.max(0,cx),vw=Math.min(mw-vx,LW);
  s.clearRect(vx,cy,vw,LH);kxSky(s,vx,cy,vw);s.drawImage(KX.body[wf],vx,cy,vw,LH,vx,cy,vw,LH);
  const free=mode==='map'&&!active;if(free){KX.t++;if(KX.inv>0)KX.inv--}
  const r=_rm.apply(this,arguments),c=lx;
  if(cx<0){kxSky(c,0,0,-cx);kxSky(c,LW+cx,0,-cx)}                                               // a screen wider than the tower: sky to both sides
  for(const o of KX.hz){const y=kxHzY(o);if(y<o.y0-.6||y>o.y1+.8)continue;const X=o.x*T-cx,Y=Math.round(y*T)-cy+VY;
    if(X>-T&&X<LW&&Y>-T&&Y<LH)kxDrawStone(c,X,Y,o);
    if(free&&KX.inv<=0&&Math.abs(P.fx-o.x)<.55&&Math.abs(P.fy-y)<.6&&KX.cell[Math.max(0,Math.min(M.h-1,Math.round(y)))][o.x]===1)kxHit()}
  if(KX.burst&&KX.burst[2]>0){const q=KX.burst;q[2]--;if(kxReady()&&KXA.burst){const im=KXA.burst;c.globalAlpha=Math.min(1,q[2]/8);c.drawImage(im,q[0]*T-cx+8-(im.width>>1),q[1]*T-cy+VY+4-(im.height>>1));c.globalAlpha=1}}
  if(KX.flash>0){KX.flash--;c.fillStyle='rgba(190,120,255,'+(KX.flash/14*.3)+')';c.fillRect(0,0,LW,LH)}
  return r}}
/* the first time on the body: what this place is */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(M&&M.climb){kxParts();if(kxHeroArt()&&KXA.herok[heroLook()])ents=ents.filter(e=>!/^kx_kuku/.test(e.id||''))}
  if(M&&M.climb&&F&&!F.kx_seen){F.kx_seen=1;persist();setTimeout(()=>{if(CUR===id&&!active)say([N('Están parados en el cuerpo de la torre. La piedra está tibia y late despacio, como algo dormido. Abajo, Santiago; arriba, muy arriba, los anillos de la corona.','You are standing on the body of the tower. The stone is warm and beats slowly, like something asleep. Below, Santiago; above, far above, the rings of the crown.'),
    L('Kuku','Pürayu. Wenu püle.','Subamos, los dos. Hacia arriba.','Let\'s climb, the two of us. Upward.')])},500)}
  return r}}
/* on the body the hero climbs: up and down by the climbing cycle, sideways hand over hand, clinging when still, torn loose when struck */
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr){const A=typeof M!=='undefined'&&M&&M.climb&&mode==='map'&&look===heroLook()&&kxHeroArt();
  if(!A)return _dc.apply(this,arguments);
  const side=dir==='left'||dir==='right',k=KX.inv>58&&KX.flash>=0&&KX.burst&&KX.burst[2]>0?10:!P.moving?8:side?4+(Math.floor(frame/6)%4):Math.floor(frame/6)%4,im=A[k];
  if(dir==='right'&&side){c.save();c.translate(x+8,0);c.scale(-1,1);c.drawImage(im,-(im.width>>1),y+17-im.height);c.restore()}else c.drawImage(im,x+8-(im.width>>1),y+17-im.height)}}
