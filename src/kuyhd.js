/* ============================================================
   KUYFI MAPU · THE OVERWORLD AT TWICE THE DETAIL (Dec 13)
   Brandon: "sharpen/polish up the look of all sprites in the overworld". The overworld frame is drawn at 2x (setHD in
   src/core1.js), so art with twice the detail can be shown at the same size and place:
   1) People. Each look's walk sheet at 2x (KYOW, src/kuyowart.js, from Gemini's ow_<look> sheets: down / left / up,
      four frames each, tools/kuyfi_ow.py) when it exists. Until then, standing still, the 2x cutscene body that every
      NPC already has (GEMI.cc, 36 x 64, the same drawing); walking, the classic frames, so a walk never mixes
      the two. The hero and Liwen, who are nearly always walking, wait for their walk sheets. Seated people, Liwen and Nawel keep their own sprites.
   2) Wekufü wandering the map: built from their battle art at twice the scale instead of shrunk to a tile and a half.
   Same position, same height, same shadow as the classic sprites; only the detail changes.
   ============================================================ */
let DCMV=null;   // set by the map renderer around drawChar: is this person walking (render.js)
const KYOWI={};
function kyOwFrames(look){if(typeof KYOW==='undefined'||!KYOW[look])return null;let q=KYOWI[look];
  if(!q){q=KYOWI[look]={};for(const d in KYOW[look])q[d]=KYOW[look][d].map(u=>{const i=new Image();i.src=u;return i})}
  for(const d in q)if(!q[d].every(i=>i.complete&&i.naturalWidth>0))return null;return q}
function hdChar(look,dir,fr){
  const d=dir==='right'?'left':(dir||'down'),flip=dir==='right',moving=DCMV==null?!!fr:DCMV;
  // Liwen is the heroine the player did not choose, re-dyed teal (kuyworld.js): her 2x art is that heroine's, dyed the same way
  const lw=look==='liwen',src=lw?(heroLook()==='ayelen'?'millaray':'ayelen'):look,dye=(im,k)=>!lw?im:(CCACHE['HDL'+src+k]||(CCACHE['HDL'+src+k]=kyDye(gemCv(im,false,im.naturalWidth||im.width,im.naturalHeight||im.height))));
  const W=kyOwFrames(src);
  if(W&&W[d]){const i=[0,1,0,2][fr%4]===0?0:fr%4,j=moving?i:0,im=W[d][j];return im?{im:dye(im,'w'+d+j),flip}:null}
  if(moving||!(typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY))return null;
  if(look===heroLook()||lw)return null;   // the hero and Liwen walk nearly all the time: they wait for their walk sheets, so they never switch detail on every stop
  const q=GEMI.cc&&GEMI.cc[src],im=q&&q[d];return im&&im.complete&&im.naturalWidth?{im:dye(im,'c'+d),flip}:null}
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr,seated){
  if(c!==lx||HDK<2||seated||!CT)return _dc.apply(this,arguments);
  const h=hdChar(look,dir,fr|0);if(!h)return _dc.apply(this,arguments);
  const iw=h.im.naturalWidth||h.im.width,ih=h.im.naturalHeight||h.im.height,w=iw/2,hh=ih/2,X=Math.round((x+8-w/2)*2)/2,Y=y+16-hh;
  ell(c,x+9,y+15,7,2.4,'rgba(0,10,20,.3)');
  const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
  if(h.flip){c.save();c.translate(X+w,Y);c.scale(-1,1);c.drawImage(h.im,0,0,w,hh);c.restore()}else c.drawImage(h.im,X,Y,w,hh);
  c.imageSmoothingEnabled=sm}}
/* the wekufü on the map: the same box as the classic sprite (gemini.js _gEC2, size 16), drawn at twice its pixels */
function enemyCanvasHD(t,fr){
  if(!(typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY))return null;const im=GEMI.en&&GEMI.en[t];if(!im||!im.width)return null;
  const key='HDE'+t+'_'+fr;if(ECACHE[key])return ECACHE[key];
  const s=GEMD.sz[t]||{cw:im.width+6},sc=owScale(t,im),w=Math.round(im.width*sc),h=Math.round(im.height*sc),cw=Math.max(Math.round(s.cw*sc),w+4),ch=h+3+Math.round(3*sc);
  const K=2,[cv,c]=mk(cw*K,ch*K),W2=w*K,H2=h*K,k=W2/im.width;
  c.imageSmoothingEnabled=k<.9;if(k<.9)c.imageSmoothingQuality='high';   // shrinking a lot: averaged; near 1:1 or growing: the art's own pixels
  c.drawImage(im,Math.round((cw*K-W2)/2),ch*K-H2-(fr?K:0)-Math.round(3*sc)*K,W2,H2);
  if(k<.9){const d=c.getImageData(0,0,cv.width,cv.height),a=d.data;for(let p=3;p<a.length;p+=4)a[p]=a[p]>110?255:0;c.putImageData(d,0,0)}   // crisp edges, no soft halo
  return ECACHE[key]=cv}

