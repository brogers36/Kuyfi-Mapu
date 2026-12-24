/* the eddy step by step: walks (path-finding on the live map), rests by the kütral, picks the right line */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{const t=m.text();if(t[0]==='§')console.log(t.slice(1))});
await p.goto('file:///home/claude/Kuyfi-Mapu/master/index.html');await p.waitForTimeout(5000);
await p.evaluate(async()=>{const O=s=>console.log('§'+s),W=ms=>new Promise(r=>setTimeout(r,ms));const Q=[];let want=null;window.SAID=[];
 say=(ls,cb)=>{SAID.push((Array.isArray(ls)?ls:[ls]).map(l=>(l.m||'')+' '+(l.es||'')).join(' / '));Q.push(()=>{for(const l of Array.isArray(ls)?ls:[ls])l&&l.fx&&l.fx();cb&&cb()})};
 choose=(q,o,cb)=>{if(B&&mode==='battle'){const a=o.find(x=>x.m==='Trawüafuiñ');if(a){O('   · Trawüafuiñ');Q.push(()=>cb(a.v))}return}let c=want&&o.find(x=>want.test(x.m||'')||want.test(String(x.v)));if(!c){O('   ? '+(q.es||q.m||'').slice(0,90)+' :: '+o.map(x=>x.m).join(' | '));c=o.find(x=>x.v==='x'||x.v==='no'||x.v===null)||o[0]}else O('   · '+c.m);Q.push(()=>cb(c.v))};
 const drain=async()=>{let i=0,n=0;while(i<8&&n++<4000){if(Q.length){i=0;Q.shift()();continue}if(B&&mode==='battle'){i=0;if(!B._w||performance.now()-B._w>3000){B._w=performance.now();B.en.forEach(e=>{e.hp=0;e.dead=true});B.qok=1;B.kyQok=1;victory()}await W(60);continue}if(mode!=='map'){i=0;await W(40);continue}i++;await W(25)}active=null};
 const path=(fx)=>{const k=(x,y)=>x+','+y,pv={[k(P.x,P.y)]:null},q=[[P.x,P.y]];while(q.length){const[x,y]=q.shift();if(fx(x,y)){return[x,y]}for(const[a,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+d;if(nx<0||ny<0||nx>=M.w||ny>=M.h||k(nx,ny)in pv||!walk(nx,ny)||ents.some(e=>e.x===nx&&e.y===ny&&(e.fixed||e.still)))continue;pv[k(nx,ny)]=1;q.push([nx,ny])}}return null};
 const go=async(m)=>{for(let n=0;n<4&&CUR!==m;n++){const t=CUR==='ed_lof'?m:'ed_lof';const E=Object.entries(M.edges).find(([d,e])=>e.to===t);const d=E[0];const r=path((x,y)=>d==='left'?x===0:d==='right'?x===M.w-1:d==='up'?y===0:y===M.h-1);if(!r){O('  !! no way out of '+CUR+' to '+t);return false}loadMap(t,E[1].x,E[1].y);await drain()}return true};
 const talk=async(m,f,w,lab)=>{if(!await go(m))return false;const e=typeof f==='string'?ents.find(e=>e.id===f):ents.find(f);if(!e){O('  !! '+lab+' not here');return false}const r=path((x,y)=>Math.abs(x-e.x)+Math.abs(y-e.y)===1);if(!r){O('  !! no way to '+lab);return false}P.x=P.fx=r[0];P.y=P.fy=r[1];const dx=e.x-r[0],dy=e.y-r[1];P.dir=dx>0?'right':dx<0?'left':dy>0?'down':'up';want=w;if(e.kind==='enemy'){grace=0;engage(e)}else interact();await drain();want=null;return true};
 const st=l=>{const g=guideTarget();questLines();O(l+' · '+CUR+' '+RM_PH[rmPh()][0]+' loop '+rmLoop()+' → '+g.map+': '+g.es+'  [arrows here: '+ents.filter(e=>e.id&&kyMainMarked(e.id)).map(e=>e.id)+'] ['+QL[0].t+']')};
 const rest=async()=>{for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='F'){const r=path((a,d)=>Math.abs(a-x)+Math.abs(d-y)===1);if(!r)continue;P.x=P.fx=r[0];P.y=P.fy=r[1];const dx=x-r[0],dy=y-r[1];P.dir=dx>0?'right':dx<0?'left':dy>0?'down':'up';want=/Amulepe ti antü/;interact();await drain();want=null;return true}return false};
 window.TX={O,W,drain,go,talk,st,rest,path};
 kfOverlay=(k,cb)=>{O('   overlay '+k);Q.push(()=>cb({hits:0}))};
 const bad={};choose=(q,o,cb)=>{if(B&&mode==='battle')return;const k=o.map(x=>x.m).sort().join('|');bad[k]=bad[k]||{};let c=o.find(x=>!bad[k][x.m]&&x.v!=='x'&&x.v!==null&&x.v!==0)||o[0];bad[k][c.m]=1;O('   ? '+((q&&(q.es||q.m))||q||'').toString().slice(0,80)+' → '+c.m);Q.push(()=>cb(c.v))};
 mStart(MCHK.find(c=>c.m==='Kuyfi · Final 4 · la superficie'));await W(2500);await drain();O('at '+CUR+' '+P.x+','+P.y);
 for(let n=1;n<=5;n++){if(CUR!=='kx'+n){O('!! expected kx'+n+' at '+CUR);break}
  O('kx'+n+' from '+P.x+','+P.y+' guide '+JSON.stringify(guideTarget()&&guideTarget().es));
  for(let r=0;r<14&&CUR==='kx'+n&&!S.flags.ky_done;r++){
   const goTo=(x,y,lab)=>{const a=path((a,b)=>Math.abs(a-x)+Math.abs(b-y)===1);if(!a)return false;P.x=P.fx=a[0];P.y=P.fy=a[1];const dx=x-a[0],dy=y-a[1];P.dir=dx>0?'right':dx<0?'left':dy>0?'down':'up';return true};
   let did=0;const b=ents.filter(e=>e.kind==='enemy'&&e.boss&&!(e.flag&&S.flags[e.flag])).find(e=>goTo(e.x,e.y));if(b){O('  boss '+b.party+' at '+b.x+','+b.y);grace=0;engage(b);await drain();did=1;continue}
   for(let y=0;y<M.h&&!did;y++)for(let x=0;x<M.w&&!did;x++)if('Kk*'.includes(grid[y][x])&&!S.flags['t:'+CUR+':'+x+','+y]&&goTo(x,y)){O('  ring '+x+','+y);interact();await drain();did=1}
   if(did)continue;
   const E=M.edges.up,t=path((x,y)=>y===0);if(E&&t&&(!E.req||S.flags[E.req])){O('  up → '+E.to);loadMap(E.to,E.x,E.y);await W(800);await drain();break}
   const o=ents.find(e=>e.kind==='npc'&&!e._t&&goTo(e.x,e.y));if(o){o._t=1;O('  talk '+o.id);interact();await drain();continue}
   const top=path((x,y)=>y<=1)||path((x,y)=>y<=(E?1:4));if(top){O('  walk to '+top);P.x=P.fx=top[0];P.y=P.fy=top[1];try{stepOn&&stepOn(...top)}catch(e){}await W(500);await drain()}
   O('  stuck? enemies '+ents.filter(e=>e.kind==='enemy').map(e=>e.id+':'+e.party+'@'+e.x+','+e.y+' '+(e.flag||'')+(e.req||'')).join(' ; ')+' grid '+grid.map(r=>r.join('')).join('/').slice(0,300));break}
 }
 await W(3000);await drain();O('END '+CUR+' done '+S.flags.ky_done+' cleared '+S.flags.ky_cleared+' guide '+JSON.stringify(guideTarget()));O(SAID.slice(-4).join(' || ').slice(0,900));
});
global.p=p;const src=require('fs').readFileSync(process.argv[2]||'/dev/null','utf8');if(src)await p.evaluate(src);
console.log('ERR',errs);await b.close()})()
