/* ============================================================
   Dec 23 (found by playing the whole story in order, tools/story.js): the road south of Pire lelfün leads to another land in each season.
   Two things were wrong from Walüng on:
     · the gold path and the name on the exit still pointed to Ketrawe, so from Pukem lof nothing showed the way to Kachilla mapu or Rimü lof;
     · Ketrawe, Füta leufü, Trafkintuwe and the coast (17 maps, with people still asking for things) could not be walked to any more, only
       reached from a kütral.
   Now the road forks: every land you have reached is one of its ways, you choose, and the arrows count all of them.
   ============================================================ */
function kySouth(){const F=S&&S.flags||{},o=[];if(F.ky_rimu)o.push({to:'kr_lof',x:32,y:7,s:['Rimü, el otoño','Rimü, autumn']});if(F.ky_walung)o.push({to:'kw_kellu',x:16,y:1,s:['Walüng, el verano','Walüng, summer']});
  if(F.ky_pewun)o.push({to:'kv_kellu',x:16,y:1,s:['Pewün, la primavera','Pewün, spring']});return o}
/* which of them is on the way to where the guide points */
function kySouthFor(to){const F=S.flags;if(!to)return null;const O=kySouth();let best=null,bd=1e9;
  for(const s of O){const d={[s.to]:0},q=[s.to];while(q.length){const id=q.shift();if(id===to)break;const m=MAPS[id];if(!m)continue;
      const nx=Object.values(m.edges||{}).filter(e=>e&&!(e.krd&&!F[e.req])).concat(Object.values(m.doors||{}),m.stairs||[]).map(e=>e&&e.to);
      for(const t of nx)if(t&&MAPS[t]&&t!=='k_lelfun'&&!(t in d)){d[t]=d[id]+1;q.push(t)}}
    if(to in d&&d[to]<bd){bd=d[to];best=s.to}}
  return best}
{const _ed=edge;edge=function(d){if(CUR!=='k_lelfun'||d!=='down')return _ed.apply(this,arguments);const O=kySouth();if(O.length<2)return _ed.apply(this,arguments);
  if(active||P.bump)return;P.bump=1;const g=typeof guideTarget==='function'?guideTarget():null,w=kySouthFor(g&&g.map),en=S.gloss==='en';if(w)O.sort((a,b)=>(b.to===w)-(a.to===w));
  choose({es:'El camino del sur se abre. ¿A qué tierra?',en:'The road south forks. To which land?'},O.map(s=>({m:GR(MAPS[s.to].name),g:s.s[en?1:0]+(s.to===w?(en?' · your main task':' · tu tarea principal'):''),v:s.to})).concat([{m:'↶',g:en?'stay here':'quedarme aquí',v:'x'}]),
    v=>{const s=O.find(q=>q.to===v);if(s)loadMap(s.to,s.x,s.y)},true,true)}}
{const _en=exitName;exitName=function(E){if(CUR==='k_lelfun'&&M&&M.edges&&E===M.edges.down){const O=kySouth();if(O.length)return O.map(s=>GR(MAPS[s.to].name)).join(' · ')}return _en.apply(this,arguments)}}

/* Dec 23 (same test): between the first fog and the passage to Santiago you stand for a moment in today's lof, inside a scene. A game closed right
   there came back to the lof with the scene gone: the guide said «Tu kuku» and she sent you to a cave already finished. Now the scene starts
   again when you come back, or when you talk to her. */
let kfInScene=0;
{const _p=kfPresent;kfPresent=function(){kfInScene=1;return _p.apply(this,arguments)}}
{const _a=kfArrive;kfArrive=function(){kfInScene=0;return _a.apply(this,arguments)}}
const kfHalf=()=>!!(S&&S.flags&&S.flags.ky_first&&!S.flags.ky_pass&&!S.flags.ky_done);
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  if(id==='kp_lof'&&kfHalf()&&!kfInScene){const w=()=>{if(CUR!=='kp_lof'||!kfHalf()||kfInScene)return;if(active||mode!=='map')return setTimeout(w,400);kfPresent()};setTimeout(w,700)}
  if(id!=='kp_lof')kfInScene=0;return r}}
