const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_machi/';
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


const LAY=`LAYOUT (copy IMAGE 1's layout, order and poses exactly): ONE image, 1024 x 1024 pixels, 4 columns x 3 rows of equal cells, one figure centred in each cell, twelve figures in all.
Row 1: walking TOWARD the viewer (front view). Row 2: walking to the LEFT (side view, facing the left edge). Row 3: walking AWAY from the viewer (back view).
In every row: frame 1 standing, feet together, arms at the sides; frame 2 the right foot forward and the left arm swinging forward; frame 3 standing again; frame 4 the left foot forward and the right arm swinging forward. The feet, arms and hem must visibly move in frames 2 and 4. The face, hair, clothes and jewellery are the same drawing in all twelve.
All twelve at the SAME scale, the same height as the woman in IMAGE 1, with the feet on one ground line in each row.`;
const STY=`STYLE: match IMAGE 1 exactly in finish and pixel size: 16-bit SNES pixel art like Chrono Trigger's overworld, big head and short body, crisp hard pixels, a dark one-pixel outline, two or three tones per colour, lit from the upper left. No blur, no gradients, no anti-aliasing, no painterly rendering.`;
const RUL=`RULES: a flat, solid pure magenta (#FF00FF) background edge to edge and nothing else: no ground, no shadow, no text, no numbers, no frame, no lines between the cells. Leave at least 16 px of magenta around every figure. No magenta, pink or purple on the figure. The hands are EMPTY in every frame: no drum, no staff, no plants, no bag. No feathers, no face paint, no mask, no glowing eyes, no magic. This is a respected healer on an ordinary day, not a ceremony and not a costume.`;
const A=['ref_machi.png','IMAGE 1: the machi in the game now: the layout, size, poses and finish to copy (not her face or her clothes)',250];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Machi',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 22 December 2026')]));
kids.push(H1('What is in here'));
kids.push(P('The eight machi already look different from each other: the same painted sheet with other cloth, headbands and hair, shown here from left to right (Pukem lof, Wente lof, Ketrawe, Trafkintuwe, Kachilla mapu, Rimü lof, Ellkachi Mapu, today\'s lof).'));
kids.push(IMG(R+'machi_now.png',560,260));
kids.push(P('These three prompts give three of them a face and body of their own:'));
kids.push(UL('Prompt 1: an old machi, for Rimü lof.'));
kids.push(UL('Prompt 2: a machi who is a man, for Kachilla mapu.'));
kids.push(UL('Prompt 3: a young machi, for today\'s lof.'));
kids.push(H1('How to use this document'));
kids.push(UL('A new Gemini chat for each prompt. Attach the pictures shown right under it, in that order (also in docs/refs_machi/ in the repo).'));
kids.push(UL('Please check the clothes in the prompts before you run them: they are my description, not taken from a source.'));
kids.push(UL('Before accepting a picture, check: twelve figures, the feet move in columns 2 and 4 of every row, row 2 faces left, the hands are empty, and the clothes are the same in all three rows.'));
kids.push(UL('Send them back with the file name in each heading.'));
kids.push(H1('The prompts'));
prompt('1 · The old machi (Rimü lof) · ow_machi_rimu.png',`Draw a walk-cycle sprite sheet of a NEW character, in the layout, size and style of IMAGE 1.

CHARACTER: an old Mapuche machi, a woman of about seventy-five. Small, slightly stooped, calm and strong. A round face with clear wrinkles around the eyes and mouth, brown skin, dark eyes. IMAGE 2 shows how old people are drawn in this game: use it only for the age of the face and the posture.
COSTUME LOCK (the same in every frame): white hair in two long thin braids that fall in front over the shoulders; a dark blue headscarf tied over the top of the head and knotted at the back, with a narrow silver chain of small round discs across the forehead; a black wool dress to the ankles; a deep wine-red wool shawl over both shoulders, closed at the chest with a round silver pin; one long silver breast ornament of linked plates hanging from the pin; a woven red-and-black belt; brown leather shoes.

`+LAY+`

`+STY+`

`+RUL,[A,['ref_elder2.png','IMAGE 2: an old person in this game: only for the age and the posture',250]]);
prompt('2 · A machi who is a man (Kachilla mapu) · ow_machi_kach.png',`Draw a walk-cycle sprite sheet of a NEW character, in the layout, size and style of IMAGE 1.

CHARACTER: a Mapuche machi who is a man of about fifty. Broad shoulders, a kind, tired face, brown skin, dark eyes, no beard. He is a healer, not a warrior and not a chief: do not copy the man in IMAGE 2, use him only for how adult men's bodies are drawn in this game.
COSTUME LOCK (the same in every frame): black hair to the shoulders with some grey at the temples; a light blue headscarf folded into a wide band around the head and knotted at the back, with two short tails; a cream wool shirt with long sleeves; a dark teal wool shawl over both shoulders, closed at the chest with a round silver pin; a long black wool cloth wrapped around the waist down to the shins; a woven orange-and-black belt; brown leather sandals.

`+LAY+`

`+STY+`

`+RUL,[A,['ref_lonko.png','IMAGE 2: an adult man in this game: only for the build',250]]);
prompt('3 · The young machi (today\'s lof) · ow_machi_lof.png',`Draw a walk-cycle sprite sheet of a NEW character, in the layout, size and style of IMAGE 1.

CHARACTER: a young Mapuche machi of today, a woman of about twenty-five. Upright, attentive, a slight smile. An oval face, brown skin, dark eyes. Clearly younger than the woman in IMAGE 1, and clearly an adult, not a child.
COSTUME LOCK (the same in every frame): straight black hair in one thick braid that falls down the middle of the back; a silver headband of small linked discs across the forehead, with a narrow red ribbon tied at the back; small silver earrings; a plain white blouse with long sleeves; over it a black wool dress to just below the knee, pinned at one shoulder; a silver breast ornament; a woven red-and-white belt; black stockings; modern plain dark leather ankle boots.

`+LAY+`

`+STY+`

`+RUL,[A]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_machi_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_machi.txt','Kuyfi Mapu · Machi · prompts for Gemini (see docs/Kuyfi_Mapu_machi_Gemini.docx)\n\n'+txt.join('\n'));console.log('ok')});
