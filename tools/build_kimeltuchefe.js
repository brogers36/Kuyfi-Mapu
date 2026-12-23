const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_kimeltuchefe/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:120},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3D1E'})])});
const IMG=(f,w,maxh=300)=>{const sz=cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);let h=Math.round(w*sz[1]/sz[0]);if(h>maxh){w=Math.round(w*maxh/h);h=maxh}
  return new Paragraph({spacing:{after:120},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(f),transformation:{width:w,height:h}})]})};
const kids=[],txt=[];
const prompt=(name,pr,refs)=>{kids.push(H2(name));kids.push(CODE(pr));txt.push('='.repeat(70)+'\n'+name+'\n'+pr+'\n');
  if(refs.length)kids.push(P([B('Attach: '),refs.map(r=>r[0]).join(', ')]));for(const [f,cap,w] of refs){kids.push(P([B(f),' · '+cap],{keepNext:true}));kids.push(IMG(R+f,w||300))}};


const WHO=`CHARACTER: the Kimeltuchefe, a Mapuche teacher of long ago, exactly the woman in IMAGE 1. An adult, calm and kind, sure of herself. She is a teacher, not a warrior: she has no weapon, and she never makes a fist.
COSTUME LOCK (copy exactly from IMAGE 1, in every frame): long black hair, one braid falling in front over the shoulder; a red headband knotted at the back of the head with two short tails; small pale round earrings; a mustard-gold dress to just below the knee, with long sleeves, brown and cream woven trim at the cuffs and hem, and brown lacing at the chest; a cream-and-brown woven belt; a small square cream pouch at the hip; dark leggings; brown leather shoes.
HER BOOK (the only object she carries): a thick handmade book the size of her torso, with dark red leather covers, cream pages, and a spine sewn with thick red wool thread, one short end of the thread hanging loose. No title, no letters and no drawings on the cover. On the open pages the writing is only short brown dashes, never real letters.`;
const STY=`STYLE: 16-bit SNES pixel art like Chrono Trigger's battle sprites, matching IMAGE 2 exactly in finish, proportions and pixel size: crisp hard pixels, a dark one-pixel outline, three-step shading lit from the upper left, at most 28 colours. No blur, no gradients, no anti-aliasing, no painterly rendering. Light is drawn as small clusters of solid pixels, not as a glow.`;
const RUL=`RULES: a flat, solid pure magenta (#FF00FF) background edge to edge and nothing else: no ground, no shadow, no text, no labels, no numbers, no frame, no lines between the cells. Leave at least 16 px of magenta around everything in its cell. No magenta, pink or purple inside the figures or the light.`;
const TEA=['ref_kimeltuchefe.png','IMAGE 1: the Kimeltuchefe as she is in the game now (her walking sheet): the design to copy',250],NAW=['ref_nawel_battle.png','IMAGE 2: Nawel\'s battle sheet: the size, proportions, angle and finish to match',250];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Kimeltuchefe',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 22 December 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('Prompt 1: her four battle poses. She keeps the look she already has in the game.'));
kids.push(UL('Prompt 2: her book, the Kimeltuwe chillka: closed, open, teaching, and one loose leaf. The book takes her turn in Santiago, and the leaf is what the player finds on the map.'));
kids.push(UL('There is no hurt pose: the wekufü never reach her.'));
kids.push(H1('How to use this document'));
kids.push(UL('A new Gemini chat for each prompt, in order. Attach the pictures shown right under it, in that order (also in docs/refs_kimeltuchefe/ in the repo).'));
kids.push(UL('For prompt 2, attach the sheet you accepted from prompt 1, so that the book is the same one.'));
kids.push(UL('Before accepting a picture, check: she faces left in all four cells, she is the same size with her feet on the same line, the headband is red, and there are no real letters anywhere.'));
kids.push(UL('Send them back with the file name in each heading.'));
kids.push(H1('The prompts'));
prompt('1 · Her battle poses · kimeltuchefe_battle.png',`Draw ONE image: the battle sheet of the woman in IMAGE 1, in the style and at the size of IMAGE 2.

LAYOUT: 1024 x 1024 pixels, 2 columns x 2 rows of equal 512 x 512 cells. In every cell she faces LEFT, toward the enemy, in a three-quarter view, like the boy in IMAGE 2. She is a little taller than he is, the same height in all four cells, with her feet on the same line in all four.

CELL 1 (top left), READY: standing upright and calm, feet a little apart, the closed book held against her chest with both arms, looking to the left.
CELL 2 (top right), TEACHING: one step forward to the left, the open book lying on her left forearm, her right arm stretched out to the left with the palm open, her mouth open, speaking. Three small pale-gold lozenges of light (the words, with NO letters on them) fly from her hand to the left.
CELL 3 (bottom left), REMEMBERING: standing still, eyes closed, a gentle smile, the open book held up in front of her with both hands. Five or six small pale-gold lozenges (no letters on them) rise from the pages.
CELL 4 (bottom right), NOT YET: patient, not angry: head tilted to one side, eyebrows raised, a small half smile, the closed book under her left arm, her right hand raised with one finger up.

`+WHO+`

`+STY+`

`+RUL+`

Before you answer, check that all four frames show the same woman, in the costume of IMAGE 1, facing left, with the same book.`,[TEA,NAW]);
prompt('2 · Her book · kimeltuwe_chillka.png',`Draw ONE image: four pictures of the book that the woman in the attached sheet carries.

LAYOUT: 1024 x 1024 pixels, 2 columns x 2 rows of equal 512 x 512 cells, each thing centred in its cell and seen from the front, slightly from above. The book is the same size in the first three cells. Only the book: no hands, no person, no table.

CELL 1 (top left): the book closed, standing at a slight angle so that both the cover and the spine can be seen.
CELL 2 (top right): the book open, floating flat, both pages showing.
CELL 3 (bottom left): the book open, exactly as in cell 2, with one page half turned and five small pale-gold lozenges of light rising from it (they stand for words; NO letters on them).
CELL 4 (bottom right): one loose leaf torn from the book, alone, about half as wide as the open book: a cream page with slightly ragged edges, one corner curled, short brown dashes for writing, and a small red mark at the top where the lesson begins.

THE BOOK (copy it exactly from the attached sheet): a thick handmade book with dark red leather covers, cream pages, and a spine sewn with thick red wool thread, one short end of the thread hanging loose. No title, no letters and no drawings on the cover. The writing on the pages is only short brown dashes, never real letters.

STYLE: 16-bit SNES pixel art like Chrono Trigger's, matching the attached sheet exactly in finish and pixel size: crisp hard pixels, a dark one-pixel outline, three-step shading lit from the upper left, at most 20 colours. No blur, no gradients, no anti-aliasing, no painterly rendering. Light is drawn as small clusters of solid pixels, not as a glow.

`+RUL,[]);
kids.push(P([B('Attach: '),'kimeltuchefe_battle.png, the sheet you accepted from prompt 1 (it does not exist yet, so it is not shown here).']));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_kimeltuchefe_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_kimeltuchefe.txt','Kuyfi Mapu · Kimeltuchefe · prompts for Gemini (see docs/Kuyfi_Mapu_kimeltuchefe_Gemini.docx)\n\n'+txt.join('\n'));console.log('ok')});
