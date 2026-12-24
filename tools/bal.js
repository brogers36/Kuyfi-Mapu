/* honest boss fights: no cheats. The real battle code, a player who answers right P of the time. node bal.js bosses runs km(0/1/both) dl P trace */
const {chromium}=require('playwright');(async()=>{const TW=process.env.TW||'{}';const [,,who='all',runs='6',km='both',dl='0',P='0.85',trace='']=process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/Kuyfi-Mapu/master/index.html');await p.waitForTimeout(6000);
const rows=await p.evaluate(async([who,runs,km,dl,PR,trace,TW])=>{TW=JSON.parse(TW);{const _m=mkEnemy;mkEnemy=function(t){const e=_m.apply(this,arguments),k=TW[t]||TW['*'];if(k){e.hp=e.max=Math.round(e.max*k[0]);e.am=(e.am||1)*k[1]}return e}}
 window.requestAnimationFrame=()=>0;requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200));for(const k of ['renderBattle','renderMap'])try{if(k==='renderMap')eval(k+'=()=>{}')}catch(e){}
 try{sfx=()=>{};playSong=()=>{};tone=()=>{};noiseBurst=()=>{}}catch(e){}
 const Q=[],TR=[];let lastSay='';const _fx=l=>{try{l&&l.fx&&l.fx()}catch(e){}};
 say=function(ls,cb){ls=Array.isArray(ls)?ls:[ls];Q.push(()=>{for(const l of ls){_fx(l);lastSay=(l&&l.es||'').slice(0,120);if(/vuela/.test(l&&l.es||''))window.FLY=l.es;if(trace)TR.push('   '+(l&&(l.m||'')+' '+lastSay))}cb&&cb()})};
 let RN=0;const right=()=>Math.random()<PR;const used={};
 choose=function(q,opts,cb){const L=opts.map(o=>o.m||''),ok=opts.filter(o=>!o.dis),f=re=>ok.find(o=>re.test(o.m||''));let pick=null;const low=S.hp<maxHP()*.4,ptlow=B&&B.pt&&B.pt.hp<B.pt.max*.35;
  const nA=B?aliveE().filter(e=>e.hp>0).length:1,want=nA<=1?/nge$|-nge/:nA===2?/mu$|-mu/:/mün$|-mün/;
  if(B&&B.kyQ&&opts.some(o=>o.v===B.kyQ.a)&&B.en.some(e=>e.hp<=0&&!e.dead))pick=right()?opts.find(o=>o.v===B.kyQ.a):null;
  else if(window.KCA&&opts.some(o=>o.v===KCA)){pick=right()?opts.find(o=>o.v===KCA):opts.find(o=>o.v!==KCA);KCA=null}
  else if(f(/^Kimeltun/))pick=(low||ptlow)&&f(/^Tukulpan/)||f(/^Kimeltun/);
  else if(f(/Chemkün/)){ // a member's turn
    if(low&&(S.items.lawen||0)>0&&Math.random()<.8)pick=f(/Chemkün/);else if((low||ptlow)&&f(/^Ülkantun/))pick=f(/^Ülkantun/);
    else if((window.HL||0)&&0);else{const w=[f(/^Dungun/),f(/^Ütrüftun|^Pengenge/),f(/Kimün/)].filter(Boolean);pick=w[B.actor==='pt'?(Math.random()<.5?0:Math.random()<.6&&w[1]?1:w.length-1):B.actor==='nw'?(Math.random()<.5?0:Math.min(1,w.length-1)):0]}}
  else if(f(/^lawen/i))pick=f(/^lawen/i);
  else if(f(want)&&opts.filter(o=>/(nge|mu|mün)$/.test(o.m||'')).length>=2)pick=right()?(window.ONE?f(/nge$/):f(want)):null;
  else if(B&&f(/^Kom · /)){const boss=B.en.find(e=>e.hp>0&&ET[e.t].boss),k=boss&&Math.random()<.6&&opts.find(o=>(o.m||'')===boss.label);pick=k||f(/^Kom · /);window.ONE=!!k}
  else if(f(/^nagtu-/)&&/Ese vuela|vuela muy alto/.test(window.FLY||'')&&Math.random()<.35)pick=f(/^nagtu-/);
  else {const rt=ok.filter(o=>/★/.test(o.m||''));if(rt.length){rt.sort((a,b)=>(used[a.m]||0)-(used[b.m]||0));pick=rt[0];used[pick.m]=(used[pick.m]||0)+1}}
  if(!pick){const c=ok.filter(o=>o.v!==null&&!/^\?|Wüño|Volver|-kil-|↻|^x$/.test(o.m||'')&&o.v!=='x'&&o.v!=='kyq');pick=(c.length?c:opts)[Math.floor(Math.random()*(c.length?c.length:opts.length))]}
  if(trace)TR.push((B?B.actor||'hero':'-')+' ['+L.join('|').slice(0,150)+'] → '+pick.m+'  hp '+S.hp+' en '+(B?B.en.map(e=>e.hp):''));Q.push(()=>cb(pick.v))};
 {const _q=kchQ;kchQ=function(){const r=_q.apply(this,arguments);window.KCA=r.a;return r}}
 const _d=defeat;defeat=function(){if(B&&B.kuku){window.LIFT=(window.LIFT||0)+1;S.hp=Math.round(maxHP()*.5);return battleMenu()}OUT='lost'};window.OUT='';const _eb=endBattle;endBattle=function(r){OUT=OUT||'won'};
 const CP=t=>{const l=KY_BLV[t];return l};
 const lad=['ifunche','trufken','mangin','koylatufe','lupumfe','fitrun','fllallin','awkin'],sec=['ftrangli','ftromu','fkuchifilu','fkuruf','fkoypu','fpinda','fdewu','fllufken','fmanke','faliwen','fnguru','fpudu','fkilkil','ktrapial'],oth=['fiura','ftrewa','ngurufe','ed_noon','ed_counter','ed_heart0','nf_walk','nf_fly','nf_veil'];
 const bs=who==='all'?lad.concat(sec,oth):who==='ladder'?lad:who.split(',');const RE={ifunche:/Pukem · Ifünche/,ftrangli:/Pukem · Ifünche/,fiura:/Pukem · lelfün/,ftrewa:/Pukem · lelfün/,ngurufe:/Pukem · lago/,trufken:/Trufken/,ftromu:/Trufken/,mangin:/Mangiñ/,fkuchifilu:/Mangiñ/,koylatufe:/Koylatufe/,fkuruf:/Koylatufe/,fkoypu:/Fütra koypu/,fpinda:/Fütra pinda/,lupumfe:/Lüpümfe/,fdewu:/Fütra dewü/,fllufken:/veranada/,fitrun:/Fitruñ/,fmanke:/Fütra mañke/,faliwen:/Rimü I · epew/,fnguru:/Fütra ngürü/,fllallin:/Fütra llalliñ/,fpudu:/Fütra püdü/,fkilkil:/Rimü II · tormenta/,awkin:/Rimü II · Weda/,ktrapial:/todo abierto/,ng_ad1:/Santiago, la plaza/,ng_ad2:/Santiago, la avenida/,ng_ad3:/Santiago, la feria/,ng_wound:/Santiago, el metro/,tw_coil:/Final 4 · la subida/,tw_hand_grab:/Final 4 · las manos/,tw_hand_crush:/Final 4 · las manos/,tw_vent:/Final 4 · el brazo/,tw_sphere:/Final 4 · las esferas/,tw_crown:/Final 5 · la corona/};
 const res=[];for(const t of bs)for(const K of km==='both'?[0,1]:[+km]){const R=[];window.LIFT=0;for(let r=0;r<+runs;r++){Q.length=0;active=null;B=null;mode='map';window.ONE=0;window.FLY='';localStorage.clear();const c=MCHK.find(c=>/^Kuyfi/.test(c.m)&&(RE[t]||/todo abierto/).test(c.m));mStart(c);Q.length=0;active=null;
   if(KY_BLV[t]){const d=KY_BLV[t]+(+dl)-S.lvl;S.lvl+=d;S.baseMax+=HPQ*d;S.baseAtk+=d;S.baseDef=(S.baseDef||0)+Math.round(d/2)}
   if(K){KLB.forEach((c,i)=>S.flags['kq_ch'+(i+1)]=1);S.flags.kq_book=1;S.flags.kq_book_done=1}
   S.items.lawen=3;S.hp=maxHP();S.sp=SPMAX;OUT='';grace=0;startBattle([t].concat(typeof KF_ADD!=='undefined'&&KF_ADD[t]||[]),{boss:!!ET[t].boss,mini:!ET[t].boss,arena:0});B.intro=0;let n=0,mn=1,rounds=0,pt0=null,ko=0;const e0=[B.en[0].max,+(B.en[0].am||1).toFixed(2)*ET[t].atk,S.lvl,maxHP(),atk(),!!B.pt,CUR,B.pt&&B.pt.name,B.kk!==undefined];
   while(!OUT&&n++<6000&&B){if(Q.length)Q.shift()();else if(B&&B.defA&&!B.defA.done){B.defA.done=1;B.defA.e.dead=true;OUT='won'}else{active=null;frame++;if(B&&B.dseq&&0);if(n%50===0&&!Q.length){try{t0=(window.t0||performance.now())+34;window.t0=t0;loopBody(t0)}catch(e){}}if(n>5000){OUT='hang '+lastSay;}}
     if(B){rounds=Math.max(rounds,B.turn||0);mn=Math.min(mn,Math.max(0,S.hp)/maxHP());if(B.pt&&B.pt.hp<=0)ko=1}
     if(B&&(B.ngenA||B.dseqA)&&!Q.length&&n%50===49)OUT='won'}
   R.push([OUT||'end',rounds,Math.max(0,S.hp)/maxHP(),mn,ko,3-(S.items.lawen||0)]);if(r===0)R.e0=e0}
  const w=R.filter(x=>x[0]==='won'),av=(a,i)=>a.length?(a.reduce((s,x)=>s+x[i],0)/a.length):0;
  res.push(t.padEnd(11)+(K?' +km':'    ')+' boss '+R.e0[0]+'/'+(+R.e0[1]).toFixed(1)+' you lvl '+R.e0[2]+' hp '+R.e0[3]+' atk '+R.e0[4]+' | won '+w.length+'/'+R.length+' rounds '+av(R,1).toFixed(1)+' end hp '+Math.round(av(w,2)*100)+'% lowest '+Math.round(av(R,3)*100)+'% '+R.e0[6]+' '+(R.e0[7]||'')+' partner down '+R.filter(x=>x[4]).length+' lifted '+(window.LIFT/R.length).toFixed(1)+' lawen '+av(R,5).toFixed(1)+' '+[...new Set(R.map(x=>x[0]))].filter(x=>x!=='won'&&x!=='lost').join(';'))}
 return res.concat(trace?TR.slice(0,140):[])},[who,runs,km,dl,+P,trace,TW]);
console.log(rows.join('\n'));console.log('ERR',[...new Set(errs)].slice(0,5));await b.close()})();
