const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_push/';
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



const LAY=`LAYOUT: ONE image, 1024 x 1024 pixels, 2 columns x 2 rows of equal cells. One object centred in each cell, all four at the SAME scale. Each object fills a SQUARE of about 360 x 360 pixels: as wide as it is tall, because in the game it takes up exactly one square of the floor.`;
const VIEW=`VIEW: the high three-quarter view of 16-bit role-playing games, looking down at the object from the front (IMAGE 2 and IMAGE 3 show the game's view). You see its TOP and, below it, its FRONT face. The sides are straight up and down, never turned at an angle, never isometric. It sits flat on the ground and looks heavy, but a person could push it.`;
const STY=`STYLE: match the floors, doors and chests in the attached pictures: detailed 16-bit SNES pixel art, crisp hard pixels, a dark one-pixel outline, three or four tones per colour, lit from the upper left. No blur, no gradients, no photo texture. It must still read clearly when it is reduced to 48 x 48 pixels: big simple shapes, few small details.`;
const RUL=`RULES: a flat, solid pure magenta (#FF00FF) background edge to edge and nothing else: no ground, no cast shadow, no text, no numbers, no frame, no lines between the cells. At least 40 px of magenta around every object. No magenta, pink or purple in the objects. No faces, letters, symbols or carved figures on them. IMAGE 1 is the old plain block that these replace: copy only its size on the floor, not its look.`;
const A=['ref_block.png','IMAGE 1: the grey block in the game now, enlarged (only for its size on the floor; this is what we are replacing)',190];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Things you push',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 22 December 2026')]));
kids.push(H1('What is in here'));
kids.push(P('The grey block you push onto the round plates is the same plain square everywhere, even where the game calls it a log or a sack. These two prompts replace it with eight painted ones, one for each place:'));
kids.push(UL('Prompt 1: the mountain stone (Lil and Wechun), the ice-cave stone (Ifünche ñi lolo), the ash stone (Trufken ñi lolo) and the fired stone (Lüpümfe ñi lolo).'));
kids.push(UL('Prompt 2: the worn stone of the fog cave (Ngoyman ñi lolo), the forest log (Mawida rüpü), the log gnawed by the koypu (Koypu ñi lolo) and the sack of wheat (Pilwa).'));
kids.push(H1('How to use this document'));
kids.push(UL('A new Gemini chat for each prompt. Attach the pictures shown right under it, in that order (also in docs/refs_push/ in the repo).'));
kids.push(UL('Before accepting a picture, check: four objects, each about as wide as it is tall, seen from the front and a little above (not from a corner), the same size as each other, plain magenta behind.'));
kids.push(UL('Send them back with the file name in each heading. I will show you a preview in the game before they go in.'));
kids.push(H1('The prompts'));
prompt('1 · The four stones · push_stones_1.png',`Draw four different heavy stone blocks for a 16-bit role-playing game. Each one is pushed along the floor by the player.

`+LAY+`

Top left, THE MOUNTAIN STONE: a rough squared boulder of light grey-brown granite with rounded corners, a flat top, two or three broad chips on the front, a little yellow-green lichen on one corner. Outdoors, on pale dry earth (IMAGE 2).
Top right, THE ICE-CAVE STONE: a squared block of cold blue-grey stone, a thin crust of white frost along the top edges and three short icicles hanging from the front edge. For the grey stone floor of IMAGE 3; lighter than that floor so it stands out.
Bottom left, THE ASH STONE: a squared block of dark charcoal-grey stone, its top covered with a soft layer of pale ash that spills a little over the front edge, one crack across the front. For the brown ashy floor of IMAGE 4.
Bottom right, THE FIRED STONE: a squared block of dark, almost black burnt stone with a few thin glowing orange cracks on the front, reddish on its edges. For the orange clay floor of IMAGE 5; clearly darker than that floor.

`+VIEW+`

`+STY+`

`+RUL,[A,['ref_k_lil.png','IMAGE 2: the mountain place',300],['ref_kd2.png','IMAGE 3: the ice cave',300],['ref_kt2.png','IMAGE 4: the ash cave',300],['ref_kw1b.png','IMAGE 5: the fire cave',300]]);
prompt('2 · The worn stone, the two logs and the sack · push_stones_2.png',`Draw four different heavy objects for a 16-bit role-playing game. Each one is pushed along the floor by the player.

`+LAY+`

Top left, THE WORN STONE: a squared block of pale grey stone, very old, its corners worn round and its surface rubbed smooth and blank, as if something had been wiped off it; one shallow hollow in the front. For the misty floor of IMAGE 2; the game lays its own mist over it, so draw it in plain light grey, not in blue or violet.
Top right, THE FOREST LOG: a short, very thick section of tree trunk standing upright, about as wide as it is tall. The top shows the cut wood with its rings in warm light brown; the front shows dark brown bark with a patch of green moss.
Bottom left, THE GNAWED LOG: a short, very thick section of willow trunk standing upright, about as wide as it is tall, stripped of most of its bark by a coypu: pale yellow wood with many short parallel tooth marks, a gnawed notch in the middle of the front, a strip of wet dark bark left on one side, a little mud at the bottom. For the green floor of IMAGE 3. It must not look like the forest log.
Bottom right, THE SACK OF WHEAT: one big, full, square-looking sack of coarse undyed wool cloth, in cream and light brown, tied at the top with a brown cord, a few golden grains showing at the mouth. No writing or stamps on it. For the dark brown floor of IMAGE 4.

`+VIEW+`

`+STY+`

`+RUL,[A,['ref_kp_fd2.png','IMAGE 2: the fog cave, with the game\'s mist over it',300],['ref_kv_koypu.png','IMAGE 3: the coypu\'s den',300],['ref_kw_pilwa.png','IMAGE 4: the granary',300]]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_push_stones_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_push_stones.txt','Kuyfi Mapu · Things you push · prompts for Gemini\n\n'+txt.join('\n'));console.log('ok')});
