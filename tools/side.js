/* plays the side quests as a player finds them: follows every purple arrow; when none gives anything more, walks everywhere and touches everything on the
   surface. Shows which tasks start or move on without an arrow, and what is left. node tools/side.js "checkpoint name" rounds */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
p.on('console',m=>{const t=m.text();if(t.startsWith('§'))console.log(t.slice(1))});
await p.goto('file:///home/claude/Kuyfi-Mapu/master/index.html');await p.waitForTimeout(5000);
const start=process.argv[2]||'presente · rüpü',max=+(process.argv[3]||260);
await p.evaluate(async([start,max])=>{const O=s=>console.log('§'+s),W=ms=>new Promise(r=>setTimeout(r,ms));
 const Q=[],mem={},spoken=[];let lastK=null,lastV=null,why='';
 window.LOG=[];kfOverlay=function(k,cb){Q.push(()=>cb({hits:0}))};for(const k of ['renderMap','renderPalin'])try{eval(k+'=function(){}')}catch(e){}
 say=function(ls,cb){const t=(Array.isArray(ls)?ls:[ls]).map(l=>l&&((l.who?l.who+': ':'')+(l.m?l.m+' ':'')+(l.es||''))).join(' / ');spoken.push(t);Q.push(()=>{for(const l of Array.isArray(ls)?ls:[ls])try{l&&l.fx&&l.fx()}catch(e){O('  ERR fx '+e.message)}cb&&cb()})};
 choose=function(q,opts,cb,cancel){const k=JSON.stringify([typeof q==='string'?q:(q&&(q.m||'')+(q.es||'')),opts.map(o=>o.m).sort()]);const bad=mem[k]=mem[k]||{};let c=opts.filter(o=>!bad[o.m]&&!(o.v==='x'||o.v===null||o.v==='u'));if(!c.length){mem[k]={};c=opts.filter(o=>o.v!=='x'&&o.v!==null);if(!c.length)c=opts}
   if(B&&B.kyQ&&opts.some(o=>o.v===B.kyQ.a)){Q.push(()=>cb(B.kyQ.a));return}window.RP=window.RP||{};const rk=typeof q==='string'?q:k.replace(/^\["[^"]*"/,'');RP[rk]=(RP[rk]||0)+1;if(RP[rk]>9){const ex=opts.find(o=>o.v==='x'||o.v===null||/Pewkayal|Volver|Wüño/.test(o.m||''))||(cancel?{v:null}:null);if(ex&&RP[rk]<30){Q.push(()=>cb(ex.v));return}}const o=c[Math.floor(Math.random()*c.length)];lastK=k;lastV=o.m;(window.CH=window.CH||[]).push([k,o.m]);if(CH.length>60)CH.shift();Q.push(()=>cb(o.v))};
 const _tr=track;track=function(topic,ok){if(!ok&&lastK)mem[lastK][lastV]=1;return _tr.apply(this,arguments)};
 const drain=async()=>{window.RP={};let idle=0,n=0;while(idle<6&&n++<9000){if(n===3300)O('  drain '+n+' mode '+mode+' cur '+CUR+' said '+(spoken.slice(-1)[0]||'').slice(0,160)+' ch '+JSON.stringify((window.CH||[]).slice(-1)).slice(0,200));if(mode==='palin'){window.PN=(window.PN||0)+1;if(PN>6){PN=0;Q.length=0;mode='map';active=null;continue}}
   if(Q.length){idle=0;const f=Q.shift();try{f()}catch(e){O('  ERR in callback '+e.message)}continue}
   if(B&&mode==='battle'){idle=0;if(!B._w||performance.now()-B._w>4000){B._w=performance.now();try{B.en.forEach(e=>{e.hp=0;e.dead=true});S.hp=maxHP();B.qok=1;victory()}catch(e){O('  ERR victory '+e.message);B=null;mode='map'}}await W(40);continue}
   if(mode!=='map'){idle=0;await W(50);if((window.MS=(window.MS||0)+1)%240===0){O('  mode stays '+mode+' in '+CUR);mode='map';active=null}continue}
   if(document.getElementById('kytt')){idle=0;await W(60);continue}idle++;await W(25)}active=null};
 const okReq=(e,F)=>!e.req||F[e.req];
 /* everywhere you can walk now, without saving anything the loading does */
 const survey=(cheat)=>{const sv=JSON.stringify(S),at=[CUR,P.x,P.y],F0=JSON.parse(sv).flags,_s=say,_c=choose,_b=startBattle;say=()=>{};choose=()=>{};startBattle=()=>{};const C={},QQ=[at],seen=new Set();
  while(QQ.length){const [m,x,y,fr]=QQ.shift(),key=m+x+','+y;if(seen.has(key)||(C[m]&&C[m].bad))continue;seen.add(key);
   if(!C[m]){try{active=null;S=JSON.parse(sv);loadMap(m,x,y,true)}catch(e){C[m]={bad:1};continue}if(CUR!==m){C[m]={bad:1,jump:CUR};QQ.push([CUR,P.x,P.y,fr]);continue}C[m]={M,grid:grid.map(r=>r.slice()),ents:ents.map(e=>({id:e.id,kind:e.kind,x:e.x,y:e.y,fixed:e.fixed,boss:e.boss,mini:e.mini})),vis:{},fr}}
   if(m==='k_lelfun'&&!C[m].fx){C[m].fx=1;const T=F0.ky_rimu?{to:'kr_lof',x:32,y:7}:F0.ky_walung?{to:'kw_kellu',x:16,y:1}:null;if(T)C[m].M=Object.assign({},C[m].M,{edges:Object.assign({},C[m].M.edges,{down:T})})}const c=C[m],den=cheat&&(/_den$|\d[ab]?$|_deep$/.test(m)&&/^(kd|kt|kv|kf|kw|kr|kp_fd)/.test(m));const q=[[x,y]];c.vis[x+','+y]=1;
   while(q.length){const [a,d]=q.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=a+dx,ny=d+dy,k=nx+','+ny;if(c.vis[k])continue;const M_=c.M,dr=(M_.doors||{})[k];
     if(dr&&dr.to&&(okReq(dr,F0)||den)){QQ.push([dr.to,dr.x,dr.y,m]);continue}
     if(!c.grid[ny]||c.grid[ny][nx]==null){const dir=nx<0?'left':ny<0?'up':ny>=M_.h?'down':nx>=M_.w?'right':null,E=dir&&(M_.edges||{})[dir];if(E&&E.to&&okReq(E,F0))QQ.push([E.to,E.x!=null?E.x:nx,E.y!=null?E.y:ny,m]);continue}
     const ch=c.grid[ny][nx];if(ch==='S'&&M_.stairs&&M_.stairs.to&&(okReq(M_.stairs,F0)||den)){QQ.push([M_.stairs.to,M_.stairs.x,M_.stairs.y,m]);continue}
     if(den?ch==='#':(!WALK.has(ch)&&ch!=='B'))continue;if(c.ents.some(e=>e.fixed&&e.kind==='npc'&&e.x===nx&&e.y===ny))continue;c.vis[k]=1;q.push([nx,ny])}}}
  S=JSON.parse(sv);active=null;loadMap(at[0],at[1],at[2],true);S=JSON.parse(sv);say=_s;choose=_c;startBattle=_b;active=null;return C};
 const next=(c,x,y)=>[[0,1],[0,-1],[1,0],[-1,0]].map(([a,d])=>[x+a,y+d,a?(a>0?'left':'right'):(d>0?'up':'down')]).find(([a,d])=>c.vis[a+','+d]);
 const sig=()=>JSON.stringify([S.flags]).length+'|'+Object.keys(S.flags).filter(k=>!/^vm:|^seen|Hint|_hint/.test(k)).map(k=>k+S.flags[k]).join();
 const goAct=async(C,m,x,y,label)=>{const c=C[m];const s=next(c,x,y);if(window.TR)O('  go '+m+' '+x+','+y+' '+label+' s '+s);if(!s)return false;active=null;const path=[];let t=m;while(t&&t!==CUR&&path.length<60){path.unshift(t);t=C[t]&&C[t].fr}
   if(CUR!==m){for(const id of path){const v=Object.keys(C[id].vis)[0].split(',').map(Number);loadMap(id,v[0],v[1]);await drain();if(CUR!==id&&!path.includes(CUR)){return 'moved'}}}
   if(CUR!==m)return 'moved';P.x=P.fx=s[0];P.y=P.fy=s[1];P.dir=s[2];P.moving=false;try{onStep()}catch(e){}await drain();if(CUR!==m)return 'moved';
   const e=ents.find(e=>e.id&&e.id===label);if(e){e.wait=200;const pp=next({vis:Object.fromEntries(Object.keys(c.vis).map(k=>[k,1]))},e.x,e.y);if(pp){P.x=P.fx=pp[0];P.y=P.fy=pp[1];P.dir=pp[2]}}
   if(window.TR)O('  interact');try{interact()}catch(er){O('  ERR interact '+er.message)}if(window.TR)O('  back');await drain();return true};
 mStart(MCHK.find(c=>c.m.includes(start)));await drain();
 const F_=()=>S.flags,names={};let prevF={...S.flags};
 for(const id in MAPS)if(MAPS[id].era==='past'&&0)S.flags['vm:'+id]=1;
 const news=()=>{const o=[];for(const k in S.flags)if(S.flags[k]!==prevF[k]&&!/^vm:|^seen|^x:|Hint|_hint|^krdn/.test(k))o.push(k+'='+S.flags[k]);prevF={...S.flags};return o};
 const purple=C=>{const o=[];for(const m in C)if(!C[m].bad)for(const e of C[m].ents)if(e.id&&e.kind==='npc'&&KQS.has(e.id)&&kyMainMarked(e.id))o.push([m,e]);return o};
 const tr={},first={},gone={},how={};let phase=0,quiet=0;news();
 for(let r=0;r<max;r++){let C=survey(false);const pu=purple(C);if(window.GOLD)for(const m in C)if(!C[m].bad)for(const e of C[m].ents)if(e.id&&/shep|nanku/.test(e.id)&&kyMainMarked(e.id))pu.push([m,e]);const ids=new Set(pu.map(([m,e])=>e.id));for(const [m,e] of pu)if(!first[e.id]){first[e.id]=r;O('['+r+'] '+Math.round(performance.now()/1000)+'s  + '+m+':'+e.id)}
  for(const i in first)if(!ids.has(i)&&!gone[i]){gone[i]=r;O('['+r+']  - '+i+' (arrow gone'+(how.search?', after a search':'')+')')}
  how.search=0;let moved=false;
  for(const [m,e] of pu){const k=sig()+e.id;if((tr[k]=(tr[k]||0)+1)>2)continue;const b0=sig();const res=await goAct(C,m,e.x,e.y,e.id);if(res===false){O('     '+m+':'+e.id+' cannot be reached on foot');tr[k]=9;continue}await W(300);await drain();if(sig()!==b0){O('     '+m+':'+e.id+' → '+news().join(' ').slice(0,200)+'   «'+(spoken[spoken.length-1]||'').slice(0,110)+'»');moved=true;break}}
  if(moved)continue;
  /* no arrow gives anything more: walk everywhere, touch and step on everything */
  let hit=false;const CV=new Set(Object.values(KY_CAVES).flatMap(c=>c.maps));for(const m of Object.keys(C)){if(CV.has(m)||C[m].bad||MAPS[m].era!=='past'&&!/^(kz|ed)_/.test(m))continue;const c=C[m],cnt={};c.grid.forEach(r=>r.forEach(ch=>cnt[ch]=(cnt[ch]||0)+1));const T_=[];
    c.grid.forEach((r,y)=>r.forEach((ch,x)=>{if(cnt[ch]>8||/^[#SFU~]$/.test(ch))return;if(WALK.has(ch)){if(c.vis[x+','+y])T_.push([x,y,1,ch])}else if(next(c,x,y))T_.push([x,y,0,ch])}));
    for(const e of c.ents)if((e.kind==='npc'||e.kind==='animal')&&!/pal/.test(e.id||''))T_.push([e.x,e.y,0,e.id||'npc']);
    for(const [x,y,st,ch] of T_){const k='x'+m+x+','+y+(ch+phase);if(tr[k])continue;tr[k]=1;const b0=sig();
      if(st){if(CUR!==m){const v=Object.keys(c.vis)[0].split(',').map(Number);loadMap(m,v[0],v[1]);await drain();if(CUR!==m)break}P.x=P.fx=x;P.y=P.fy=y;P.moving=false;try{onStep()}catch(e){O('  ERR step '+e.message)}await drain()}else await goAct(C,m,x,y,ch);
      if(sig()!==b0){const n=news();O('     (search) '+m+' '+ch+' '+x+','+y+' → '+n.join(' ').slice(0,160)+'   «'+(spoken[spoken.length-1]||'').slice(0,90)+'»');how.search=1;const C2=n.some(q=>!/^t:/.test(q))?1:0;if(C2){hit=true;break}}
      if(CUR!==m)break}
    if(hit)break}
  if(!hit){phase++;if(phase>2){O('=== nothing more after '+r+' rounds');break}}}
 {const C=survey(false);O('STILL MARKED: '+purple(C).map(([m,e])=>m+':'+e.id).join(' '));O('NEVER REACHABLE ON FOOT but listed: '+[...new Set(kyaTasks().map(t=>t.map).filter(m=>!C[m]||C[m].bad))].join(' '));O('TASKS LEFT: '+kyaTasks().map(t=>t.map+' '+t.es).join(' | '));questLines();O('KUDAW open: '+QL.filter(q=>!q.done).map(q=>q.t+': '+q.es).join(' | ').slice(0,1500));
  O('SECRETS: '+Object.keys(KS_LIST).map(ch=>ch+' '+ksCount(ch).join('/')).join(' · '))}
 O('steps talked to: '+LOG.length)},[start,max]);
console.log('ERR',[...new Set(errs)].slice(0,8));await b.close()})();
