const fs=require('fs');const D=require('docx');const cp=require('child_process');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType,Table,TableRow,TableCell,WidthType,BorderStyle}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_flashback/',OUT='/home/claude/Kuyfi-Mapu/docs/';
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
 f1:['ref_form1_veil.png','form 1, Ti Fütra Ngoymalchefe: the veil of fog with eyes (its battle sprite in Kewün).'],
 f2:['ref_form2_colossus.png','form 2, Fütra Ngoymalchefe: the stone colossus held together by light.'],
 f3:['ref_form3_heart.png','form 3, Ngoymalchefe ñi piwke: the stone heart.'],
 f4:['ref_form4_dumin.png','form 4, Füta Dumiñ: the hooded, horned darkness (the same figure as in the dream).'],
 f5:['ref_form5_true.png','form 5, Rüf Fütra Ngoymalchefe: the true form, enthroned, antlered.'],
 low:['op_ngoy_low.jpg','the opening film\'s Ngoymalchefe (Füta Dumiñ), already drawn: keep him identical.'],
 cv:['ref_credits_veil.jpg','Kewün\'s credits: form 1.'],
 cd:['ref_credits_dumin.jpg','Kewün\'s credits: form 4.'],
 ct:['ref_credits_true.jpg','Kewün\'s credits: form 5.'],
 ngen:['ref_ngen.jpg','the ngen of Kewün Newen, as players know them.']};
const COMMON=`Create a pixel-art illustration in exactly the style of the attached title picture (style.png): a detailed 16-bit-era pixel painting, rich but slightly muted colours, visible pixel clusters, no smooth gradients, no photographic detail. Widescreen 16:9, 2048 x 1152.

THE PLACE (the same in every flashback): the Heart of the Fog, the hall at the bottom of the land of forgetting where the last battle of Kewün Newen was fought. A vast underground hall of dark stone whose walls are carved all over with rows of signs and patterns (no readable letters), half buried in fog that does not drift but lies piled up like centuries. Cold violet and grey light, deep shadows, a faint dark red glow in the depths.

THE HERO is chosen by the player, so the hero is seen only FROM BEHIND and small, a silhouette with a woven headband and a short poncho, never a face and nothing that says boy or girl. The hero's words are light: when the hero speaks, threads and sparks of warm golden light fly from them.

These are memories seen in a nightmare: a little blurred at the edges, as if remembered.`;
const NOTXT=`No text, no letters, no numbers, no logos anywhere in the picture.`;
let n=0;
const shot=(key,title,secs,pr,refs)=>{n++;if(n>1)kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2(n+'. '+title+' · '+key));
  kids.push(P([B('In the film: '),secs]));kids.push(CODE(pr));
  txt.push('='.repeat(78)+'\n'+n+'. '+key+' · '+title+'\n'+'='.repeat(78)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>REF[r][0]).join(', ')]));for(const r of refs){kids.push(P([B(REF[r][0]),' · '+REF[r][1]]));kids.push(IMG(R+REF[r][0],360))}};
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The opening film: flashbacks of the last battle',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 15 de diciembre de 2026')]));
kids.push(H1('What this is'));
kids.push(P('The nightmare will open with the last battle of Kewün Newen, remembered in flashes: the five forms of the great forgetting, one after another, and the ngen rising to end it. Then the dream slides into the rooftop over the future Santiago, where Ngoymalchefe was not finished after all.'));
kids.push(P('In the film each flashback lasts about one and a half seconds: a slow push-in, the dream tint, a white flicker between them, a heartbeat under them, and a word of Mapudungun from the battle written over some. The six together add about nine seconds before the rooftop.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt, with the pictures listed under it (also in Kuyfi_flashback_refs.zip).'));
kids.push(UL('The forms must look like the ones players fought: each prompt attaches that form\'s sprite from Kewün and, where there is one, its picture from Kewün\'s credits.'));
kids.push(UL('Send them back named op_fb_1 to op_fb_6.'));
shot('op_fb_1','The veil','the first flash: the hall, and the enemy that has no shape.',
 COMMON+`\n\nThe moment: the hero, small and from behind in the lower part of the picture, has just come into the hall. Ahead, filling most of the picture, the first form of the great forgetting, Ti Fütra Ngoymalchefe (as in the attached ref_form1_veil.png and ref_credits_veil.jpg): an enormous mass of churning dark fog and smoke with long ragged tendrils like arms, and two pale cold eyes glowing inside it. It has no fixed shape; it seems to breathe. The fog of the hall flows into it.\n\n`+NOTXT,['style','f1','cv']);
