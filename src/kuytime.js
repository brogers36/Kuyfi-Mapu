/* ============================================================
   KUYFI MAPU: the time-travel sequence
   Drawn on its own pixel canvas laid over the game (same 256-wide resolution), skippable.
   0. the pull: the ruined hall freezes, shakes, and the whirl drags the hero in while stolen endings spiral out of it
   1. the shatter: the picture of the present breaks into shards that fly into the whirl
   2. the fall through time: rings of light, the chillka's words, the hero tumbling, the years counting back
      (the seasons running backwards), the colours turning from the cold blue of now to the warm sepia of then
   3. the past assembles itself out of shards around the hero's landing place
   4. the landing: the hero falls into the snow, lies there a moment, and gets up
   ============================================================ */
let KY_HIDEHERO=false;
{const _dch=drawChar;drawChar=function(c,look){if(KY_HIDEHERO&&look===heroLook())return;return _dch.apply(this,arguments)}}
/* the sound of the journey: music and effects scheduled once on the WebAudio clock, in step with the five phases.
   Everything runs through a hall reverb and a compressor so it sits as one piece rather than a row of blips.
   pull: a low D pedal and wind, a heartbeat drum slowing the breath; shatter: a reverse swell into a deep impact;
   tunnel: a driving kultrun pulse that quickens, a bass ostinato, swelling chords (Dm, Bb, Gm, A) with an arpeggio
   and a slow melody over them, the chord turning warm when the ages turn; white-out: a riser and a crash into silence;
   gathering: the resolution, D major, with a falling shimmer; landing: whistle, impact, crunch, wind dying away. */
