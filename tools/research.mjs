import fs from 'node:fs/promises';
const rows=JSON.parse(await fs.readFile('research/original-catalogue.json','utf8'));
await fs.mkdir('research/pages',{recursive:true});
await fs.mkdir('research/extracted',{recursive:true});
const results=[];
function recipes(x,out=[]){if(Array.isArray(x))x.forEach(v=>recipes(v,out));else if(x&&typeof x==='object'){if([x['@type']].flat().includes('Recipe'))out.push(x);for(const v of Object.values(x))if(typeof v==='object')recipes(v,out)}return out}
let queue=rows.filter(r=>r.source);
await Promise.all(Array.from({length:4},async()=>{while(queue.length){const r=queue.shift();try{const res=await fetch(r.source,{signal:AbortSignal.timeout(35000)});const html=await res.text();await fs.writeFile(`research/pages/${r.id}.html`,html);const ld=[];for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{recipes(JSON.parse(m[1]),ld)}catch{}}await fs.writeFile(`research/extracted/${r.id}.json`,JSON.stringify(ld,null,2));const result={id:r.id,url:r.source,finalUrl:res.url,status:res.status,bytes:html.length,recipes:ld.length,date:'2026-11-28'};results.push(result);console.log(JSON.stringify(result));}catch(e){const result={id:r.id,url:r.source,error:e.message,date:'2026-11-28'};results.push(result);console.log(JSON.stringify(result))}}}));
await fs.writeFile('research/source-checks.json',JSON.stringify(results,null,2));