shot('op_fb_2','The stone body','the second flash: the veil tears and a colossus stands up.',
 COMMON+`\n\nThe moment: the veil of fog has torn from top to bottom, and behind it stands the second form, Fütra Ngoymalchefe (as in the attached ref_form2_colossus.png): a colossus of dark mossy stone, block upon block, held together only by a cold green-white light that glows between all its joints and in carved marks on its body, with two eyes like dead moons. It raises one huge stone fist wrapped in all the fog of the hall, about to bring it down. Between it and the hero hangs a shimmering barrier of stolen light. The hero, from behind, stands firm, golden light gathering around them.\n\n`+NOTXT,['style','f2']);
shot('op_fb_3','The heart','the third flash: the colossus falls apart; its heart beats.',
 COMMON+`\n\nThe moment: the colossus has crumbled into a field of fallen blocks. Among them, rising out of the rubble, the only thing that held it together: Ngoymalchefe ñi piwke (as in the attached ref_form3_heart.png), an enormous heart of dark red stone wrapped in roots and patches of grey crust, with one great eye in its centre, beating slowly. With every beat a ring of grey dust spreads out. The hero, from behind, sends a stream of golden light at it, and cracks of light are opening in the crust.\n\n`+NOTXT,['style','f3']);
shot('op_fb_4','Pure night','the fourth flash: the heart splits, and what comes out is the figure of the dream.',
 COMMON+`\n\nThe moment: the stone heart has split in two and lies open, and out of the crack pours pure night: the fog folds inward and rises into Füta Dumiñ, the great darkness of the forgetting, which is EXACTLY the hooded, horned figure of the attached op_ngoy_low.jpg and ref_form4_dumin.png (same hood, same curved horns, same two burning red eyes and no face, same ragged near-black violet cloak fraying into smoke). It towers over the hall, still half made of the night pouring out of the broken heart. Even the stone floor around it fades into shadow. The hero, from behind, is small before it.\n\n`+NOTXT,['style','f4','low','cd']);
shot('op_fb_5','The true form','the fifth flash: the night splits like a curtain, and the great forgetting shows what it really is.',
 COMMON+`\n\nThe moment: the darkness has split open like a rotten curtain, and behind it waits the true form, Rüf Fütra Ngoymalchefe (as in the attached ref_form5_true.png and ref_credits_true.jpg): an immense still figure seated cross-legged on a stone throne-pedestal like a statue of a god, with a crown of fog shaped like great antlers, an animal skull-like face with one enormous dead eye and a mouth like a bottomless cave. From all directions, streams of small glowing golden sparks (the words of the world) are being drawn into its mouth. The hero, tiny, from behind, stands at the foot of the throne, light still burning around them.\n\n`+NOTXT,['style','f5','ct']);
shot('op_fb_6','The ngen rise','the last flash: the victory players remember, and the one thing that escaped it.',
 COMMON+`\n\nThe moment: the great forgetting has fallen. The hall is breaking open to the sky; great rays of light pour down. Around the fallen true form, the ngen of the lands have risen, tall and luminous, as in the attached ref_ngen.jpg (the woman of water, the tree being, the forest being with leaf hair, the woman of white wind, the golden woman, and the red warrior with two spears), and the true form is dissolving into their light. The hero, from behind, watches. And, easy to miss, in a dark corner at the edge of the picture, a single thin wisp of black smoke with two tiny red points of light is slipping away through a crack in the stone, escaping the light.\n\n`+NOTXT,['style','ngen','f5','low']);
fs.writeFileSync(OUT+'opening_flashback_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}},title:{run:{font:F,size:40,bold:true,color:G},paragraph:{spacing:{before:0,after:120},keepNext:true}},heading1:{run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}},heading3:{run:{font:F,size:23,bold:true,color:G},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_opening_flashbacks_Gemini.docx',b);console.log('ok',n,'prompts')});
