import fs from 'node:fs/promises';
const catalogue=JSON.parse(await fs.readFile('catalogue.json','utf8'));
const styles={fr:'fries',nu:'nuggets',ai:'fish',ep:'eggs',link1:'roast',link2:'toast',link3:'tataki',link4:'chicken',link5:'vegetables',link6:'wok',link7:'curry',link8:'rice',link9:'quiche',link10:'gratin',link11:'soup',link12:'pork',link13:'mango',link14:'tartare',link15:'pasta',link16:'guacamole',link17:'mince',link18:'fritters',link19:'eggsred',link20:'samosa',link21:'lasagne',link22:'lentilsausage',link23:'cauliflower',link24:'oats',link25:'pastry',link26:'chicken',link27:'cookies',link28:'planning',link29:'salad',link30:'rice',link31:'tea',link32:'pizza',link33:'tomato',link34:'pasta',link35:'dressing',link36:'samosa',link37:'sprouts',link38:'boudin',link39:'wrap',link40:'gratin',link41:'curry',link42:'dressing',link43:'soup',link44:'rice','poulet-entier-pommes-de-terre':'chicken','pommes-golden-roties-salees':'apples'};
Object.assign(styles,{"chipolatas":"sausages","oeufs-durs":"hardeggs","mini-burgers-paso":"mini-burgers","crepinettes-legumes-sync":"vegetables","palets-legumes-surgeles":"nuggets","pommes-de-terre-dorees":"potatoes","des-poulet-epices-sans-maizena":"nuggets","choux-bruxelles-surgeles":"sprouts","paves-saumon":"salmon","roti-porc-filet":"roast","roti-boeuf-11kg":"roast","paupiettes-dinde":"paupiettes","saumon-legumes-rostis":"salmon","rostis-cordons-bleus":"fritters","courgettes-saucisses-toulouse":"sausages","butternut-brocoli-knacks":"vegetables","escalopes-volaille":"escalopes","escalopes-cotes-porc":"escalopes","nuggets-pere-dodu":"nuggets","roti-saumon-saint-jacques":"salmon","viennoiseries-congelees":"pastry"});
function svg(r){
 let seed=[...r.id].reduce((a,c)=>a*31+c.charCodeAt(0),3)>>>0;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const shape=styles[r.id],green=['#527c3e','#70964d','#91aa59'],warm=['#ca7d32','#e2a451','#ab5c29'];
 const ellipse=(x,y,rx,ry,fill,rest='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${rest}/>`;
 const rect=(x,y,w,h,fill,rest='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${rest}/>`;
 let food='';const garnish=()=>Array.from({length:11},()=>ellipse(220+rnd()*200,150+rnd()*95,3+rnd()*3,1.5,green[Math.floor(rnd()*3)],`transform="rotate(${rnd()*180} ${320} ${200})"`)).join('');
 const plate=ellipse(326,276,219,40,'#6c5a42','opacity=".17"')+ellipse(320,211,224,111,'url(#plate)')+ellipse(320,205,192,90,'#e9e2d2')+ellipse(320,198,184,83,'#fffaf0');
 const bowl=(color)=>ellipse(320,264,173,26,'#5a4938','opacity=".2"')+`<path d="M145 187Q158 305 320 309Q480 305 495 187Z" fill="#e7dfce" stroke="#d4c9b5" stroke-width="3"/>`+ellipse(320,188,179,89,'#fffdf5')+ellipse(320,190,161,74,color);
 if(['soup','curry','mince','tomato','guacamole','dressing','oats'].includes(shape)){
  const color={soup:r.id==='link11'?'#b6b77c':'#e49432',curry:r.id==='link41'?'#c28636':'#d4af62',mince:'#a46b42',tomato:'#b94d35',guacamole:'#9eaf55',dressing:r.id==='link42'?'#d0a843':'#c0a45b',oats:'#d9bd83'}[shape];
  food=bowl(color);
  for(let i=0;i<27;i++){const a=rnd()*Math.PI*2,rad=Math.sqrt(rnd());const x=320+Math.cos(a)*140*rad,y=188+Math.sin(a)*60*rad;food+=ellipse(x.toFixed(1),y.toFixed(1),shape==='curry'?7:3,shape==='curry'?4:1.5,shape==='guacamole'?(i%4?'#7e9b45':'#c25d41'):shape==='tomato'?'#e0784c':'#ecd08b','opacity=".8"');}
  food+=`<path d="M242 185Q285 146 345 176T411 201" fill="none" stroke="#f4dec0" stroke-width="4" opacity=".6"/>`+garnish();
 }else if(shape==='tea'){
  food=ellipse(310,275,140,42,'#dfd7c6')+`<path d="M403 167C492 124 486 249 409 242" fill="none" stroke="#eee4cd" stroke-width="19"/><path d="M190 165L210 266Q310 312 410 266L430 165Z" fill="#efe7d4"/>`+ellipse(310,165,121,52,'#fff8e8')+ellipse(310,168,104,39,'#bc8c3b');food+=`<path d="M288 110C260 80 315 69 294 35M329 106C302 71 348 65 333 33" fill="none" stroke="#fffaf0" stroke-width="7" opacity=".65"/>`+ellipse(425,279,34,16,'#d5bc73')+ellipse(425,275,28,12,'#eadb9a');
 }else if(shape==='planning'){
  food=rect(165,70,315,225,'#fffbee','rx="8" transform="rotate(-4 320 180)"')+rect(179,78,287,35,'#819074','rx="5"');for(let j=0;j<5;j++)food+=rect(189,132+j*28,16,13,'#fffbee','stroke="#b0ae99" rx="2"')+rect(223,134+j*28,207-(j%3)*34,6,'#bdbea7','rx="3"');food+=`<path d="M462 265L524 105L536 111L475 270L460 282Z" fill="#bd8052"/>`;
 }else {
  food=plate;
  if(['fries','pasta','rice','wok','mango','pork','vegetables','sprouts','salad','lentilsausage','mince','tartare','cauliflower'].includes(shape)){
   for(let i=0;i<55;i++){const a=rnd()*Math.PI*2,rad=Math.sqrt(rnd()),x=320+Math.cos(a)*148*rad,y=197+Math.sin(a)*65*rad;let c=warm[i%3],piece='';
    if(shape==='fries')piece=rect(x-8,y-7,55,12,c,`rx="4" stroke="#a95624" stroke-width="1" transform="rotate(${rnd()*120-60} ${x} ${y})"`);
    else if(shape==='pasta')piece=`<path d="M${x-13} ${y-7}Q${x} ${y-2} ${x+13} ${y-7}L${x+12} ${y+6}Q${x} ${y+1} ${x-12} ${y+6}Z" fill="${i%5?'#e6c57f':'#c8a278'}" stroke="#c79f5e"/>`;
    else if(shape==='rice'||shape==='lentilsausage')piece=ellipse(x,y,shape==='rice'?5:3,2,i%4?'#e0c584':green[i%3],`transform="rotate(${rnd()*170} ${x} ${y})"`);
    else if(shape==='sprouts'||(shape==='vegetables'&&i%2))piece=ellipse(x,y,11,8,green[i%3],'stroke="#516c33" stroke-width="1"')+`<path d="M${x-5} ${y+4}Q${x} ${y-5} ${x+7} ${y-3}" fill="none" stroke="#bcc78a" stroke-width="1"/>`;
    else if(shape==='tartare')piece=rect(x-9,y-5,17,10,['#df917d','#edb09a','#cf7d6c'][i%3],'rx="3"');
    else if(shape==='cauliflower')piece=ellipse(x,y,12,8,i%4?'#e8d79e':'#ba6345')+ellipse(x+4,y-3,6,5,i%4?'#f4e5b8':'#b85c34');
    else if(shape==='salad')piece=ellipse(x,y,13,7,['#80a15b','#9aab62','#c95f44','#b5576b','#d9bc78'][i%5],`transform="rotate(${rnd()*160} ${x} ${y})"`);
    else piece=rect(x-10,y-6,21,13,shape==='vegetables'?['#cb8639','#bb7832','#dfaa58'][i%3]:shape==='mango'?(i%3?'#c99558':'#ebbb48'):shape==='wok'?(i%3?'#c6a16a':green[i%3]):['#b17446','#ce9359','#9d603c'][i%3],'rx="5"');food+=piece;
   }
   if(shape==='lentilsausage')for(let i=0;i<3;i++)food+=`<path d="M${229+i*65} 176Q${219+i*65} 207 ${250+i*65} 221" fill="none" stroke="#9b603c" stroke-width="28" stroke-linecap="round"/><path d="M${226+i*65} 178L${237+i*65} 211" stroke="#c88b56" stroke-width="3"/>`;
   if(shape==='salad')for(let i=0;i<2;i++)food+=ellipse(270+i*100,201+i*16,23,17,'#f4edda')+ellipse(272+i*100,202+i*16,11,10,'#dbaa39');
  }else if(['eggs','eggsred'].includes(shape)){
   food+=ellipse(320,199,154,63,shape==='eggs'?'#78904a':'#b96c3c');for(let i=0;i<3;i++){const x=249+i*69,y=186+(i%2)*32;food+=ellipse(x,y,43,29,'#f7f1df')+ellipse(x+3,y,17,15,'#e8b23d')+ellipse(x-2,y-5,8,4,'#f3cf6e');}
  }else if(shape==='pizza'||shape==='quiche'){
   food+=ellipse(320,201,153,73,'#bb7d3d')+ellipse(320,195,145,66,shape==='pizza'?'#e6ba66':'#e8ce86');for(let i=0;i<25;i++)food+=ellipse(220+rnd()*200,156+rnd()*73,8,5,shape==='pizza'?(i%3?'#b8513c':'#789054'):(i%3?'#719569':'#d48776'));
  }else if(shape==='gratin'||shape==='lasagne'){
   food+=rect(182,149,277,107,'#dfd8c3','rx="28"')+rect(195,156,251,86,'#cf9e51','rx="20"');for(let i=0;i<32;i++)food+=ellipse(210+rnd()*220,169+rnd()*58,9,5,i%4?'#ecd095':'#af773f');if(shape==='lasagne')food+=`<path d="M228 235H405V265H228Z" fill="#ba8f50"/><path d="M228 245H405M228 255H405" stroke="#e7d7a7" stroke-width="6"/>`;
  }else if(shape==='wrap'){
   for(let i=0;i<2;i++){const x=230+i*130;food+=`<path d="M${x-31} 133L${x+48} 177L${x+19} 260L${x-59} 224Z" fill="#e6c992" stroke="#b99c6b" stroke-width="2"/>`+ellipse(x+6,155,46,25,'#f0ddb2','transform="rotate(28 '+(x+6)+' 155)"')+ellipse(x+6,155,36,17,'#8da363','transform="rotate(28 '+(x+6)+' 155)"')+ellipse(x+6,156,26,11,'#d58f77','transform="rotate(28 '+(x+6)+' 156)"');}
  }else if(shape==='fish'){
   food+=`<path d="M192 174Q259 127 414 180L444 233Q300 258 214 221Z" fill="#d1ab65" stroke="#ab8245" stroke-width="3"/>`;for(let i=0;i<40;i++)food+=ellipse(220+rnd()*190,173+rnd()*53,3,2,['#e5ca88','#c19b58','#eedba3'][i%3]);
  }else if(shape==='tataki'){
   for(let i=0;i<6;i++){const x=185+i*38;food+=`<path d="M${x} 159L${x+50} 180L${x+41} 238L${x-7} 218Z" fill="#6c4231" stroke="#5d3828" stroke-width="3"/><path d="M${x+5} 169L${x+40} 185L${x+33} 224L${x+1} 210Z" fill="#b87d78"/>`;}
  }else if(shape==='roast'){
   food+=ellipse(320,196,137,61,'#9b6339')+ellipse(310,177,129,46,'#b9834d');for(let i=0;i<6;i++)food+=`<path d="M${222+i*37} 156Q${204+i*37} 198 ${226+i*37} 232" stroke="#dec79b" stroke-width="3" fill="none"/>`;
  }else if(shape==='chicken'){
   food+=ellipse(320,193,106,63,'#ac713b')+ellipse(317,178,95,53,'url(#gold)')+ellipse(224,220,38,20,'#bc8446','transform="rotate(-30 224 220)"')+ellipse(414,220,38,20,'#bc8446','transform="rotate(30 414 220)"');for(let i=0;i<11;i++)food+=rect(195+rnd()*249,226+rnd()*26,18,12,'#d99543','rx="4"');
  }else if(shape==='hardeggs'){
   for(let i=0;i<6;i++){const x=210+(i%3)*100,y=167+Math.floor(i/3)*66;food+=ellipse(x,y,38,27,'#f9f6e8','stroke="#d6ccb6" stroke-width="2"')+ellipse(x+3,y,18,16,'#e7b53e')+ellipse(x-3,y-5,8,4,'#f4d36a');}
  }else if(shape==='sausages'){
   for(let i=0;i<6;i++){const x=192+i*49,y=157+(i%2)*30;food+=`<path d="M${x} ${y}Q${x-12} ${y+43} ${x+24} ${y+73}" fill="none" stroke="#92542e" stroke-width="24" stroke-linecap="round"/><path d="M${x-3} ${y+5}Q${x-9} ${y+38} ${x+19} ${y+68}" fill="none" stroke="#cf9560" stroke-width="7" stroke-linecap="round"/>`;}
  }else if(shape==='salmon'){
   for(let i=0;i<4;i++){const x=205+(i%2)*123,y=157+Math.floor(i/2)*58;food+=`<path d="M${x-22} ${y-9}L${x+77} ${y+9}L${x+66} ${y+44}L${x-28} ${y+25}Z" fill="#db916b" stroke="#ac6245" stroke-width="2"/><path d="M${x-14} ${y+2}L${x+65} ${y+17}M${x-18} ${y+13}L${x+62} ${y+29}" stroke="#f4c2a0" stroke-width="4"/>`;}
  }else if(shape==='mini-burgers'){
   for(let i=0;i<6;i++){const x=216+(i%3)*101,y=161+Math.floor(i/3)*63;food+=ellipse(x,y+22,36,13,'#c88a42')+rect(x-34,y+10,68,13,'#784a34','rx="6"')+rect(x-33,y+7,66,6,'#719049','rx="3"')+`<path d="M${x-36} ${y+8}Q${x-34} ${y-29} ${x} ${y-24}Q${x+34} ${y-29} ${x+36} ${y+8}Z" fill="url(#gold)" stroke="#b37c3a" stroke-width="2"/>`;for(let j=0;j<5;j++)food+=ellipse(x-13+j*6,y-9+(j%2)*6,2,1,'#f9e6ad');}
  }else if(shape==='potatoes'){
   for(let i=0;i<21;i++){const x=191+(i%7)*42,y=155+Math.floor(i/7)*38;food+=rect(x-13,y-8,34,25,'url(#gold)',`rx="7" transform="rotate(${rnd()*55-25} ${x} ${y})" stroke="#b68042" stroke-width="1"`);}
  }else if(shape==='escalopes'||shape==='paupiettes'){
   for(let i=0;i<4;i++){const x=239+(i%2)*161,y=167+Math.floor(i/2)*64;food+=ellipse(x,y,shape==='paupiettes'?45:60,28,'url(#gold)','stroke="#a56f3c" stroke-width="2"');for(let j=0;j<3;j++)food+=`<path d="M${x-20+j*20} ${y-18}Q${x-13+j*20} ${y} ${x-25+j*20} ${y+18}" stroke="${shape==='paupiettes'?'#f2dfb6':'#b7773f'}" stroke-width="3" fill="none"/>`;}
  }else if(shape==='apples'){
   for(let j=0;j<12;j++){const x=188+(j%6)*49,y=157+Math.floor(j/6)*61+(j%2)*9;food+=`<path d="M${x-12} ${y+24}Q${x-22} ${y-15} ${x+24} ${y-22}Q${x+38} ${y-5} ${x+14} ${y+23}Q${x} ${y+33} ${x-12} ${y+24}Z" fill="url(#gold)" stroke="#b37c3a" stroke-width="2"/><path d="M${x-4} ${y+19}Q${x+21} ${y+3} ${x+24} ${y-13}" fill="none" stroke="#f0d496" stroke-width="4" stroke-linecap="round"/>`;}
  }else if(shape==='boudin'){
   for(let i=0;i<2;i++)food+=`<path d="M${242+i*120} 163Q${214+i*120} 197 ${249+i*120} 225" stroke="#584238" stroke-width="36" stroke-linecap="round" fill="none"/>`;for(let i=0;i<8;i++)food+=`<path d="M${184+i*33} 239Q${197+i*33} 204 ${218+i*33} 229Z" fill="#daba75" stroke="#b99a52"/>`;
  }else {
   const n=shape==='toast'?3:shape==='samosa'?5:7;
   for(let i=0;i<n;i++){const x=209+(i%4)*67,y=169+Math.floor(i/4)*47;
    if(shape==='samosa')food+=`<path d="M${x-32} ${y+33}L${x+1} ${y-29}L${x+45} ${y+26}Z" fill="url(#gold)" stroke="#b58a4c" stroke-width="2"/>`;
    else if(shape==='pastry')food+=rect(x-22,y-14,47,36,'url(#gold)','rx="9"')+ellipse(x+22,y+4,9,14,'#b9765b');
    else if(shape==='toast')food+=rect(x-31,y-16,76,75,'#af783e','rx="14" transform="rotate(-12 '+x+' '+y+')"')+rect(x-24,y-9,62,60,'#d2ab66','rx="10" transform="rotate(-12 '+x+' '+y+')"');
    else food+=ellipse(x,y,29,20,shape==='fritters'?'#b6a66a':shape==='cookies'?'#b99759':'url(#gold)','stroke="#a98547" stroke-width="2"');
    for(let j=0;j<7;j++)food+=ellipse(x-15+rnd()*30,y-8+rnd()*18,2,1,shape==='cookies'?'#796343':'#ad803f');
   }
  }
  food+=garnish();
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img"><title>${r.name.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</title><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#f6eedb"/><stop offset="1" stop-color="#ded2ba"/></linearGradient><radialGradient id="plate"><stop stop-color="#fffef7"/><stop offset=".8" stop-color="#fffdf5"/><stop offset="1" stop-color="#d9d3c6"/></radialGradient><linearGradient id="gold" x2=".6" y2="1"><stop stop-color="#e3b965"/><stop offset=".5" stop-color="#d5a050"/><stop offset="1" stop-color="#aa7235"/></linearGradient></defs><path fill="url(#bg)" d="M0 0h640v360H0z"/><path d="M0 295L172 360H0Z" fill="#c6c8b1"/><path d="M520 0L640 35V0Z" fill="#e7ddc6"/><path d="M54 70L94 288M46 72L86 290M62 68L102 286" stroke="#b1aa97" stroke-width="5" stroke-linecap="round"/><path d="M569 103L541 286" stroke="#aea18c" stroke-width="8" stroke-linecap="round"/>${food}</svg>`;
}
for(const r of catalogue.recipes){if(r.illustration)continue;r.illustration='data:image/svg+xml;base64,'+Buffer.from(svg(r)).toString('base64');r.illustrationCredit='Illustration vectorielle originale créée gratuitement pour Mes recettes Ninja — CC0 1.0.';}
await fs.writeFile('catalogue.json',JSON.stringify(catalogue,null,2)+'\n');
await fs.writeFile('illustration.svg',svg({id:'fr',name:'Cuisine maison'}));
console.log(catalogue.recipes.length+' illustrations originales intégrées au catalogue ; aucune image distante.');
