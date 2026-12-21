/* Dec 20 playtest (2): Brandon fell through the whirl stone and landed "in the middle of a fight with Liwen present", and the story
   could not go on. While the journey plays (some 17 seconds) the map underneath kept running, and a wekufü of the dry riverbed could
   walk into the hidden hero and start a fight; the journey then loaded the time before on top of it. Now no fight starts while a
   journey through time is playing, and if one is somehow open when the journey lands, it is closed first. */
{const _en=engage;engage=function(){if(window.KY_TT)return;return _en.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(){if(window.KY_TT)return;return _sb.apply(this,arguments)}}
{const _tt=kyTimeTravel;kyTimeTravel=function(done){return _tt.call(this,function(){
  try{if(B||mode==='battle'){B=null;mode='map';const m=document.getElementById('menu');if(m)m.style.display='none'}}catch(e){}
  return done.apply(this,arguments)})}}
