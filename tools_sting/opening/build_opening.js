const fs=require('fs');const D=require('docx');const cp=require('child_process');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType,Table,TableRow,TableCell,WidthType,BorderStyle}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_opening/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true});
const I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ={};const IMG=(f,w,maxh=280)=>{if(!SZ[f])SZ[f]=cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
  const sz=SZ[f];let h=Math.round(w*sz[1]/sz[0]);if(h>maxh){w=Math.round(w*maxh/h);h=maxh}
  return new Paragraph({spacing:{after:120},keepLines:true,children:[new ImageRun({type:f.endsWith('.jpg')?'jpg':'png',data:fs.readFileSync(f),transformation:{width:w,height:h}})]})};
const kids=[],txt=['Kuyfi Mapu · the opening film · Gemini prompts (see docs/Kuyfi_Mapu_opening_film_Gemini.docx)\n'];
const REF={
 style:['style.png','the finish to match: the game\'s title picture.'],
 kend:['ref_kewun_end.jpg','the last shot of Kewün Newen: Ngoymalchefe over the future city, the ring of stolen words. The dream relives this.'],
 ngoy:['ref_ngoymatulfe.png','Ngoymalchefe\'s battle sprite: hooded, horned, ragged cloak, clawed sleeves, glowing eyes.'],
 city:['ref_future_city.jpg','the future Santiago as Kuyfi Mapu paints it.'],
 house:['ref_kuku_house.jpg','the kuku\'s house in the present: wood stove, plank walls, the window, her chair.'],
 cast:['cast.png','the kuku (far right): white hair, dark dress and shawl.'],
 whirl:['ref_whirl.jpg','the whirl of pages and time from the game.'],
 pukem:['ref_pukem_lof.jpg','the lof of the past in winter (Pukem), as it looks in the game.'],
 nowd:['now_dream.jpg','what this shot looks like now (code-drawn): to be replaced.'],
 nowp:['now_point.jpg','what this shot looks like now: to be replaced.'],
 noww:['now_wake.jpg','what this shot looks like now: to be replaced.']};
const STY=`Create a pixel-art illustration in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, rich but slightly muted colours, visible pixel clusters, no smooth gradients, no photographic detail. Widescreen 16:9, 2048 x 1152.`;
const SPR=`Create a pixel-art character picture in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, visible pixel clusters, no smooth gradients. The figure alone, whole, centred, on a flat pure green background (#00FF00), with nothing else in the picture: no ground, no shadow on the green, no glow spilling onto the green. Square, 1536 x 1536.`;
const NGOY=`NGOYMALCHEFE (keep him the same in every picture, as in the attached ref_kewun_end.jpg and ref_ngoymatulfe.png): the great forgetting given a body. A towering hooded figure with two long curved horns rising from the hood; inside the hood only darkness and two burning red-magenta eyes, no face; a long ragged cloak of near-black violet that frays into smoke-like tatters at the hem and floats above the ground; sleeves that end in long, thin, many-jointed clawed hands; violet light in the seams. He is never seen clearly: always half shadow.`;
const HERO=`The hero is chosen by the player, so the hero NEVER shows a face, and must not read as a boy or a girl: seen only from behind, in silhouette, or wrapped in a blanket or poncho.`;
const NOTXT=`No text, no letters, no numbers, no logos anywhere in the picture.`;
let n=0;
let fresh=false;const PART=t=>{kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H1(t));fresh=true};
const shot=(key,title,secs,anim,pr,refs)=>{n++;if(!fresh)kids.push(new Paragraph({children:[new PageBreak()]}));fresh=false;kids.push(H2(n+'. '+title+' · '+key));
  kids.push(P([B('In the film: '),secs]));kids.push(P([B('How it will move: '),anim]));kids.push(CODE(pr));
  txt.push('='.repeat(78)+'\n'+n+'. '+key+' · '+title+'\n'+'='.repeat(78)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>REF[r][0]).join(', ')]));for(const r of refs){kids.push(P([B(REF[r][0]),' · '+REF[r][1]]));kids.push(IMG(R+REF[r][0],360))}};

kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The opening film, illustrated',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 15 de diciembre de 2026')]));
kids.push(H1('What this is'));
kids.push(P('Twelve pictures that replace the code-drawn shots of the opening film (54 s): the nightmare, the waking, the four story cards and the title. Each prompt says where the picture goes in the film and how it will move once it is in (slow push-ins, parallax, rain, glow, the flying words), so you can judge whether a result will work.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures listed under each one; they are also in Kuyfi_opening_refs.zip.'));
kids.push(UL('Three of them (op_ngoy_low, op_ngoy_high, op_claw) are cut-outs on flat green, so they can move over the city. If Gemini adds a floor, a shadow or a glow on the green, ask again: "only the figure on pure flat green #00FF00".'));
kids.push(UL('The pairs op_wake_1 / op_wake_2 must be the same room from the same camera. Make op_wake_1 first, then attach it to the op_wake_2 chat and ask for an edit.'));
kids.push(UL('No words in any picture: the Mapudungun and the subtitles are written by the film itself, so they are always spelled right.'));
kids.push(UL('Send them back named as the headings say: op_dream_city, op_ngoy_low, and so on.'));
kids.push(H1('The film, shot by shot'));
for(const r of [['0:00','Kewün Newen II card (text only)'],['0:04','op_dream_city + op_ngoy_low → op_ngoy_high (the words fly into the portal)'],['0:12','op_dream_eyes (the dream looks back)'],['0:16','op_claw (he points at you) → white'],['0:20','op_wake_1 → op_wake_2 (you wake) → black'],['0:27','op_card_words, op_card_force, op_card_records, op_card_together'],['0:47','op_title']])kids.push(UL([B(r[0]+'  '),r[1]]));

PART('Part A · The nightmare');
shot('op_dream_city','The dream city','0:04 to 0:16, behind everything in the dream.',
 'A slow push-in with the camera drifting a little; rain and passing lights are added in code; the whole dream is tinted violet and darkened at the edges, like a memory.',
 STY+`\n\nThe place: a rooftop in a cyberpunk Santiago de Chile of the future, at night, in the rain, exactly the city of the attached ref_kewun_end.jpg: neon towers of cyan, magenta and amber, glowing screens that are empty, a tall glass tower at the right, the Andes dark behind under storm clouds, lightning far off. In the foreground the dark edge of a rooftop with a thin magenta light along it. The centre of the sky, above the rooftop, is EMPTY open storm sky (a portal will be drawn there), and the middle of the picture is empty too (Ngoymalchefe will float there): no figure, no person, no creature anywhere. Wet surfaces catch the neon. Heavy, moody, a little unreal, like a place seen in a dream.\n\n`+NOTXT,
 ['style','kend','city','nowd']);
shot('op_ngoy_low','Ngoymalchefe, arms lowered (cut-out)','0:04 to 0:07, floating over the rooftop.',
 'He bobs slowly in the air over op_dream_city; the cloak tatters are made to ripple in code.',
 SPR+`\n\n`+NGOY+`\n\nThe pose: floating upright, seen from the front, arms hanging at his sides with the clawed hands half open, head a little lowered, the eyes glowing dimly. The cloak hangs straight down and frays into tatters, with no feet.\n\n`+NOTXT,
 ['style','kend','ngoy']);
shot('op_ngoy_high','Ngoymalchefe, arms raised, casting (cut-out)','0:07 to 0:12: the stolen words pour from his hands into the portal.',
 'It cross-fades from op_ngoy_low as the arms rise; the flying words and the beams of light are added by the film.',
 SPR+`\n\n`+NGOY+`\n\nThe pose: the SAME figure, same size and position, now with both arms raised high and wide above his head, clawed hands open and spread, cloak flaring outward as if in a strong updraft, eyes blazing bright. Violet light pours upward from both palms in two streams (no letters in the light). He is pulling something out of the world.\n\n`+NOTXT,
 ['style','kend','ngoy']);
