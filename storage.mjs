// Le catalogue publié est la référence. Les préférences restent séparées.
export const KEY='ninja-book-v5';
export const FIELDS=['name','category','kind','servings','prep','cook','rest','ingredients','steps','traditional','ninja','cooking','notes','source','author'];
const copy=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
const safeId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s)&&!['__proto__','constructor','prototype'].includes(s);
export function emptyState(){return {schema:5,custom:{},patches:{},deleted:{},pending:[],checks:{},recovery:[]};}
export function validRecipe(r){return r&&safeId(r.id)&&typeof r.name==='string'&&r.name.trim()&&typeof r.ingredients==='string'&&typeof r.steps==='string'&&FIELDS.every(k=>!Object.hasOwn(r,k)||typeof r[k]==='string');}
export function validateState(s){
 if(!s||s.schema!==5||!Array.isArray(s.pending)||!Array.isArray(s.recovery))throw Error('Format de sauvegarde inconnu.');
 for(const k of ['custom','patches','deleted','checks'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k])||Object.keys(s[k]).some(id=>!safeId(id)))throw Error('Sauvegarde invalide.');
 if(!Object.entries(s.custom).every(([id,r])=>validRecipe(r)&&id===r.id))throw Error('Recette personnelle invalide.');
 for(const patch of Object.values(s.patches)){if(!patch||typeof patch!=='object'||Object.keys(patch).some(k=>!FIELDS.includes(k)))throw Error('Modification invalide.');for(const p of Object.values(patch))if(!p||typeof p.value!=='string'||!(p.base===null||typeof p.base==='string'))throw Error('Modification invalide.');}
 if(Object.values(s.deleted).some(v=>typeof v!=='boolean'))throw Error('Masquage invalide.');
 for(const checks of Object.values(s.checks))if(!checks||typeof checks!=='object'||Array.isArray(checks)||Object.values(checks).some(v=>typeof v!=='boolean'))throw Error('Cases cochées invalides.');
 if(!s.pending.every(p=>p&&safeId(p.id)&&validRecipe(p.recipe)&&p.id===p.recipe.id&&typeof p.key==='string'&&(!Object.hasOwn(p,'deleted')||typeof p.deleted==='boolean')))throw Error('Conflit invalide.');
 return copy(s);
}
function propose(s,r,label){const key=JSON.stringify([r.id,r]);if(!s.pending.some(p=>p.key===key))s.pending.push({id:r.id,key,label,recipe:copy(r)});}
export function migrateLegacy(s,rows,catalogue,original,label='Ancienne sauvegarde'){
 if(!Array.isArray(rows)||!rows.every(validRecipe))throw Error('Ancienne sauvegarde invalide.');
 const cat=new Map(catalogue.map(r=>[r.id,r])),old=new Map(original.map(r=>[r.id,r]));
 for(const r of rows){
  const previous=old.get(r.id),published=cat.get(r.id),candidate=copy(published||r);
  const changes=FIELDS.filter(k=>Object.hasOwn(r,k)&&!same(r[k],previous?.[k])&&!same(r[k],published?.[k]));
  for(const field of changes)candidate[field]=copy(r[field]);
  if(['mode','temp','time'].some(k=>Object.hasOwn(r,k)&&!same(r[k],previous?.[k]))){
   candidate.ninja='Réglages de la sauvegarde ancienne : '+(r.mode||'mode non précisé')+' · '+(r.temp?r.temp+' °C':'température non renseignée')+' · '+(r.time?r.time+' min':'durée non renseignée')+'.\nRéglage personnel à vérifier avec les conseils de sécurité et de quantité de la fiche publiée.';
   changes.push('ninja');
  }
  if(!published){if(!s.custom[r.id])s.custom[r.id]=candidate;else if(!same(s.custom[r.id],candidate))propose(s,candidate,label);}
  else if(changes.length)propose(s,candidate,label);
 }
 // Les absences d'une ancienne liste ne prouvent pas une suppression volontaire.
 return s;
}
export function loadState(storage,catalogue,original){
 const errors=[];let s=emptyState();let saved;
 try{saved=storage.getItem(KEY);}catch{errors.push('Stockage indisponible : exporte avant de fermer.');return {state:s,errors};}
 if(saved){try{return {state:validateState(JSON.parse(saved)),errors};}catch{errors.push('Sauvegarde récente illisible : elle est conservée, exporte la copie de secours.');s.recovery.push({label:KEY,raw:saved});}}
 for(const key of ['ninja-book-v4','ninja-book-v2','ninja-book-v1']){
  let raw;try{raw=storage.getItem(key);if(!raw)continue;s.recovery.push({label:key,raw});migrateLegacy(s,JSON.parse(raw),catalogue,original,key);}catch{errors.push('Données anciennes conservées mais non migrées : '+key);}
 }
 try{storage.setItem(KEY,JSON.stringify(s));}catch{errors.push('Stockage plein ou interdit : exporte avant de fermer.');}
 return {state:s,errors};
}
export function effective(catalogue,s,{includeDeleted=false}={}){
 const rows=catalogue.map(r=>copy(r));const ids=new Set(rows.map(r=>r.id));
 for(const r of Object.values(s.custom))if(!ids.has(r.id))rows.push(copy(r));
 const conflicts=[];
 for(const r of rows){for(const [field,p]of Object.entries(s.patches[r.id]||{})){
  if(same(r[field],p.base)||same(r[field],p.value))r[field]=copy(p.value);
  else conflicts.push({id:r.id,field,base:p.base,mine:p.value,published:r[field]});
 }}
 return {rows:rows.filter(r=>includeDeleted||!s.deleted[r.id]),conflicts};
}
export function editRecipe(s,catalogue,id,values){
 const base=catalogue.find(r=>r.id===id);
 if(!base){s.custom[id]={...s.custom[id],...copy(values),id};return;}
 const patch=s.patches[id]||{};
 for(const field of FIELDS)if(Object.hasOwn(values,field)){
  if(same(values[field],base[field]))delete patch[field];
  else if(!patch[field]||!same(values[field],patch[field].value))patch[field]={base:base[field]??null,value:copy(values[field])};
 }
 s.patches[id]=patch;
}
export function resolveField(s,catalogue,id,field,mine){
 if(!mine)delete s.patches[id][field];
 else s.patches[id][field].base=copy(catalogue.find(r=>r.id===id)?.[field]??null);
}
export function acceptPending(s,catalogue,key,useMine){
 const p=s.pending.find(p=>p.key===key);if(!p)return;
 if(useMine){if(p.deleted)s.deleted[p.id]=true;else editRecipe(s,catalogue,p.id,p.recipe);}
 s.pending=s.pending.filter(x=>x.key!==key);
}
export function importBackup(s,input,catalogue,original){
 const draft=copy(s);
 if(Array.isArray(input)){
  draft.recovery.push({label:'Import ancien',raw:JSON.stringify(input)});
  return migrateLegacy(draft,input,catalogue,original,'Import ancien à comparer');
 }
 if(input?.format!=='mes-recettes-ninja'||input.schema!==5)throw Error('Format non reconnu.');
 const incoming=validateState(input.state);
 const importedCatalogue=Array.isArray(input.catalogue)?input.catalogue:catalogue;
 if(!importedCatalogue.every(validRecipe))throw Error('Catalogue de sauvegarde invalide.');
 const imported=effective(importedCatalogue,incoming,{includeDeleted:true}).rows;
 for(const r of imported)for(const [field,p]of Object.entries(incoming.patches[r.id]||{}))r[field]=copy(p.value);
 const current=effective(catalogue,draft,{includeDeleted:true}).rows;
 for(const r of imported){
  const prev=current.find(x=>x.id===r.id);
  if(!prev)draft.custom[r.id]=copy(r);
  else if(!same(prev,r)&&(incoming.custom[r.id]||incoming.patches[r.id]))propose(draft,r,'Sauvegarde importée à comparer');
  if(incoming.deleted[r.id]&&!draft.deleted[r.id]){const key='suppression:'+r.id+':'+JSON.stringify(r);if(!draft.pending.some(p=>p.key===key))draft.pending.push({id:r.id,key,label:'Cette fiche était masquée dans la sauvegarde importée.',recipe:copy(r),deleted:true});}
 }
 // Un import ne supprime ni ne remplace silencieusement des données existantes.
 draft.recovery.push({label:'Import version 5',raw:JSON.stringify(input)});
 for(const [id,checks]of Object.entries(incoming.checks))draft.checks[id]={...checks,...draft.checks[id]};
 return draft;
}
export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').replace(/œ/g,'oe').replace(/æ/g,'ae');
export function searchRows(rows,{query='',category='',cooking='',kind='',quality=''}={}){
 const terms=norm(query).split(/[\s,;]+/).filter(Boolean);
 return rows.filter(r=>(!category||r.category===category)&&(!cooking||r.cooking===cooking)&&(!kind||r.kind===kind)&&(!quality||r.quality===quality)&&terms.every(t=>norm(r.name+' '+r.ingredients+' '+r.category).includes(t))).sort((a,b)=>a.name.localeCompare(b.name,'fr',{sensitivity:'base'}));
}
