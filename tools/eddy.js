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
 mStart(MCHK.find(c=>c.m.includes('Remolino · Ellkachi')));await drain();st('start');
 await talk('ed_lof','ed_antu',null,'antu');st('after antu');
 await talk('ed_kelf','ed_dog1',/^Pu liwen umawtukey /,'dog');st('dog habit'+S.flags.ed_dog);
 const until=async(ph,m)=>{let n=0;while(rmPh()!==ph&&n++<4){if(!await rest()){await go('ed_lof');await rest()}}if(m)await go(m)};
 await go('ed_lof');do{await rest()}while(rmPh()!==0);st('new day');
 await go('ed_kelf');O('dog asleep '+rmDogSleeps());
 await talk('ed_kelf',e=>e.look==='ofisa',/^Rangiantü mew lefkey/,'sheep');st('sheep habit'+S.flags.ed_sheep);
 await talk('ed_leuf','ed_ox',null,'ox?');O('ox st '+(typeof RM_OX!=='undefined'?JSON.stringify(RM_OX):''));O(SAID.slice(-2).join(' || ').slice(0,500));
});
global.p=p;const src=require('fs').readFileSync(process.argv[2]||'/dev/null','utf8');if(src)await p.evaluate(src);
console.log('ERR',errs);await b.close()})()