shot('op_dream_eyes','The dream looks back','0:12 to 0:15: the camera closes on him; he turns his eyes to YOU.',
 'A slow, uneasy push-in toward the eyes, with a faint shake; the eyes flare brighter in code.',
 STY+`\n\n`+NGOY+`\n\nThe shot: a close-up of Ngoymalchefe's hooded, horned head and shoulders in the rain, filling most of the picture, the neon city blurred and dark behind him, the violet portal glowing above the horns. Inside the hood, darkness and the two burning eyes, which are looking straight OUT of the picture, at the viewer. Rain runs off the horns. Menacing and quiet: the moment he notices that someone is watching.\n\n`+NOTXT,
 ['style','kend','ngoy']);
shot('op_claw','He points at you','0:15 to 0:16: he thrusts a claw at the viewer; the film then smashes to white.',
 'It rushes toward the camera (a fast zoom with motion smear) and then goes white.',
 STY+`\n\n`+NGOY+`\n\nThe shot: Ngoymalchefe thrusts one arm straight at the viewer and points one long clawed finger directly AT the camera, in extreme foreshortening: the hooked claw at the tip is huge and very close, nearly touching the lens, sharp and dark with a thin violet edge; behind it the hand, the long sleeve of tattered cloak, and further back his hooded head with the two burning eyes staring at us over the claw. The neon city is a dark blur behind. Rain streaks. A claw, not a fingernail: the tip is a curved dark talon. Terrifying, but not gory: no blood.\n\n`+NOTXT,
 ['style','kend','ngoy','nowp']);

PART('Part B · Waking');
shot('op_wake_1','The house at night, asleep','0:19.6 to 0:20.1: the white fades into this, a breath before you wake.',
 'Held, with the embers flickering and rain on the window in code; op_wake_2 cuts in on the jolt.',
 STY+`\n\n`+HERO+`\n\nThe place: the kuku's house in the present (the attached ref_kuku_house.jpg), the same room but at night, almost dark: plank walls, the wood stove with only a few red embers glowing through its little door, a thermos and a mate on the table, the kuku's chair empty, rain streaming down the window with cold blue night light coming through it and lying across the floor. Against the wall a low bed, and in it someone asleep, completely covered by a thick woven Mapuche blanket (red, black and white rhombus pattern), only a shape under the blanket, turned toward the wall: no face, no hair visible. Quiet, cold, the kind of dark just before something happens.\n\n`+NOTXT,
 ['style','house','noww']);
shot('op_wake_2','You wake','0:20.1 to 0:27: you bolt upright, breathing; then it fades to black.',
 'A tiny shake on the cut, then held while the shoulders rise and fall (done in code) and the rain keeps falling.',
 `Edit the attached picture (op_wake_1). Keep it EXACTLY the same picture: the same room, camera, light, colours and finish. Change only the sleeper: they have just sat bolt upright in bed, seen from BEHIND and a little to the side, the woven blanket still pulled up over their head and around their shoulders like a hood, so no face, no hair and no shape that says boy or girl can be seen; one hand clutches the blanket at the chest, the other is braced on the bed. Their back is tense; they are breathing hard. The cold window light falls across them.\n\n`+NOTXT,
 ['house']);

PART('Part C · The story cards');
kids.push(P('Each card holds the narration (written by the film over the picture) for about five seconds, so these are calm, wide pictures with a darker middle band where the text sits. The film slowly drifts across each one and lets fog and broken word-fragments float over them.'));
const CARD_NOTE=`The middle band of the picture (from about one third to two thirds of its height) should be darker and quieter, without important details, because white text will be written over it.`;
shot('op_card_words','The words keep disappearing','0:27 to 0:32 · «Amurpuley ti ngoyman. Ti Fütra Ngoyman cayó. Pero el kimün y las palabras siguen desapareciendo.»',
 'A slow sideways drift; the threads of light are made to stream upward in code.',
 STY+`\n\nThe scene: a Mapuche lof of today at dusk, near the coast of the south of Chile: houses of wood and zinc, a ruka, a fogón with people around it. An old woman is telling something to two children and a young man; from all of them, as they speak, the words rise out of their mouths as pale threads and little curls of golden light, and the higher they rise the greyer and thinner they become, fraying into mist and vanishing into the evening sky. The people do not see it happening. Seen from a little way off, wide, so no faces are large. Warm fire below, cold grey mist above.\n\n`+CARD_NOTE+`\n\n`+NOTXT,
 ['style','house','cast']);
