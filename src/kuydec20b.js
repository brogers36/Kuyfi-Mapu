/* Dec 20 playtest (2): Brandon fell through the whirl stone and landed "in the middle of a fight with Liwen present", and the story
   could not go on. While the journey plays (some 17 seconds) the map underneath kept running, and a wekufü of the dry riverbed could
   walk into the hidden hero and start a fight; the journey then loaded the time before on top of it. Now no fight starts while a
   journey through time is playing, and if one is somehow open when the journey lands, it is closed first. */
{const _en=engage;engage=function(){if(window.KY_TT)return;return _en.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(){if(window.KY_TT)return;return _sb.apply(this,arguments)}}
{const _tt=kyTimeTravel;kyTimeTravel=function(done){return _tt.call(this,function(){
  try{if(B||mode==='battle'){B=null;mode='map';const m=document.getElementById('menu');if(m)m.style.display='none'}}catch(e){}
  return done.apply(this,arguments)})}}
/* Dec 20 (Brandon): "After getting the third instrument, it's not obvious where you have to go next." Mangiñ sends you back to the
   riverbed right beside the whirl stone, but nothing pointed at it: a small grey rock with a tiny whirl. Now the stone glows, breathes
   out little lights and carries the gold arrow of the story while it waits, and the first time you come back after Mangiñ the scene shows it to you. Narration
   only (no new Mapudungun). */
{const _d=TILEX['Ω'].draw;TILEX['Ω'].draw=function(c,X,Y){const p=(Math.sin(frame/18)+1)/2;
  c.save();c.globalAlpha=.18+.22*p;const g=c.createRadialGradient(X+8,Y+9,1,X+8,Y+9,13+p*3);g.addColorStop(0,'#c8b8ff');g.addColorStop(1,'rgba(138,120,216,0)');
  c.fillStyle=g;c.fillRect(X-8,Y-7,32,32);c.restore();
  _d.apply(this,arguments);
  for(let i=0;i<3;i++){const t=((frame+i*40)%120)/120,x=X+8+Math.sin(t*6+i*2)*4,y=Y+6-t*16;c.save();c.globalAlpha=(1-t)*.85;R(c,Math.round(x),Math.round(y),1,1,i%2?'#e8e0ff':'#b8a8ff');c.restore()}
  // the gold arrow that marks the next step of the story (as over people in drawMainMarks)
  if(S&&S.flags&&S.flags.ky_mangin&&!S.flags.ky_oath_done){c.save();c.translate(Math.round(X+8),Math.round(Y-13-Math.abs(Math.sin(frame/9))*4));c.lineWidth=1.5;c.strokeStyle='#3a1a08';c.fillStyle='#ffd34a';
    c.beginPath();c.moveTo(-5,-7);c.lineTo(5,-7);c.lineTo(5,-2);c.lineTo(8,-2);c.lineTo(0,7);c.lineTo(-8,-2);c.lineTo(-5,-2);c.closePath();c.stroke();c.fill();c.fillStyle='#fff2c0';c.fillRect(-1,-6,2,6);c.restore()}}}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(F&&id==='kv_leufu'&&F.ky_mangin&&!F.ky_oath_done&&!F.ky_whirl_seen&&!F.kz_on){let n=0;
    const show=()=>{if(CUR!=='kv_leufu'||F.ky_whirl_seen)return;if(mode!=='map'||active||(document.getElementById('kypan')||{}).style&&document.getElementById('kypan').style.display==='block'){if(++n<60)setTimeout(show,500);return}
      F.ky_whirl_seen=1;persist();say([N('Donde antes corría el agua quedó al descubierto el fondo del río. Justo a tu lado, entre las piedras mojadas, hay una que no es como las otras: encima tiene un remolino que gira solo, y brilla.','Where the water used to run, the bottom of the river lies bare. Right beside you, among the wet stones, is one unlike the others: a whirl turns on top of it by itself, and it glows.'),
      N('Liwen se queda mirándola. Después te mira a ti, y señala la piedra con la barbilla.','Liwen stares at it. Then she looks at you, and points at the stone with her chin.')])};setTimeout(show,700)}
  return r}}
