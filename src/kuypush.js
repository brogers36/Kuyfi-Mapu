/* ============================================================
   Dec 23 (Brandon: painted art for the push stones). The grey block was the same square everywhere, even where the game calls it a log or a
   sack. Each place now has its own (src/kuypushart.js). Set down on its plate it keeps its look, with a green rim of light under it (the old
   one had a green mark). Only the drawing and the word for the thing change; the puzzles are the same.
   ============================================================ */
const KPI={};
(function(){for(const k in KPA){const im=new Image();im.onload=()=>{KPI[k]={im,w:KPA[k][1],h:KPA[k][2]}};im.src=KPA[k][0]}})();
const KP_AT={k_lil:'mount',k_wechun:'mount',kd2:'ice',kt2:'ash',kw1b:'fire',kp_fd2:'worn',kp_fd4:'worn',kp_fd5:'worn',kp_mawida:'log',kv_koypu:'gnaw',kw_pilwa:'sack'};
const kpThing=()=>KPI[KP_AT[CUR]];
for(const ch of 'BQ'){const t=TILEX[ch]=TILEX[ch]||{},_d=t.draw;t.draw=function(c,X,Y,x,y){const g=kpThing();
  if(!g){if(_d)return _d.apply(this,arguments);return c.drawImage(dynCanvas(ch,0),X,Y)}
  if(ch==='Q'){const a=.55+.2*Math.sin(frame/22);ell(c,X+8,Y+13,10,4.5,'rgba(130,230,110,'+(a*.45).toFixed(2)+')');ell(c,X+8,Y+13.5,9,3.6,'rgba(190,255,150,'+a.toFixed(2)+')')}
  else ell(c,X+8,Y+14.5,8.5,2.6,'rgba(0,0,0,.34)');
  c.drawImage(g.im,X+8-g.w/2,Y+16-g.h-(ch==='Q'?1:0),g.w,g.h)}}
/* what it is called when there is no room to pull it */
const KP_WORD={log:['Un tronco grueso.','A thick log.'],gnaw:['Un tronco roído.','A gnawed log.'],sack:['Un saco lleno de trigo.','A sack full of wheat.']};
{const _p=pullBlock;pullBlock=function(){const w=KP_WORD[KP_AT[CUR]];if(!w)return _p.apply(this,arguments);const _s=say;
  say=function(l,cb){const q=Array.isArray(l)?l[0]:l;if(q&&/^Un bloque de piedra\./.test(q.es||''))l=[N(q.es.replace('Un bloque de piedra.',w[0]),(q.en||'').replace('A stone block.',w[1]))];return _s.call(this,l,cb)};
  try{return _p.apply(this,arguments)}finally{say=_s}}}
