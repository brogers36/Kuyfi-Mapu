/* phone-like load and frame cost. node phone.js [file] [cpu slowdown] */
const {chromium,devices}=require('playwright');const f=process.argv[2]||'/home/claude/Kuyfi-Mapu/www/index.html',K=+(process.argv[3]||4);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--enable-precise-memory-info','--js-flags=--expose-gc']});const x=await b.newContext({...devices['Pixel 5'],defaultBrowserType:undefined});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const c=await x.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:K});
await p.addInitScript(()=>{window.__lt=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({entryTypes:['longtask']})}catch(e){}});
const t0=Date.now();await p.goto('file://'+f,{waitUntil:'commit'});await p.waitForFunction(()=>typeof MCHK!=='undefined'||typeof loopBody==='function'&&typeof mode!=='undefined',null,{timeout:120000});const tj=Date.now()-t0;
await p.waitForLoadState('load',{timeout:120000});const tl=Date.now()-t0;await p.waitForTimeout(4000);
const m=await p.evaluate(()=>({fcp:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0),fp:Math.round((performance.getEntriesByType('paint')[0]||{}).startTime||0),dcl:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd),long:__lt.filter(q=>q[1]>400).slice(0,20),heap:Math.round(performance.memory.usedJSHeapSize/1e6)}));
console.log('script ready ms',tj,'load ms',tl,JSON.stringify(m));
const im=await p.evaluate(()=>{let n=0;return document.images.length});console.log('dom images',im,'ERR',errs.slice(0,3));
const pid=await c.send('Performance.getMetrics').catch(()=>0);if(pid)console.log(pid.metrics.filter(q=>/JSHeap|ScriptDuration|LayoutCount/.test(q.name)).map(q=>q.name+' '+Math.round(q.value*10)/10).join(' '));
const {execSync}=require('child_process');console.log('renderer RSS MB',execSync("ps -eo rss,args | grep 'type=renderer' | grep -v grep | awk '{print int($1/1024)}'").toString().trim().replace(/\n/g,' '));
await p.screenshot({path:'/home/claude/work/ph0.png'});
const go=await p.evaluate(()=>typeof newState==='function');
for(const [m,x,y] of [['k_lof',16,12],['k_lelfun',16,10],['kd2',14,8],['kv_kellu',16,8],['kf_traf',12,10],['kw_kellu',16,8],['kr_lof',16,10],['kp_fd2',10,3]]){
 const r=await p.evaluate(async([m,x,y])=>{if(!window._pi){window._pi=1;S=newState('millaray');S.flags.intro=1;for(const k of ['ky_open','ky_woke','ky_meet','liwen','ky_arrive','ky_pewun','ky_walung','ky_rimu'])S.flags[k]=1;for(const q of document.querySelectorAll('#title,.title,#start'))q.style.display='none'}
   active=null;mode='map';const t=performance.now();loadMap(m,x,y,true);const tl=performance.now()-t;active=null;const d=[];let last=0,b=0;const t1=performance.now();
   await new Promise(res=>{const f=t=>{if(last)d.push(t-last);last=t;if(performance.now()-t1<4000){active=null;requestAnimationFrame(f)}else res()};requestAnimationFrame(f)});
   d.sort((a,b)=>a-b);return m+' load '+Math.round(tl)+' ms | fps '+(1000/(d.reduce((a,b)=>a+b,0)/d.length)).toFixed(0)+' | median frame '+d[d.length>>1].toFixed(0)+' ms, worst 5% '+d[Math.floor(d.length*.95)].toFixed(0)+' ms, max '+d[d.length-1].toFixed(0)},[m,x,y]).catch(e=>m+' '+e.message.slice(0,200));console.log(r)}
const bt=await p.evaluate(async()=>{active=null;startBattle(['ifunche'],{boss:1});const d=[];let last=0;const t1=performance.now();await new Promise(res=>{const f=t=>{if(last)d.push(t-last);last=t;performance.now()-t1<5000?requestAnimationFrame(f):res()};requestAnimationFrame(f)});d.sort((a,b)=>a-b);return 'battle median '+d[d.length>>1].toFixed(0)+' ms worst 5% '+d[Math.floor(d.length*.95)].toFixed(0)+' max '+d[d.length-1].toFixed(0)}).catch(e=>e.message);console.log(bt);
console.log('renderer RSS MB after',execSync("ps -eo rss,args | grep 'type=renderer' | grep -v grep | awk '{print int($1/1024)}'").toString().trim().replace(/\n/g,' '));await p.screenshot({path:'/home/claude/work/ph1.png'});console.log('ERR',errs.slice(0,3));await b.close()})()
