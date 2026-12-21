/* Dec 21 (Brandon: "in Trufken ñi lolo first floor ... one of the seasons is behind a stone door that won't open"): the brazier of
   pun lies behind a stone slab that the patch of ash above it opens (step on every tile once, without going back). Played through,
   it opens; but nothing told the player which ash, walking into the slab said nothing at all, and from the middle of an edge of the
   3x3 patch there is no way to step on every tile, so a player could try again and again from the corridor below and never make it.
   Now: walking into a slab (or looking at it) says where the ash (or the speaking stone) that moves it is; and stepping onto a patch
   from a tile where it cannot be done throws you straight back off it, with the reason, before you burn half the patch for nothing. */
function kcDoorOwner(x,y){const k=M&&M.kc;if(!k)return null;const at=d=>d[0]===x&&d[1]===y;
  for(let i=0;i<k.boards.length;i++)if(k.boards[i].doors.some(at))return {kind:'ash',i,t:k.boards[i].tiles};
  for(let i=0;i<k.echo.length;i++)if(k.echo[i].doors.some(at))return {kind:'echo',i,t:[k.echo[i].sp]};return null}
function kcWhere(x,y,t){const cx=t.reduce((s,p)=>s+p[0],0)/t.length,cy=t.reduce((s,p)=>s+p[1],0)/t.length,dx=cx-x,dy=cy-y;
  return Math.abs(dy)>=Math.abs(dx)?(dy<0?['al norte','to the north']:['al sur','to the south']):(dx<0?['al oeste','to the west']:['al este','to the east'])}
{const t=TILEX['Δ'],_a=t.act;t.act=function(tx,ty){const o=kcDoorOwner(tx,ty);if(!o)return _a.apply(this,arguments);const w=kcWhere(tx,ty,o.t);
  if(o.kind==='ash')return say([N('Una losa de piedra cierra el paso. Está tibia. Un poco más '+w[0]+' humea una ceniza sobre brasas: písala entera, cada baldosa una sola vez y sin volver, y la losa se correrá.','A stone slab closes the way. It is warm. A little way '+w[1]+' a patch of ash smoulders over embers: step on all of it, each tile once and without going back, and the slab will slide away.')]);
  return say([N('Una losa de piedra cierra el paso. Un poco más '+w[0]+' hay una piedra que habla: escucha su eco, y la losa se correrá.','A stone slab closes the way. A little way '+w[1]+' there is a stone that speaks: listen to its echo, and the slab will slide away.')])}}
{const _tm=tryMove;tryMove=function(d){const D=DV[d];if(D&&grid&&M&&M.kc&&!active){const nx=P.x+D[0],ny=P.y+D[1];
    if(inB(nx,ny)&&grid[ny][nx]==='Δ'){if(!P.bump){P.bump=1;sfx('bad');TILEX['Δ'].act(nx,ny)}return}}
  return _tm.apply(this,arguments)}}
/* can every remaining tile of the patch still be stepped on once, starting here? (a patch is a dozen tiles at most) */
function kcCanFinish(tiles,sx,sy){const key=(x,y)=>x+','+y,left=new Set(tiles.filter(t=>grid[t[1]][t[0]]==='α').map(t=>key(t[0],t[1])));
  if(!left.has(key(sx,sy)))return true;let n=0;
  const go=(x,y)=>{if(++n>200000)return true;left.delete(key(x,y));if(!left.size){left.add(key(x,y));return true}
    for(const [dx,dy] of KC_D4){const k=key(x+dx,y+dy);if(left.has(k)&&go(x+dx,y+dy)){left.add(key(x,y));return true}}
    left.add(key(x,y));return false};
  return go(sx,sy)}
{const _os=onStep;onStep=function(){const k=M&&M.kc,was=typeof KCS!=='undefined'?KCS.board:-1;const r=_os.apply(this,arguments);
  if(k&&KCS.board>=0&&was!==KCS.board&&grid[P.y][P.x]==='α'){const bi=KCS.board,b=k.boards[bi];
    if(!kcCanFinish(b.tiles,P.x,P.y)){const f=KCS.from;kcBoardReset(bi);KCS.board=-1;sfx('bad');if(f)kcJump(f[0],f[1]);
      say([N('La ceniza cruje bajo tus pies. Desde esta baldosa no hay modo de pisarla toda sin volver: sales de un salto antes de quemarte.','The ash crackles under your feet. From this tile there is no way to step on all of it without going back: you jump off before you get burnt.'),
        N('Pista: entra por otra baldosa. En una ceniza cuadrada, las esquinas sirven.','Hint: come in by another tile. On a square patch of ash, the corners work.')])}}
  return r}}
/* Dec 21 (Brandon: "After the whirlpool stone, there is no obvious indicator of where to go next"; the same after the third
   instrument). The gold arrows that lead map by map to the main task were automatic only until the Pukem lof gathered (ky_kom);
   after that they came only when you opened the Küdaw list. Now they lead the way the whole game, and they follow the story:
   when the main task moves to another map, the arrows turn toward the new one. (Opening the Küdaw list still does the same.) */
autoGuide=function(){const F=S&&S.flags;if(!F)return null;const g=guideTarget();return g&&CUR!==g.map?Object.assign({auto:1},g):null};
{const _gs=guideStep;guideStep=function(){if(GUIDE&&GUIDE.auto){const g=guideTarget();if(!g||g.map!==GUIDE.map){GUIDE=null;GNXk=null}}return _gs.apply(this,arguments)}}
