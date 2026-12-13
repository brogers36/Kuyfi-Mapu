/* ============================================================
   The tower's music (Dec 12): Petu Mongeleiñ's battle song, played as metal.
   The tune, the bass line, the kultrun's stroke, the trutruka's call and the pifilka's two breaths are that song's own
   (its 12-step bars, E minor: E E D B A G D E). What is new is around them: two guitars through the heavy amp
   (a gallop on the root, fifths over it), the tune itself through the same amp, and a drum kit under the kultrun.
   - kxMetal: the five floors and their ordinary fights (the song does not restart when a fight begins)
   - kxMetalBoss: the tower's parts: faster, both feet on the kick the whole way, the tune in thirds
   ============================================================ */
{const R=['E2','E2','D3','B2','A2','G2','D3','E2'],F5={E2:'B2',D3:'A3',B2:'F#3',A2:'E3',G2:'D3'};
  const bars=f=>R.map((r,i)=>f(r,i)).join(' | ');
  const TUNE='G5 - - B5 B5 - B5 - - - - - | D6 - B5 - G5 - E5 - - - - - | G5 - - B5 D6 - A5 - - A5 - - | D6 - B5 - G5 - E5 - - - - - | G5 - - A5 D6 - D6 - - - - - | D6 - B5 - G5 - E5 - - - - - | E5 - - B5 A5 - B5 - - D6 - - | D6 - B5 - G5 - E5 - - - - -';
  const LOW={G5:'E5',B5:'G5',D6:'B5',A5:'F#5',E5:'C5'},THIRDS=TUNE.split(' ').map(t=>LOW[t]||t).join(' ');
  const REST=bars(()=>'. . . . . . . . . . . .');
  const BASS='E2 - - - E2 - E2 - - - E2 - | E2 - - - E2 - E2 - - - E2 - | D3 - - - D3 - D3 - - - D3 - | B2 - B2 B2 - F#3 B2 F#3 B2 F#3 B2 F#3 | A2 - - - A2 - A2 - - - A2 - | G2 - - - G2 - G2 - - - G2 - | D3 - - - D3 - D3 - - - D3 - | E2 - E2 E2 - B2 E2 B2 E2 B2 E2 B2';
  const TRUT='E4 - - - - - B3 - - - - - | E4 - - - - - B3 - - - - - | . . . . . . . . . . . . | . . . . . . . . . . . . | E4 - - - - - B3 - - - - - | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . .';
  const KUL='K . . . u . K . . . u . | K . . . u . K . . . u . | K . . . u . K . . . u . | K . u K . u K u K u K u | K . . . u . K . . . u . | K . . . u . K . . . u . | K . . . u . K . . . u . | K . u K . u K u K u K u';
  const PIF='. . . . . . . . . . . . | p p . . . . p p . . . . | . . . . . . . . . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | . . . . . . p p . . . .';
  const turn=i=>i===3||i===7;                                    // the fourth bar of each half turns the corner
  const lift=r=>({B2:'C3 F3',E2:'F2 A#2'})[r];                   // the half-step climb out of the turn
  const gallop=bars((r,i)=>turn(i)?Array(10).fill(r).join(' ')+' '+lift(r):[r,'.',r,r,'.',r,r,'.',r,r,'.',r].join(' '));
  const chug=bars((r,i)=>turn(i)?Array(10).fill(r).join(' ')+' '+lift(r):Array(12).fill(r).join(' '));
  const held=bars(r=>{const f=F5[r];return f+' - - - - . '+f+' - - - - .'});
  const stab=bars(r=>{const f=F5[r];return f+' - . '+f+' - . '+f+' - . '+f+' - .'});
  const KIT='k h k s h k k h k s h k',KIT2='k k k s k k k k k s k k',FILL='k k s s k k s s s s s s';
  const kit=k=>bars((r,i)=>turn(i)?FILL:k);
  const CR='c . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | c . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . .';
  const two=(a,b)=>a+' | '+b;
  SONGS.kxMetal=mkSong({bpm:212,loop:1,ch:[
    {w:'sawtooth',v:.11,dist:2,det:9,t:two(gallop,chug)},
    {w:'sawtooth',v:.07,dist:2,det:-7,t:two(held,stab)},
    {w:'square',v:.085,dist:2,t:TUNE},
    {w:'square',v:.045,dist:1,t:two(REST,THIRDS)},
    {w:'triangle',v:.5,t:BASS},
    {w:'trut',v:.085,t:TRUT},
    {d:1,v:.5,t:PIF},
    {d:1,v:.95,kul:1,lite:1,t:KUL},
    {d:1,v:.5,t:two(kit(KIT),kit(KIT2))},
    {d:1,v:.42,t:CR}]});
  SONGS.kxMetalBoss=mkSong({bpm:228,loop:1,ch:[
    {w:'sawtooth',v:.11,dist:2,det:9,t:chug},
    {w:'sawtooth',v:.07,dist:2,det:-7,t:two(stab,held)},
    {w:'square',v:.085,dist:2,t:TUNE},
    {w:'square',v:.05,dist:1,t:THIRDS},
    {w:'triangle',v:.5,t:BASS},
    {w:'trut',v:.085,t:TRUT},
    {d:1,v:.5,t:PIF},
    {d:1,v:.95,kul:1,lite:1,t:KUL},
    {d:1,v:.52,t:kit(KIT2)},
    {d:1,v:.42,t:CR}]})}
for(const id of ['kx1','kx2','kx3','kx4','kx5'])if(MAPS[id])MAPS[id].song='kxMetal';
{const _sb=startBattle;startBattle=function(party,o){
  if(/^kx[1-5]$/.test(CUR)&&!(o&&o.song))o=Object.assign({},o,{song:o&&o.boss?'kxMetalBoss':'kxMetal'});
  return _sb.call(this,party,o)}}