function kyTravelSound(P){
  if(typeof AU==='undefined'||!AU.c||AU.muted||!AU.sfx)return null;
  const c=AU.c,t0=c.currentTime+.05,nodes=[];
  const src=mk=>{const n=mk();nodes.push(n);return n};
  /* bus: dry + hall reverb → compressor → the game's sfx bus */
  const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.01;comp.release.value=.25;comp.connect(AU.sfx);
  const G=c.createGain();G.gain.value=1.4;G.connect(comp);
  const rev=c.createConvolver();{const L=Math.floor(c.sampleRate*2.2),ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)*(i<400?i/400:1)}rev.buffer=ir}
  const wet=c.createGain();wet.gain.value=.4;G.connect(rev);rev.connect(wet);wet.connect(comp);
  const noise=(at,dur,vol,type,f0,f1,q,atk)=>{const n=src(()=>c.createBufferSource());n.buffer=AU.noise;n.loop=true;const f=c.createBiquadFilter();f.type=type||'lowpass';f.Q.value=q||.7;f.frequency.setValueAtTime(f0,at);if(f1)f.frequency.exponentialRampToValueAtTime(f1,at+dur);
    const g=c.createGain();g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+(atk!==undefined?atk:Math.min(.4,dur*.3)));g.gain.setValueAtTime(vol,at+dur*.8);g.gain.exponentialRampToValueAtTime(.0001,at+dur);n.connect(f);f.connect(g);g.connect(G);n.start(at,Math.random()*.5);n.stop(at+dur+.05)};
  const osc=(at,dur,vol,type,f0,f1,atk,vib,det,lp)=>{const o=src(()=>c.createOscillator());o.type=type;if(det)o.detune.value=det;o.frequency.setValueAtTime(f0,at);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,at+dur);
    const g=c.createGain();g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+(atk||.05));g.gain.setValueAtTime(vol,at+dur*.8);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
    if(vib){const l=src(()=>c.createOscillator()),lg=c.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg);lg.connect(o.frequency);l.start(at);l.stop(at+dur+.05)}
    let out=g;if(lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(lp[0],at);f.frequency.exponentialRampToValueAtTime(lp[1],at+dur);f.Q.value=1.5;o.connect(f);f.connect(g)}else o.connect(g);
    out.connect(G);o.start(at);o.stop(at+dur+.05)};
  /* a thick pad: each note as three detuned saws under a lowpass that opens with the swell */
  const pad=(at,dur,notes,vol,lp0,lp1)=>{for(const f of notes)for(const d of[-9,0,9])osc(at,dur,vol/3,'sawtooth',f,f,Math.min(.6,dur*.3),null,d,[lp0||400,lp1||1800])};
  const drum=(at,vol)=>{osc(at,.3,vol,'sine',130,38,.004);noise(at,.14,vol*.5,'lowpass',900,150,1,.004);noise(at,.05,vol*.25,'highpass',3000,3000,1,.002)};
  const crash=(at,vol,dur)=>{noise(at,dur||1.6,vol,'highpass',3500,6000,.8,.01);noise(at,(dur||1.6)*.6,vol*.6,'bandpass',5000,9000,1.5,.01)};
  const boom=(at,vol)=>{osc(at,1.1,vol,'sine',95,26,.005);osc(at,.5,vol*.5,'triangle',60,30,.005);noise(at,.9,vol*.7,'lowpass',500,45,1,.005);noise(at+.01,.25,vol*.5,'highpass',1500,900,1,.002)};
  const D2=73.42,A2=110,Bb2=116.54,G2=98,D3=146.83,F3=174.61,G3=196,A3=220,Bb3=233.08,Cs3=138.59,E3=164.81,C4=261.63,D4=293.66,E4=329.63,F4=349.23,Fs3=185,Fs4=369.99,G4=392,A4=440,Bb4=466.16,C5=523.25,D5=587.33,F5=698.46,A5=880;
  const [p0,p1,p2,p3,p4]=P;
  /* 0. the pull */
  osc(t0,p0+.3,.26,'sine',36.7,36.7,1.5);pad(t0,p0+.4,[D2,A2,D3],.16,200,900);osc(t0+.2,p0,.06,'sawtooth',D3,D3,1.2,[.4,3],0,[300,1400]);
  noise(t0,p0+.3,.12,'lowpass',200,2200,.7);noise(t0+p0*.4,p0*.65,.06,'bandpass',700,3000,2);
  for(let i=0,tt=t0+.5;tt<t0+p0;i++){drum(tt,.22+i*.03);tt+=Math.max(.28,.75-i*.06)}   // the heartbeat quickens
  noise(t0+p0-1.2,1.2,.3,'highpass',800,6000,.8,1.1);osc(t0+p0-1.2,1.2,.1,'sawtooth',A2,A3,1.1,null,0,[400,3000]);   // reverse swell into the break
  /* 1. the shatter */
  boom(t0+p0,.8);crash(t0+p0,.35,1.2);for(let i=0;i<22;i++)osc(t0+p0+Math.random()*.5,.25,.045,'triangle',2000+Math.random()*3500,700,.003);
  osc(t0+p0+.1,1.2,.2,'sine',D2,D2*.5,.01);
  /* 2. the tunnel: tempo from 132 to 200 bpm */
  const T2=t0+p1,DUR=p2-p1,beats=[];{let tt=T2+.25;while(tt<T2+DUR-.4){beats.push(tt);const k=(tt-T2)/DUR;tt+=60/(132+k*68)/2}}
  beats.forEach((bt,i)=>{const k=(bt-T2)/DUR;if(i%2===0)drum(bt,.28+k*.14);else noise(bt,.06,.08+k*.06,'highpass',4000,4000,1,.003);if(i%8===4)noise(bt,.12,.14,'bandpass',1800,1800,2,.003)});
  const CH=[[D3,F3,A3],[Bb2,D3,F3],[G2,Bb2,D3],[A2,Cs3,E3]],ARP=[[D4,F4,A4,D5],[Bb3,D4,F4,Bb4],[G3,Bb3,D4,G4],[A3,Cs3*2,E4,A4]],cl=DUR/4;
  CH.forEach((ch,i)=>{const at=T2+i*cl;pad(at,cl+.4,ch,.26,500+i*300,2200+i*500);osc(at,cl,.24,'sine',ch[0]/2,ch[0]/2,.03);osc(at,cl,.07,'sawtooth',ch[0]/2,ch[0]/2,.03,null,0,[200,600])});
  let bi=0;beats.forEach((bt,i)=>{const k=(bt-T2)/DUR,ci=Math.min(3,Math.floor(k*4)),a=ARP[ci],n=a[i%4],hi=i%8>=4?2:1;osc(bt,.16,.075+k*.05,'square',n*hi/2,n*hi/2,.004,null,0,[1200+k*2500,800]);osc(bt+.02,.12,.05,'triangle',n*2,n*2,.004);
    if(k>.5&&i%2===0)osc(bt,.2,.05,'sawtooth',n,n,.004,null,6,[1800,800])});
  /* the slow melody over it all, sung by a soft lead with vibrato */
  [[0,D5,1.6],[1.6,C5,.7],[2.3,A4,1.4],[3.7,F4,.9],[4.6,G4,.9],[5.5,A4,1.1],[6.6,D5,.8]].forEach(([o,f,d])=>{osc(T2+o,d,.22,'triangle',f,f,.08,[5.5,f*.012]);osc(T2+o,d,.05,'sawtooth',f,f,.1,[5.5,f*.012],5,[900,1600])});
  noise(T2,DUR,.09,'lowpass',250,5000,.7);noise(T2,DUR,.035,'bandpass',500,4000,3);osc(T2,DUR,.1,'sawtooth',D2*.5,D2,2,[7,3],0,[80,500]);   // the whoosh under everything
  /* the ages turn: a bright swell and a deep bell on the warm chord */
  {const mid=T2+DUR*.5;crash(mid,.1,.7);osc(mid,1.8,.16,'sine',Bb3,Bb3,.01,[.3,2]);osc(mid,1.4,.08,'sine',Bb3*2.76,Bb3*2.76,.005);osc(mid,.9,.14,'sine',Bb2*.5,Bb2*.5,.02)}
  /* the white-out: riser, drum roll, crash */
  noise(T2+DUR-1.2,1.2,.22,'highpass',800,7000,.8,1.1);osc(T2+DUR-1.6,1.6,.16,'sawtooth',A3,A4*2,1.5,null,0,[500,5000]);
  for(let i=0;i<14;i++)drum(T2+DUR-.9+i*i*.0046+i*.03,.18+i*.02);
  crash(T2+DUR-.02,.5,2.4);boom(T2+DUR,.6);
  /* 3. the past assembles: the resolution */
  pad(t0+p2,p3-p2+1.2,[D3,Fs3,A3,D4],.22,1200,2600);osc(t0+p2,p3-p2+1.2,.18,'sine',D2,D2,.05);
  [D5*2,A5,Fs4*2,D5,A4,Fs4,D4].forEach((f,i)=>{osc(t0+p2+.1+i*.2,.9,.08,'triangle',f,f,.005);osc(t0+p2+.1+i*.2,.6,.03,'sine',f*2,f*2,.005)});
  noise(t0+p2,p3-p2,.05,'bandpass',3000,900,1.5);
  /* 4. the landing */
  const L=t0+p3,fallD=(p4-p3)*.25;
  noise(L,fallD,.3,'bandpass',500,3000,1.5,.05);osc(L,fallD,.12,'sine',1600,350,.02);osc(L,fallD,.06,'sawtooth',800,180,.02,null,0,[1500,600]);
  boom(L+fallD,.9);noise(L+fallD+.02,.22,.35,'highpass',2000,2000,1,.002);noise(L+fallD+.05,.35,.18,'bandpass',1200,500,1,.01);   // impact and the crunch of snow
  pad(L+fallD+.3,p4-p3-fallD+.6,[D3,A3],.08,300,700);noise(L+fallD+.3,p4-p3-fallD+.5,.07,'lowpass',600,220);
  return {stop(fade){const t=c.currentTime;G.gain.cancelScheduledValues(t);G.gain.setValueAtTime(G.gain.value,t);G.gain.linearRampToValueAtTime(.0001,t+(fade||.25));wet.gain.linearRampToValueAtTime(.0001,t+(fade||.25)+1);for(const n of nodes){try{n.stop(t+(fade||.25)+.05)}catch(e){}}},
    tick(){osc(c.currentTime,.04,.035,'square',2400,2400,.003)}}}