/* ============================================================
   THE LANDSCAPE AT 2x: PILOT IN THE LOF (Dec 13)
   Brandon: the people are now more polished than the landscape. Pilot on one map (HDLAND):
   1) The ground (and everything baked into it: fences, walls, field patches) is enlarged with Scale2x, a pixel-art
      2x that adds a step to every diagonal edge, so shorelines, paths and patches come out rounder instead of in big
      stairs; flat colour, dithers and textures stay exactly as they are.
   2) The objects (trees, rukas, rocks, the loom, the pot, the doorway): Gemini's 2x drawings when they are in
      (KYLAND, src/kuyland.js, from art/kuyfi/land_<name>.png), otherwise the classic drawing through Scale2x.
   Same places and sizes as before; only the density of pixels changes. ============================================================ */
const HDLAND=new Set(['k_lof']);   // the pilot; since the roll-out (Dec 13) every map is on unless HDLAND_OFF says otherwise
let HDLAND_ALL=true;const HDLAND_OFF=new Set();
function hdLandOn(){return HDK>1&&typeof M!=='undefined'&&M&&!M.climb&&!HDLAND_OFF.has(CUR)&&(HDLAND_ALL||HDLAND.has(CUR))}   // the tower climb draws its own ground
function sc2xCv(src){const w=src.width,h=src.height;if(!w||!h)return src;const [a,ac]=mk(w,h);ac.drawImage(src,0,0);
  const s=ac.getImageData(0,0,w,h).data,[o,oc]=mk(w*2,h*2),od=oc.createImageData(w*2,h*2),d=od.data;
  const px=(x,y)=>{x=x<0?0:x>=w?w-1:x;y=y<0?0:y>=h?h-1:y;return (y*w+x)*4},eq=(i,j)=>s[i]===s[j]&&s[i+1]===s[j+1]&&s[i+2]===s[j+2]&&s[i+3]===s[j+3];
  const put=(X,Y,i)=>{const q=(Y*w*2+X)*4;d[q]=s[i];d[q+1]=s[i+1];d[q+2]=s[i+2];d[q+3]=s[i+3]};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const E=px(x,y),B=px(x,y-1),D=px(x-1,y),F=px(x+1,y),H=px(x,y+1);let e0=E,e1=E,e2=E,e3=E;
    if(!eq(B,H)&&!eq(D,F)){if(eq(D,B))e0=D;if(eq(B,F))e1=F;if(eq(D,H))e2=D;if(eq(H,F))e3=F}
    put(2*x,2*y,e0);put(2*x+1,2*y,e1);put(2*x,2*y+1,e2);put(2*x+1,2*y+1,e3)}
  oc.putImageData(od,0,0);return o}