shot('op_card_force','The force no one sees','0:32 to 0:38 · «Nadie la ve. Pero quien conoció al Ngoymalchefe la reconoce: una fuerza que roba kimün y nemül.»',
 'A very slow push-in; the shape in the fog is faded in and out in code so it is there one moment and gone the next.',
 STY+`\n\nThe scene: the same coast at night, a wide view over the lof and the sea road, thick fog rolling in from the sea. In the fog, enormous and barely visible, the mist itself takes the shape of a hooded figure with two long curved horns (Ngoymalchefe, as in the attached ref_ngoymatulfe.png), faint, transparent, almost lost in the fog: one must look twice to see it. From the windows of the houses below, thin threads of warm light are being drawn up into the fog toward it. On the road, an old woman (from behind) has stopped and turned toward the fog; she recognises it.\n\n`+CARD_NOTE+`\n\n`+NOTXT,
 ['style','ngoy','kend']);
shot('op_card_records','Only in the records of before','0:38 to 0:44 · «A este paso, el mapudungun solo existirá en el pasado. Ya hay quienes solo pueden buscarlo en lo escrito y lo contado de antes.»',
 'A slow push-in toward the cassette recorder; the lamp flickers in code.',
 STY+`\n\nThe scene: a close still life on an old wooden table at night, lit by one small lamp, everything around in darkness: an old handwritten notebook lying open with faded ink, a stack of yellowed papers tied with string, an old portable cassette recorder with its tape window, three cassettes with handwritten labels (the labels blank, no letters), an old black-and-white photograph of a group of people in a gathering, too small and faded to see any faces, and an old person's wrinkled hands (the kuku's) holding a cassette carefully, as if it were the last of something. At the edges of the papers the ink is fading into grey mist.\n\n`+CARD_NOTE+`\n\n`+NOTXT,
 ['style','house','cast']);
shot('op_card_together','This time you cannot do it alone','0:44 to 0:47 · «Esta vez no puedes solo.»',
 'A slow rise up the picture toward the light; the figures of the past fade in one by one in code if Gemini paints them as faint silhouettes.',
 STY+`\n\n`+HERO+`\n\nThe scene: dawn on the sea road. The hero, seen from behind, small, a woven headband and a poncho, stands looking toward a swirling whirl of pages and light where the road meets the horizon (like the attached ref_whirl.jpg, far away). On both sides of the hero, faint and made of pale snow-light, figures from another time walk beside them: a young woman carrying a bundle of firewood on her back, an old man with a walking stick, two children, a lonko; all seen from behind or in profile, translucent, like memories walking with the living. The hero is not alone.\n\n`+CARD_NOTE+`\n\n`+NOTXT,
 ['style','whirl','pukem']);

PART('Part D · The title');
shot('op_title','The title backdrop','0:47 to 0:54, under «Kuyfi Mapu · Kewün Newen II · Ti kewün ta newen».',
 'A slow pull-back with the two halves drifting a little apart (parallax); snow on the left, rain on the right, added in code.',
 STY+`\n\nThe picture is two times joined in one landscape. On the LEFT, the past: a snowy Mapuche lof in winter under a pale dawn sky, rukas with smoke rising from their roofs, a few pewen trees standing as scenery on the hills, the white mountains behind (as in the attached ref_pukem_lof.jpg). On the RIGHT, the future: the neon Santiago of the attached ref_future_city.jpg at night in the rain, its towers glowing cyan and magenta. In the CENTRE, where the two meet, a great slow whirl of pale pages and threads of light (as in ref_whirl.jpg) binds the two halves together, as if time itself were being stitched. The middle of the picture, horizontally, is calmer and a little darker so the title can be written over it.\n\n`+NOTXT,
 ['style','pukem','city','whirl']);

fs.writeFileSync(OUT+'opening_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}},title:{run:{font:F,size:40,bold:true,color:G},paragraph:{spacing:{before:0,after:120},keepNext:true}},heading1:{run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}},heading3:{run:{font:F,size:23,bold:true,color:G},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_opening_film_Gemini.docx',b);console.log('ok',n,'prompts')});