function kyTimeTravel(done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect();
  const ov=document.createElement('canvas');ov.width=LW;ov.height=LH;ov.id='kytt';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;pointer-events:auto';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;
  const en=(S&&S.gloss==='en')||LANG==='en';
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';
  sk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9001;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.7';
  document.body.appendChild(sk);
  let t=0,fin=false,loaded=false;const FPS=60;
  const P0=3.2*FPS,P1=P0+2.0*FPS,P2=P1+7.0*FPS,P3=P2+2.2*FPS,P4=P3+3.0*FPS;
  const end=()=>{if(fin)return;fin=true;KY_HIDEHERO=false;ov.remove();sk.remove();if(SND)SND.stop(t>=P4-2?.8:.25);if(!loaded){loaded=true;done()}try{if(typeof AU!=='undefined'&&!AU.name&&prevSong&&typeof playSong==='function')playSong(prevSong)}catch(e){}};
  sk.onclick=e=>{e.stopPropagation();end()};
  const lerp=(a,b,k)=>a+(b-a)*k,mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')+')',ease=k=>k*k*(3-2*k);
  const grab=()=>{const [g,gc]=mk(LW,LH);gc.imageSmoothingEnabled=false;try{gc.drawImage(cvG,0,0,LW,LH)}catch(e){}return g};
  /* the present, frozen: where the hero and the whirl are on screen */
  const now=grab();
  const hx0=Math.round(P.fx*T-CAM.x),hy0=Math.round(P.fy*T-CAM.y+VY);
  let wx=LW/2,wy=LH/2;{let px=-1,py=-1;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='@'){px=x;py=y}if(px>=0){wx=px*T-CAM.x+8;wy=py*T-CAM.y+VY+9}}
  const heroCv=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return null}})();
  /* art drawn for this sequence, when it has arrived (docs/Kuyfi_Mapu_viaje_Gemini.docx): the hero's tumble, the whirl, the tunnel, the snow burst */
  const GA=(typeof GEMI!=='undefined'&&GEM_ON&&GEM_READY)?GEMI:null;
  const FALL=GA&&GA.idl&&GA.idl['fall_'+heroLook()]&&GA.idl['fall_'+heroLook()].length>=12?GA.idl['fall_'+heroLook()]:null;
  const PORTAL=GA&&GA.idl&&GA.idl.tt_portal&&GA.idl.tt_portal.length>=4?GA.idl.tt_portal:null;
  const TUN=GA&&GA.en&&GA.en.tt_tunnel_cold?[GA.en.tt_tunnel_cold,GA.en.tt_tunnel_warm||GA.en.tt_tunnel_cold]:null;
  const SNOWB=GA&&GA.idl&&GA.idl.tt_snow&&GA.idl.tt_snow.length>=4?GA.idl.tt_snow:null;
  const fallFr=i=>FALL?FALL[Math.max(0,Math.min(FALL.length-1,i))]:null;
  const heroHurt=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return heroCv}})();
  /* the hero's place on the present picture is painted over with the floor beside it, so only the dragged figure is seen */
  const floor=mk(16,20);{const fc=floor[1];const sx=Math.max(0,Math.min(LW-16,hx0-16));fc.drawImage(now,sx,Math.max(0,hy0-2),16,20,0,0,16,20)}
  const ENDS=['-mu','-chi','-yu','-nge','-mün','-iñ','-ke-','-pe'];
  const spir=[];for(let i=0;i<18;i++)spir.push({w:ENDS[i%ENDS.length],a:Math.random()*Math.PI*2,r:0,v:.6+Math.random()*.8,sp:.05+Math.random()*.04,born:Math.floor(Math.random()*P0*.6)});
  const SH=16,shards=[];for(let y=0;y<LH;y+=SH)for(let x=0;x<LW;x+=SH)shards.push({x,y,a:Math.random()*Math.PI*2,d:Math.hypot(x+8-wx,y+8-wy),rot:(Math.random()-.5)*6,del:Math.random()*.35});
  const WORDS=['pukem','pewün','walüng','rimü','kütral','ruka','chillka','kuku','cheche','lof','mapu','kewün','nemül','dungun','ül','pire','mawün','antü','küyen','wünelfe','ngen','kimün','amuyu','küpange','kellueyu'];
  const fly=[];for(let i=0;i<26;i++)fly.push({w:WORDS[i%WORDS.length],a:Math.random()*Math.PI*2,z:Math.random(),sp:.004+Math.random()*.004});
  const dust=[];for(let i=0;i<40;i++)dust.push({a:Math.random()*Math.PI*2,r:40+Math.random()*110,v:.5+Math.random()*.9,s:1+(Math.random()<.3?1:0),born:Math.floor(Math.random()*P0*.5)});
  const flakes=[];for(let i=0;i<90;i++)flakes.push({x:Math.random()*LW,y:Math.random()*LH,v:.2+Math.random()*.5,d:Math.random()*6});
  const motes=[];for(let i=0;i<70;i++)motes.push({a:Math.random()*Math.PI*2,z:Math.random(),sp:.004+Math.random()*.008});
  const SEAS=['pukem','rimü','walüng','pewün'];   // the year, backwards
  let lastYr=-1,yrPop=0;
  let past=null,landX=0,landY=0,puff=[];
  /* the game's music and ambience step aside for the journey's own sound bed */
  const prevSong=(typeof AU!=='undefined')?AU.name:null;try{if(typeof playSong==='function')playSong(null);if(typeof stopAmb==='function')stopAmb()}catch(e){}
  const SND=kyTravelSound([P0/FPS,P1/FPS,P2/FPS,P3/FPS,P4/FPS]);
  if(!SND&&typeof sfx==='function')sfx('cast');
  function drawHeroAt(x,y,rot,sc,img){img=img||heroCv;if(!img)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.drawImage(img,-img.width/2,-img.height/2);c.restore()}
  function frame(){if(fin)return;t++;
    c.clearRect(0,0,LW,LH);
    if(t<P0){ /* 0. the pull */
      const k=t/P0,shake=k*k*5,ox=Math.round((Math.sin(t*1.7)*.7+Math.sin(t*4.3)*.3)*shake),oy=Math.round((Math.cos(t*2.1)*.7+Math.sin(t*5.1+1)*.3)*shake);
      c.drawImage(now,ox,oy);
      c.drawImage(floor[0],hx0+ox,hy0-2+oy);
      /* the hall darkens from the edges in */
      {const g=c.createRadialGradient(wx,wy,40,wx,wy,230);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(5,3,15,'+(.7*k)+')');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      /* the whirl grows and darkens the hall */
      const g=c.createRadialGradient(wx,wy,2,wx,wy,30+k*90);g.addColorStop(0,'rgba(40,20,70,'+(.75*k)+')');g.addColorStop(.5,'rgba(60,40,110,'+(.35*k)+')');g.addColorStop(1,'rgba(10,8,30,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH);
      if(PORTAL){const im=PORTAL[Math.floor(t/5)%PORTAL.length],sc=(.45+k*.75)*(1+.04*Math.sin(t*.2)),w=im.width*sc,h=im.height*sc;c.save();c.translate(wx,wy);c.rotate(-t*.01*(1+k));c.globalAlpha=Math.min(1,.4+k);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
      else for(let i=0;i<8;i++){const a=t*.09+i*Math.PI/4,r=6+i*5*k;c.strokeStyle='rgba(200,180,255,'+(.5*k)+')';c.lineWidth=1;c.beginPath();c.arc(wx,wy,r,a,a+2.2);c.stroke()}
      /* dust and snow off the floor stream into the whirl along a spiral */
      for(const d of dust){if(t<d.born)continue;d.r-=d.v*(1+k*2);d.a+=.06+k*.08;if(d.r<3){d.r=90+Math.random()*60;d.a=Math.random()*Math.PI*2}
        const x=wx+Math.cos(d.a)*d.r,y=wy+Math.sin(d.a)*d.r*.7,al=Math.min(1,(150-d.r)/60)*k;c.fillStyle='rgba(225,215,245,'+(al*.8)+')';c.fillRect(Math.round(x),Math.round(y),d.s,d.s)}
      /* stolen endings spiral out of the whirl and are sucked back in */
      c.font='bold 8px monospace';c.textAlign='center';c.textBaseline='middle';
      for(const s of spir){if(t<s.born)continue;s.r+=s.v;s.a+=s.sp;if(s.r>70+Math.random()*30){s.r=0;s.a=Math.random()*Math.PI*2}
        const x=wx+Math.cos(s.a)*s.r,y=wy+Math.sin(s.a)*s.r*.7,al=Math.min(1,s.r/20)*(1-s.r/110);c.fillStyle='rgba(20,10,40,'+(al*.8)+')';c.fillText(s.w,x+1,y+1);c.fillStyle='rgba(230,215,255,'+al+')';c.fillText(s.w,x,y)}
      c.textAlign='start';
      /* the hero, dragged: first leaning back, then lifted off the floor and stretched toward the whirl */
      const pk=ease(Math.max(0,(k-.3)/.7)),x=lerp(hx0+8,wx,pk),y=lerp(hy0+8,wy,pk),dx=wx-x,dy=wy-y,ang=Math.atan2(dy,dx);
      if(FALL&&pk>0){const im=fallFr(Math.floor(t/6)%4),sc=(1-.6*pk*pk);c.save();c.translate(x,y);c.rotate(ang-Math.PI/2+Math.sin(t*.3)*.12*pk);c.scale(sc,sc);c.drawImage(im,-im.width/2,-im.height/2);c.restore()}
      else if(FALL&&heroCv){c.save();c.translate(x+ox,y+oy);c.rotate(-k*.5+Math.sin(t*.4)*.03);c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      else if(heroCv){c.save();c.translate(x,y);c.rotate(k<.3?-k*.4:ang-Math.PI/2+Math.sin(t*.3)*.15*pk);const sx=1-.35*pk,sy=1+.6*pk;c.scale(sx*(1-.6*pk*pk),sy*(1-.6*pk*pk));c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      if(!SND&&t===Math.round(P0*.3)&&typeof sfx==='function')sfx('bad');
      if(!SND&&t===Math.round(P0*.8)&&typeof sfx==='function')sfx('swirl');
      if(k>.85){c.fillStyle='rgba(230,220,255,'+((k-.85)/.15)*.7+')';c.fillRect(0,0,LW,LH)}
    }else if(t<P1){ /* 1. the present shatters into the whirl */
      const k=(t-P0)/(P1-P0);c.fillStyle=mix([230,220,255],[12,18,52],Math.min(1,k*2));c.fillRect(0,0,LW,LH);
      if(PORTAL){const im=PORTAL[Math.floor(t/4)%PORTAL.length],sc=1.1+ease(k)*1.4,w=im.width*sc,h=im.height*sc;c.save();c.translate(lerp(wx,LW/2,ease(k)),lerp(wy,LH/2,ease(k)));c.rotate(-t*.02);c.globalAlpha=.45+.3*k;c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
      for(const s of shards){const kk=Math.max(0,Math.min(1,(k-s.del)/(1-s.del))),e=kk*kk;const x=lerp(s.x+8,wx,e),y=lerp(s.y+8,wy,e),sc=1-e*.95;if(sc<=.02)continue;
        c.save();c.translate(x,y);c.rotate(s.rot*e);c.scale(sc,sc);c.drawImage(now,s.x,s.y,SH,SH,-8,-8,SH,SH);c.restore()}
      if(!SND&&t===P0+1&&typeof sfx==='function')sfx('cast');
    }else if(t<P2){ /* 2. the fall through time */
      const k=(t-P1)/(P2-P1);
      const bg0=[12,18,52],bg1=[58,34,16];c.fillStyle=mix(bg0,bg1,k);c.fillRect(0,0,LW,LH);
      /* the tunnel breathes: the eye drifts on a slow wander, the whole thing turns, and it speeds up as the years pile on */
      const spd=.6+k*1.1,tw=t*spd,wob=Math.sin(t*.011)*.5+Math.sin(t*.0073+1.7)*.5;
      const shk=(k*k)*2.4,sx=(Math.sin(t*1.9)*.6+Math.sin(t*3.7+1)*.4)*shk,sy=(Math.cos(t*2.3)*.6+Math.sin(t*4.1+2)*.4)*shk;
      const cx=LW/2+Math.sin(t*.013)*14+Math.sin(t*.0047+2)*9+sx,cy=LH/2+Math.cos(t*.0097)*10+Math.sin(t*.0061+1)*6+sy,rot=t*.004+wob*.25;
      const zoom=ph=>Math.exp(ph*1.25);
      if(TUN){const im=k<.5?TUN[0]:TUN[1];for(let L2=0;L2<3;L2++){const ph=((tw*.0045+L2/3)%1),sc=zoom(ph)*.9,w=im.width*sc,h=im.height*sc;c.save();c.translate(cx,cy);c.rotate(rot+L2*2.1+ph*.6*(L2%2?1:-1));c.globalAlpha=Math.sin(ph*Math.PI)*(.45+ph*.5);if('filter' in c)c.filter='saturate('+Math.round(35+ph*65)+'%) brightness('+Math.round(70+ph*40)+'%)';c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
        if(k>.4&&k<.6){const im=TUN[1],a=(k-.4)/.2;c.save();c.translate(cx,cy);c.rotate(rot);c.globalAlpha=a*.8;c.drawImage(im,-im.width/2,-im.height/2);c.restore()}}
      {const g=c.createRadialGradient(cx,cy,0,cx,cy,120);g.addColorStop(0,k<.5?'rgba(40,60,120,.55)':'rgba(90,60,30,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      /* the moment the ages turn: a ring of light sweeps out from the eye */
      if(k>.48&&k<.62){const q=(k-.48)/.14,r=q*q*300;c.save();c.strokeStyle='rgba(255,236,200,'+(1-q)+')';c.lineWidth=6*(1-q)+1;c.beginPath();c.ellipse(cx,cy,r,r*.82,0,0,Math.PI*2);c.stroke();c.fillStyle='rgba(255,240,210,'+(.35*(1-q))+')';c.fillRect(0,0,LW,LH);c.restore()}
      /* motes drifting past, nearer ones brighter */
      for(const m of motes){m.z+=m.sp*spd;if(m.z>1){m.z=0;m.a=Math.random()*Math.PI*2}const r=6+m.z*m.z*180,ma=m.a+rot*1.5,x=cx+Math.cos(ma)*r,y=cy+Math.sin(ma)*r*.82;c.fillStyle=k<.5?'rgba(220,240,255,'+(m.z*.9)+')':'rgba(255,240,200,'+(m.z*.9)+')';c.fillRect(Math.round(x),Math.round(y),m.z>.7?2:1,m.z>.7?2:1)}
      /* rings of light: soft wobbling ellipses that swell out of the eye */
      for(let i=0;i<12;i++){const ph=((tw*.009+i/12)%1),r=4+(zoom(ph*2.2)-1)*60,al=.5*Math.sin(ph*Math.PI);c.strokeStyle=k<.5?'rgba(120,190,255,'+al+')':'rgba(255,214,140,'+al+')';
        c.lineWidth=.8+ph*3;c.beginPath();for(let a=0;a<=Math.PI*2+.02;a+=Math.PI/24){const rr=r*(1+.06*Math.sin(a*3+t*.05+i)+.04*Math.sin(a*5-t*.03)),x=cx+Math.cos(a+rot)*rr,y=cy+Math.sin(a+rot)*rr*.82;a?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
      /* streaks curve into a spiral as they rush past */
      for(let i=0;i<60;i++){const a0=i*2.39996+rot*2,ph=((tw*.016+i*.137)%1),r0=10+(zoom(ph*2)-1)*70,r1=r0+6+ph*26,al=.5*Math.sin(ph*Math.PI);c.strokeStyle=k<.5?'rgba(190,230,255,'+al+')':'rgba(255,236,190,'+al+')';c.lineWidth=1;
        c.beginPath();c.moveTo(cx+Math.cos(a0)*r0,cy+Math.sin(a0)*r0*.82);c.quadraticCurveTo(cx+Math.cos(a0+.12)*(r0+r1)/2,cy+Math.sin(a0+.12)*(r0+r1)/2*.82,cx+Math.cos(a0+.25)*r1,cy+Math.sin(a0+.25)*r1*.82);c.stroke()}
      c.textAlign='center';c.textBaseline='middle';
      for(const f of (TUN?fly.slice(0,9):fly)){f.z+=f.sp;if(f.z>1){f.z=0;f.a=Math.random()*Math.PI*2}const r=10+f.z*f.z*200,fa=f.a+rot*2+f.z*.9,x=cx+Math.cos(fa)*r,y=cy+Math.sin(fa)*r*.82,sz=Math.round(5+f.z*12);
        c.font='bold '+sz+'px monospace';c.fillStyle=k<.5?'rgba(220,240,255,'+(f.z*(TUN?.6:.9))+')':'rgba(255,240,200,'+(f.z*(TUN?.6:.9))+')';c.fillText(f.w,x,y)}
      /* the seasons run backwards, faster and faster, and the years pile up */
      const yrs=Math.min(60,Math.floor(ease(Math.min(1,k/.9))*60)),sspd=.06+k*.5,si=Math.floor(t*sspd)%4;
      c.font='bold 9px monospace';c.fillStyle='rgba(255,236,190,'+(.4+.6*Math.min(1,k*4))+')';c.fillText(SEAS[si],LW/2,LH-30);
      if(yrs!==lastYr){lastYr=yrs;yrPop=1;if(SND&&yrs>0)SND.tick()}yrPop*=.85;
      c.save();c.translate(LW/2,LH-14);c.scale(1+yrPop*.35,1+yrPop*.35);c.font='bold 16px monospace';c.fillStyle='rgba(20,10,30,.6)';c.fillText(String(yrs),1,1);c.fillStyle=k<.5?'rgba(220,240,255,.9)':'rgba(255,240,200,.9)';c.fillText(String(yrs),0,0);c.restore();
      c.font='7px monospace';c.fillStyle='rgba(255,236,190,.7)';c.fillText('tripantu',LW/2+22,LH-13);
      c.textAlign='start';
      if(FALL){const im=fallFr(Math.floor(tw/7)%4),hx=cx+Math.sin(t*.021+1)*9,hy=cy+Math.cos(t*.016)*7;c.save();c.translate(hx,hy);c.rotate(t*.0085+Math.sin(t*.027)*.35+wob*.2);const s2=1.2*(1+.08*Math.sin(t*.05)+.04*Math.sin(t*.13));c.scale(s2,s2);c.drawImage(im,-im.width/2,-im.height/2);c.restore()}
      else if(heroCv){c.save();c.translate(cx,cy);c.rotate(Math.sin(t*.05)*.5+t*.012);const s=2*(1+.15*Math.sin(t*.08));c.scale(s,s);c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      {const g=c.createRadialGradient(LW/2,LH/2,90,LW/2,LH/2,200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      if(!SND&&t%50===0&&typeof sfx==='function')sfx('move');
      if(k>.9){c.fillStyle='rgba(255,250,240,'+((k-.9)/.1)+')';c.fillRect(0,0,LW,LH)}
    }else if(t<P3){ /* 3. the past assembles itself */
      if(!loaded){loaded=true;KY_HIDEHERO=true;done()}
      const k=(t-P2)/(P3-P2);past=grab();landX=Math.round(P.fx*T-CAM.x)+8;landY=Math.round(P.fy*T-CAM.y+VY)+8;
      c.fillStyle='#fff8ee';c.fillRect(0,0,LW,LH);
      for(const s of shards){const kk=Math.max(0,Math.min(1,(k-s.del*.6)/(1-s.del*.6))),e=1-(1-kk)*(1-kk);const x=lerp(landX,s.x+8,e),y=lerp(landY,s.y+8,e),sc=.05+e*.95;
        c.save();c.translate(x,y);c.rotate(s.rot*(1-e));c.scale(sc,sc);c.globalAlpha=Math.min(1,.2+e);c.drawImage(past,s.x,s.y,SH,SH,-8,-8,SH,SH);c.restore()}
      {const g=c.createRadialGradient(landX,landY,0,landX,landY,60+k*40);g.addColorStop(0,'rgba(255,250,235,'+(.8*(1-k))+')');g.addColorStop(1,'rgba(255,250,235,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      if(!SND&&t===P2+1&&typeof sfx==='function')sfx('cast');
    }else if(t<P4){ /* 4. the landing */
      const k=(t-P3)/(P4-P3);past=grab();
      const since=k-.25,jolt=since>0&&since<.08?Math.round((1-since/.08)*4):0;c.drawImage(past,0,jolt?(t%2?jolt:-jolt):0);
      const fallT=.25,lieT=.78;
      if(k<fallT){const kk=k/fallT,e=kk*kk;const y=lerp(-30,landY,e),x=landX+Math.sin(kk*9)*4;
        c.save();c.globalAlpha=.35*kk;c.fillStyle='#000';c.beginPath();c.ellipse(landX,landY+9,4+kk*8,2+kk*3,0,0,Math.PI*2);c.fill();c.restore();
        if(FALL){const im=fallFr(4+Math.floor(kk*4));c.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height/2))}else drawHeroAt(x,y,kk*7,2-e,heroCv);
        if(!SND&&t===P3+1&&typeof sfx==='function')sfx('swirl')}
      else{if(k<fallT+.04){c.fillStyle='rgba(255,255,255,'+(1-(k-fallT)/.04)*.6+')';c.fillRect(0,0,LW,LH)}
        if(k<fallT+.02&&!puff.length){for(let i=0;i<36;i++)puff.push({x:landX,y:landY+6,vx:(Math.random()-.5)*3,vy:-Math.random()*2.5,t:0,life:20+Math.random()*20});if(!SND&&typeof sfx==='function')sfx('hurt')}
        const up=k>lieT?ease((k-lieT)/(1-lieT)):0;
        if(FALL){const im=fallFr(up<=0?8:up<.4?9:up<.8?10:11);c.drawImage(im,Math.round(landX-im.width/2),Math.round(landY+8-im.height))}else drawHeroAt(landX,landY+(1-up)*4,(Math.PI/2)*(1-up),1,heroHurt);
        if(SNOWB&&k<fallT+.3){const im=SNOWB[Math.min(SNOWB.length-1,Math.floor((k-fallT)/.3*SNOWB.length))];c.drawImage(im,Math.round(landX-im.width/2),Math.round(landY+10-im.height))}
        for(const p of puff){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.12;const a=Math.max(0,1-p.t/p.life);if(a>0){c.fillStyle='rgba(255,255,255,'+(a*.9)+')';c.fillRect(Math.round(p.x),Math.round(p.y),2,2)}}
        if(!SND&&k<lieT&&t%40===0&&typeof sfx==='function')sfx('move')}
      for(const f of flakes){f.y+=f.v;f.x+=Math.sin((t+f.d*40)*.03)*.3;if(f.y>LH)f.y=-2;c.fillStyle='rgba(255,255,255,.8)';c.fillRect(Math.round(f.x),Math.round(f.y),1,1)}
      if(k<.2){c.fillStyle='rgba(255,248,238,'+(1-k/.2)+')';c.fillRect(0,0,LW,LH)}
    }else return end();
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame)}