let HDG=null;   // {L: the LAYERS array it was made from, c: [2x canvases]}
function hdGround(wf){if(!hdLandOn()||!LAYERS||!LAYERS[wf])return null;if(!HDG||HDG.L!==LAYERS)HDG={L:LAYERS,c:[]};return HDG.c[wf]||(HDG.c[wf]=sc2xCv(LAYERS[wf]))}
/* which object a classic canvas is, so Gemini's 2x drawing can stand in for it */
{const _t=treeCanvas;treeCanvas=function(v,style){const cv=_t.apply(this,arguments);if(cv&&!cv._lk)cv._lk='tree_'+(style||'lafken')+'_'+v;return cv}}
{const _r=rockCanvas;rockCanvas=function(v){const cv=_r.apply(this,arguments);if(cv&&!cv._lk)cv._lk='rock_'+v;return cv}}
{const _k=kulonCanvas;kulonCanvas=function(v){const cv=_k.apply(this,arguments);if(cv&&!cv._lk)cv._lk='kulon_'+v;return cv}}
{const _p=pickCanvas;pickCanvas=function(style,v){const cv=_p.apply(this,arguments);if(cv&&!cv._lk)cv._lk='pick_'+style+'_'+v;return cv}}
{const _b=boardCanvas;boardCanvas=function(){const cv=_b.apply(this,arguments);if(cv&&!cv._lk)cv._lk='board';return cv}}
{const _k=rukaCanvas;rukaCanvas=function(bw,bh){const r=_k.apply(this,arguments);if(r&&r.cvs&&!r.cvs._lk)r.cvs._lk='ruka_'+bw+'x'+bh;return r}}
const HDP=new WeakMap(),KYLANDI={};
function kyLandIm(k){if(typeof KYLAND==='undefined'||!k||!KYLAND[k])return null;let i=KYLANDI[k];if(!i){i=KYLANDI[k]=new Image();i.src=KYLAND[k]}return i.complete&&i.naturalWidth?i:null}
/* the lit doorway of a ruka you can enter, drawn at the fine size: the same firelight, banded more finely, the same frame and woven trim */
function doorway2x(f){const k='dw2x'+f;if(PCACHE[k])return PCACHE[k];const [cv,c]=mk(20,26),id=c.createImageData(20,26),dd=id.data;
  const C=['#ffe9a8','#f8c060','#c07828','#5a3014'].map(hexRGB),put=(u,v,col)=>{const i=(v*20+u)*4;dd[i]=col[0];dd[i+1]=col[1];dd[i+2]=col[2];dd[i+3]=255};
  for(let v=0;v<24;v++)for(let u=0;u<20;u++){const X=(u+.5)/2,Y=(v+.5)/2;
    if(X<1||X>=9){put(u,v,hexRGB('#3a2410'));continue}
    const d=Math.abs(X-5)/4+(12-Y)/14,t=(BAYER[v&3][u&3]+.5)/16*.12,band=d+t-.06<.55?0:d+t-.06<.8?1:d+t-.06<1.05?2:3;put(u,v,C[band])}
  for(let v=2;v<22;v++)if(((v>>1)&1)){put(2,v,hexRGB('#8a2a2a'));put(17,v,hexRGB('#1a1a3a'))}
  c.putImageData(id,0,0);if(f){c.fillStyle='#fff4cc';c.fillRect(8,4,4,14)}return PCACHE[k]=cv}
{const _d=doorwayCanvas;doorwayCanvas=function(f){const cv=_d.apply(this,arguments);if(cv&&!cv._hd2)cv._hd2=()=>doorway2x(f?1:0);return cv}}
function hdProp(cv,lk){if(!cv||!hdLandOn())return null;if(cv._hd2)return cv._hd2();const k=lk||cv._lk,g=(k&&M.region&&kyLandIm(k+'@'+M.region))||kyLandIm(k);if(g)return g;let q=HDP.get(cv);if(!q){q=sc2xCv(cv);HDP.set(cv,q)}return q}

/* the ground itself at 2x (replaces the Scale2x of the pilot's first pass): gpix is evaluated on the fine grid (GS=2,
   src/mapstate.js), so edges, curves, dithers and grain come out at the fine size; the walls and fences baked into the
   ground (drawGroundStatics) go through Scale2x; the ragged borders between snow, path and grass are redone at the fine size */
