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
