const fs=require('fs');const D=require('docx');const cp=require('child_process');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType,Table,TableRow,TableCell,WidthType,BorderStyle}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_opening2/',OUT='/home/claude/Kuyfi-Mapu/docs/';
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
 kend:['ref_kewun_end.jpg','the last shot of Kewün Newen: how Ngoymalchefe looked.'],
 city:['op_dream_city.jpg','your dream city: the picture to edit.'],
 low:['op_ngoy_low.jpg','Ngoymalchefe with his arms lowered, as already drawn: same figure, same size.'],
 high:['op_ngoy_high_now.jpg','the arms-raised picture now: the flames run off the top edge and are cut.'],
 now:['now_energy.jpg','how the film joins them now: the cut flames and the drawn streams do not match.']};
const STY=`Create a pixel-art illustration in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, rich but slightly muted colours, visible pixel clusters, no smooth gradients, no photographic detail. Widescreen 16:9, 2048 x 1152.`;
const SPR=`Create a pixel-art character picture in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, visible pixel clusters, no smooth gradients. The figure alone, whole, centred, on a flat pure green background (#00FF00), with nothing else in the picture: no ground, no shadow on the green, no glow spilling onto the green. Square, 1536 x 1536.`;
const NGOY=`NGOYMALCHEFE (keep him the same in every picture, as in the attached ref_kewun_end.jpg and ref_ngoymatulfe.png): the great forgetting given a body. A towering hooded figure with two long curved horns rising from the hood; inside the hood only darkness and two burning red-magenta eyes, no face; a long ragged cloak of near-black violet that frays into smoke-like tatters at the hem and floats above the ground; sleeves that end in long, thin, many-jointed clawed hands; violet light in the seams. He is never seen clearly: always half shadow.`;
const HERO=`The hero is chosen by the player, so the hero NEVER shows a face, and must not read as a boy or a girl: seen only from behind, in silhouette, or wrapped in a blanket or poncho.`;
const NOTXT=`No text, no letters, no numbers, no logos anywhere in the picture.`;
let n=0;
const shot=(key,title,secs,why,pr,refs)=>{n++;if(n>1)kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2(n+'. '+title+' · '+key));
  kids.push(P([B('In the film: '),secs]));kids.push(P([B('Why: '),why]));kids.push(CODE(pr));
  txt.push('='.repeat(78)+'\n'+n+'. '+key+' · '+title+'\n'+'='.repeat(78)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>REF[r][0]).join(', ')]));for(const r of refs){kids.push(P([B(REF[r][0]),' · '+REF[r][1]]));kids.push(IMG(R+REF[r][0],360))}};
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The opening film: the magic, redrawn',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 15 de diciembre de 2026')]));
kids.push(P('In op_ngoy_high the violet flames rise off the top of the picture and are cut by its edge, so in the film the energy looks chopped where his fire ends and the streams drawn in code begin. These two pictures replace that moment with energy painted whole, from his hands into the portal.'));
kids.push(UL('Make 1 first. It is an edit of your own dream city, so the rooftop, the towers and the camera stay exactly the same and the film can cross-fade into it.'));
kids.push(UL('2 is the same moment as a cut-out on green, kept for a slow float and breathing. Its flames must end INSIDE the picture: there must be green above them.'));
kids.push(UL('Send them back as op_dream_cast and op_ngoy_high.'));
shot('op_dream_cast','The casting, painted whole','0:07 to 0:14: the film cross-fades from the city with him floating to this, and the stolen words (written by the film) fly up the streams.',
 'The energy is one painted thing from his fingers to the portal, so nothing is cut or joined.',
 `Edit the attached picture (op_dream_city). Keep it EXACTLY the same picture: the same rooftop, towers, neon signs, mountains, storm, rain, camera, colours and pixel-art finish. Add two things.\n\n1. NGOYMALCHEFE, floating in the middle of the picture above the rooftop, the same figure as in the attached op_ngoy_low.jpg and ref_kewun_end.jpg: a towering hooded figure with two long curved horns, two burning red-magenta eyes in the darkness of the hood and no face, a ragged near-black violet cloak that frays into smoky tatters at the hem, floating with no feet. His arms are raised high and wide above his head, the long clawed hands open.\n\n2. HIS MAGIC: from the open claws of BOTH hands, violet fire rises in two great streams of twisting light and energy, unbroken from the fingertips all the way up, curving inward over his horns, and pouring into a swirling violet portal high in the storm sky above his head (rings of violet light around a dark centre, like a vortex). The two streams join the portal at its centre, where the light flares white-violet. The streams are wide and bright at his hands, narrower and brighter as they rise, with sparks and wisps around them. Every part of both streams and of the portal is inside the picture: nothing touches or is cut by the edges.\n\nLeave the upper-middle sky between the streams a little darker and clear, because the film will write small floating words there. No text, no letters, no numbers, no logos anywhere in the picture.`,
 ['city','low','kend','high','now']);
shot('op_ngoy_high','Arms raised, casting (cut-out, redrawn)','0:06 to 0:07, the moment his arms finish rising, before the cross-fade.',
 'The old one has its flames cut by the top edge of the picture.',
 `Create a pixel-art character picture in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, visible pixel clusters, no smooth gradients. The figure alone, whole, on a flat pure green background (#00FF00), with nothing else in the picture: no ground, no shadow on the green, no glow spilling onto the green. Portrait, 1536 wide by 2048 tall.\n\nNGOYMALCHEFE exactly as in the attached op_ngoy_low.jpg (same figure, same proportions, same colours): towering, hooded, two long curved horns, burning red-magenta eyes and no face, a ragged near-black violet cloak fraying into tatters at the hem, floating.\n\nThe pose: both arms raised high and wide above his head, clawed hands open, cloak flaring outward. From each open hand a tongue of violet fire rises and curls inward, about as tall as his head and horns together, ending in a soft point of light. THE WHOLE FIGURE AND BOTH FLAMES MUST FIT INSIDE THE PICTURE, with a wide band of empty green (at least a fifth of the picture) ABOVE the highest flame tip, and green on both sides of the hands. Nothing may touch or be cut by any edge.\n\nNo text, no letters, no numbers, no logos anywhere in the picture.`,
 ['style','low','high']);
fs.writeFileSync(OUT+'opening_magic_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}},title:{run:{font:F,size:40,bold:true,color:G},paragraph:{spacing:{before:0,after:120},keepNext:true}},heading1:{run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}},heading3:{run:{font:F,size:23,bold:true,color:G},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_opening_magic_Gemini.docx',b);console.log('ok',n,'prompts')});