function hdSoften(cv,K){
  if(!M||M.interior||M.dungeon||M.under||M.region==='santiago'||/^cave/.test(M.bg||''))return;
  const mw=cv.width,mh=cv.height,T2=T*K,g=(x,y)=>(x<0||y<0||x>=M.w||y>=M.h)?null:GT[y][x];
  const c=cv.getContext('2d'),id=c.getImageData(0,0,mw,mh),d=id.data,s=new Uint8ClampedArray(d);
  const cp=(px,py,qx,qy)=>{if(px<0||py<0||px>=mw||py>=mh||qx<0||qy<0||qx>=mw||qy>=mh)return;const i=(py*mw+px)*4,j=(qy*mw+qx)*4;d[i]=s[j];d[i+1]=s[j+1];d[i+2]=s[j+2]};
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const a=g(x,y);if(!SOFTG.has(a))continue;const X=x*T2,Y=y*T2;
    const b=g(x+1,y);if(SOFTG.has(b)&&b!==a)for(let k=0;k<T2;k++){const h=.55*h2(x*T2+T2,y*T2+(k>>1),61)+.45*vnoise(k,y*T2,5,67),n=Math.round(Math.max(0,h*3.6-.6)*K),into=vnoise(k,x*T2+y*91,9,62)<.5;
      for(let q=0;q<n;q++)into?cp(X+T2-1-q,Y+k,X+T2+7*K-q,Y+k):cp(X+T2+q,Y+k,X+T2-8*K+q,Y+k)}
    const u=g(x,y+1);if(SOFTG.has(u)&&u!==a)for(let k=0;k<T2;k++){const h=.55*h2(x*T2+(k>>1),y*T2+T2,63)+.45*vnoise(k,x*T2,5,68),n=Math.round(Math.max(0,h*3.6-.6)*K),into=vnoise(k,y*T2+x*91,9,64)<.5;
      for(let q=0;q<n;q++)into?cp(X+k,Y+T2-1-q,X+k,Y+T2+7*K-q):cp(X+k,Y+T2+q,X+k,Y+T2-8*K+q)}
    for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=g(x+sx,y),ny=g(x,y+sy);if(!SOFTG.has(nx)||nx===a||ny!==nx)continue;
      const r=(4+Math.floor(h2(x+sx,y+sy,65)*3))*K,ox=sx>0?X+T2-r:X+r-1,oy=sy>0?Y+T2-r:Y+r-1;
      for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=ox+sx*i,py=oy+sy*j;if(i*i+j*j<=(r-1)*(r-1)+h2(px,py,66)*4*K)continue;cp(px,py,px+sx*8*K,py)}}}
  c.putImageData(id,0,0)}
/* built a few rows at a time (about 6 ms per frame), so entering a map never stalls: the classic ground is shown until the
   2x one is finished, a fraction of a second later (the slowest map, with water, takes about half a second in all) */
function* hdGroundJob(){
  const mw=M.w*T,mh=M.h*T,W2=mw*2,H2=mh*2,out=[];const [sc,sx]=mk(mw,mh);drawGroundStatics(sx);const st=sc2xCv(sc);let base=null;
  for(let f=0;f<3;f++){const [cvs,c]=mk(W2,H2),id=c.createImageData(W2,H2),d=id.data;
    if(!base){for(let v=0;v<H2;v++){GS=2;try{const gy=v/2-.25;for(let u=0;u<W2;u++){const col=gpix(u/2-.25,gy,0),i=(v*W2+u)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}}finally{GS=1}if(v%4===3)yield}base=new Uint8ClampedArray(d)}
    else{d.set(base);let any=false;for(let ty=0;ty<M.h;ty++){for(let tx=0;tx<M.w;tx++){if(GT[ty][tx]!=='~')continue;any=true;GS=2;
          try{for(let v=ty*32;v<ty*32+32;v++)for(let u=tx*32;u<tx*32+32;u++){const col=gpix(u/2-.25,v/2-.25,f),i=(v*W2+u)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2]}}finally{GS=1}}yield}
      if(!any){out.push(out[0]);continue}}
    c.putImageData(id,0,0);hdSoften(cvs,2);c.drawImage(st,0,0);out.push(cvs);yield}
  return out}
function hdBuildGround(){const g=hdGroundJob();let r;do r=g.next();while(!r.done);return r.value}
hdGround=function(wf){if(!hdLandOn()||!LAYERS||!LAYERS[wf])return null;
  if(!HDG||HDG.L!==LAYERS){HDG={L:LAYERS,c:null,ms:0,job:M.cyber?null:hdGroundJob()};if(M.cyber){const t0=performance.now();HDG.c=LAYERS.map(l=>sc2xCv(l));HDG.ms=Math.round(performance.now()-t0)}}   /* Santiago of the future: its ground is filtered after it is built (kuycyber.js), so it is enlarged as it is */
  if(!HDG.c&&HDG.job){const t0=performance.now();try{let r;do r=HDG.job.next();while(!r.done&&performance.now()-t0<6);HDG.ms+=performance.now()-t0;if(r.done){HDG.c=r.value;HDG.job=null;HDG.ms=Math.round(HDG.ms)}}catch(e){console.error(e);HDG.job=null;HDG.c=[]}}
  return HDG.c&&HDG.c[wf]||null};
