import fs from 'node:fs/promises';
const names=(await fs.readdir('research/pages')).filter(n=>n.endsWith('.html'));
function recipes(x,out=[]){if(Array.isArray(x))x.forEach(v=>recipes(v,out));else if(x&&typeof x==='object'){if([x['@type']].flat().includes('Recipe'))out.push(x);for(const v of Object.values(x))if(typeof v==='object')recipes(v,out)}return out}
for(const name of names){const html=await fs.readFile('research/pages/'+name,'utf8');const out=[];for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{recipes(JSON.parse(m[1]),out)}catch{}}await fs.writeFile('research/extracted/'+name.replace('.html','.json'),JSON.stringify(out,null,2));console.log(name+': '+out.length+' recette(s)');}
