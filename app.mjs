import {KEY,FIELDS,loadState,effective,editRecipe,resolveField,acceptPending,importBackup,searchRows} from './storage.mjs';
const $=id=>document.getElementById(id);
const el=(tag,text='',className='')=>{const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e;};
const button=(text,fn,alt=true)=>{const e=el('button',text,alt?'alt':'');e.type='button';e.onclick=fn;return e;};
const lines=s=>String(s||'').split('\n').filter(Boolean);
const safeHttp=s=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:null;}catch{return null;}};
let catalogue,original,state,editing=null,importDraft=null,registration,offlineReady=false,storage,unsaved=false,updateRequested=false,reloadPending=false;
let data=[],fieldConflicts=[];
const openIds=new Set();
function message(text){$('status').textContent=text;}
function download(value,name){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);}
function backup(){return {format:'mes-recettes-ninja',schema:5,exportedAt:new Date().toISOString(),catalogueVersion:catalogue.version,catalogue:catalogue.recipes,state};}
function persist(){try{storage.setItem(KEY,JSON.stringify(state));unsaved=false;message('Enregistré dans ce navigateur. Pense à exporter régulièrement.');return true;}catch{unsaved=true;message('Stockage plein ou indisponible : les changements restent en mémoire. Exporte maintenant une sauvegarde avant de fermer.');return false;}}
function mutate(fn){
 // Relire les dernières préférences d’un autre onglet avant chaque modification.
 try{const newest=unsaved?null:storage.getItem(KEY);if(newest){const checked=loadState(storage,catalogue.recipes,original);if(!checked.errors.length)state=checked.state;}}catch{}
 fn(state);persist();render();
}
function current(id,includeDeleted=false){return effective(catalogue.recipes,state,{includeDeleted}).rows.find(r=>r.id===id);}
function addList(container,title,text,tag='ol'){
 container.append(el('h3',title));const list=el(tag);for(const line of lines(text))list.append(el('li',line.replace(/^\d+\.\s*/,'')));container.append(list);
}
function fillDetail(box,r){
 const img=el('img','','full-image');img.src=r.illustration||'./illustration.svg';img.alt='Illustration originale : '+r.name;img.loading='lazy';img.width=640;img.height=360;box.append(img,el('p','Illustration culinaire originale · représentation indicative','photo-note'));
 if(r.quality==='incomplete')box.append(el('p','À compléter — '+(r.issues||'Les données de cette fiche ne sont pas toutes validées.'),'notice'));
 if(state.patches[r.id]||state.custom[r.id])box.append(el('p','Version personnelle dans ce navigateur. Les indications publiées restent disponibles dans les comparaisons.','local'));
 if(r.kind!=='article'){
  const stats=el('div','','stats');for(const [value,label]of [[r.servings,'Personnes / portions'],[r.prep,'Préparation'],[r.cook,'Cuisson totale'],[r.rest,'Repos']]){const b=el('div');b.append(el('strong',value||'Non renseigné'),el('small',label));stats.append(b);}box.append(stats);
  box.append(el('h3','Ingrédients et quantités'));const ul=el('ul','','ingredient-list');
  for(const ingredient of lines(r.ingredients)){const li=el('li'),label=el('label'),cb=el('input');cb.type='checkbox';cb.checked=Boolean(state.checks[r.id]?.[ingredient]);cb.onchange=()=>{const checked=cb.checked;mutate(s=>{s.checks[r.id]||={};s.checks[r.id][ingredient]=checked;});};label.append(cb,el('span',ingredient));li.append(label);ul.append(li);}box.append(ul);
  const ct=el('div','','checktools');ct.append(button('Tout décocher',()=>mutate(s=>{s.checks[r.id]={};})));box.append(ct);
  addList(box,'Préparation',r.steps);
  const traditional=el('div','','method');addList(traditional,'Cuisson traditionnelle',r.traditional||'Méthode non renseignée.');box.append(traditional);
  const nj=el('div','','method ninja');addList(nj,'Avec le Ninja AF400EUCP',r.ninja||'Sans adaptation Ninja.');box.append(nj);
 }else box.append(el('p',r.steps,'article-body'));
 if(r.notes)box.append(el('h3','Conseils et précisions'),el('p',r.notes));
 box.append(el('p','Auteur / origine : '+(r.author||'Recette personnelle'),'hint'));
 for(const [url,title]of [[r.source,'Source originale'],[r.resolvedSource,'Recette détaillée consultée']]){const href=safeHttp(url);if(href){const p=el('p'),a=el('a',title);a.href=href;a.target='_blank';a.rel='noopener noreferrer';p.append(a);box.append(p);}}
 const tools=el('div','','tools');tools.append(button('Modifier',()=>openEditor(r),false),button('Masquer',()=>{if(confirm('Masquer cette fiche dans ce navigateur ? Elle restera restaurable dans « Mes données ».'))mutate(s=>{s.deleted[r.id]=true;});}));
 if(state.patches[r.id])tools.append(button('Revenir à la fiche publiée',()=>{if(confirm('Revenir à la fiche publiée ? Ta version sera conservée dans les copies de secours.'))mutate(s=>{s.recovery.push({label:'Avant retour au catalogue : '+r.name,raw:JSON.stringify(r)});delete s.patches[r.id];});}));
 box.append(tools);
}
function render(){
 const merged=effective(catalogue.recipes,state);data=merged.rows;fieldConflicts=merged.conflicts;
 const visibleData=data.map(r=>({...r,quality:(state.patches[r.id]||state.custom[r.id])&&r.quality!=='incomplete'?'personal':r.quality||'personal'}));
 const f=$('filter'),previous=f.value;f.replaceChildren(new Option('Toutes les catégories',''));[...new Set(visibleData.map(r=>r.category||'Autres'))].sort((a,b)=>a.localeCompare(b,'fr')).forEach(c=>f.add(new Option(c,c)));f.value=previous;if(!f.value)f.value='';
 const rows=searchRows(visibleData,{query:$('search').value,category:f.value,cooking:$('cooking').value,kind:$('kind').value,quality:$('quality').value});
 const recipes=data.filter(r=>r.kind!=='article'),full=recipes.filter(r=>r.quality==='complete'&&!state.patches[r.id]);
 $('count').textContent=`${rows.length} fiche${rows.length>1?'s':''} affichée${rows.length>1?'s':''} · ${recipes.length} recettes dont ${full.length} complètes · ${data.length-recipes.length} articles`;
 const section=$('recipes');section.replaceChildren();if(!rows.length)section.append(el('p','Aucune fiche pour ces critères. Essaie moins de mots ou change les filtres.','empty'));
 for(const r of rows){
  const article=el('article'),d=el('details'),summary=el('summary'),image=el('img','','cover');image.src=r.illustration||'./illustration.svg';image.alt='';image.loading='lazy';image.width=100;image.height=86;
  const heading=el('span','','heading');heading.append(el('span',r.name),el('small',(r.category||'Autres')+' · '+(r.cooking||'Sans Ninja')));
  const badgeText={complete:'Recette complète',incomplete:'À compléter',article:'Article',personal:'Version personnelle'}[r.quality]||'Version personnelle';heading.append(el('span',badgeText,'badge'+(r.quality==='incomplete'?' warn':'')));summary.append(image,heading);d.append(summary);
  const box=el('div','','recipe-content');d.append(box);let filled=false;
  const fill=()=>{if(!filled){fillDetail(box,r);filled=true;}};
  if(openIds.has(r.id)){d.open=true;fill();}
  d.ontoggle=()=>{if(d.open){openIds.add(r.id);fill();}else openIds.delete(r.id);};article.append(d);section.append(article);
 }
 $('version').textContent=catalogue.version;
 const pending=state.pending.length+fieldConflicts.length;$('manage').textContent='Mes données'+(pending?` (${pending})`:'');renderDataPanel();
}
const labels={name:'Nom',category:'Catégorie',kind:'Type',servings:'Portions',prep:'Préparation',cook:'Cuisson',rest:'Repos',ingredients:'Ingrédients',steps:'Étapes',traditional:'Méthode traditionnelle',ninja:'Méthode Ninja',notes:'Conseils',source:'Source',author:'Auteur',cooking:'Cuisson'};
function renderDataPanel(){
 const deleted=$('deleted-list');deleted.replaceChildren();
 const hidden=effective(catalogue.recipes,state,{includeDeleted:true}).rows.filter(r=>state.deleted[r.id]);
 if(!hidden.length)deleted.append(el('p','Aucune fiche masquée.','hint'));
 for(const r of hidden){const p=el('p');p.append(el('span',r.name+' '),button('Restaurer',()=>mutate(s=>{delete s.deleted[r.id];})));deleted.append(p);}
 const box=$('conflicts');box.replaceChildren();
 if(!state.pending.length&&!fieldConflicts.length)box.append(el('p','Aucune comparaison en attente.','hint'));
 for(const c of fieldConflicts){const card=el('div','','conflict');card.append(el('h4',(current(c.id,true)?.name||c.id)+' — '+(labels[c.field]||c.field)),el('p','Le catalogue et ta version ont tous deux changé ce champ. La version publiée est affichée.','hint'),el('strong','Version publiée'),el('div',String(c.published??''),'compare'),el('strong','Ma version'),el('div',String(c.mine??''),'compare'));const tools=el('div','','tools');tools.append(button('Garder la publication',()=>mutate(s=>resolveField(s,catalogue.recipes,c.id,c.field,false))),button('Utiliser ma version',()=>mutate(s=>resolveField(s,catalogue.recipes,c.id,c.field,true))));card.append(tools);box.append(card);}
 for(const p of state.pending){const card=el('details','','conflict');card.append(el('summary',(p.recipe.name||p.id)+(p.deleted?' — suppression importée':'')),el('p',p.label,'hint'));
  const now=current(p.id,true);for(const [label,r]of [['Publication / version actuelle',now],['Version sauvegardée',p.recipe]]){card.append(el('h4',label));const text=FIELDS.filter(k=>r?.[k]!=null).map(k=>(labels[k]||k)+' : '+r[k]).join('\n\n');card.append(el('div',text,'compare'));}
  const tools=el('div','','tools');tools.append(button('Conserver la version actuelle',()=>mutate(s=>acceptPending(s,catalogue.recipes,p.key,false))),button(p.deleted?'Accepter le masquage':'Utiliser la version sauvegardée',()=>mutate(s=>acceptPending(s,catalogue.recipes,p.key,true))));card.append(tools);box.append(card);
 }
}
function openEditor(r){editing=r?.id||null;const form=$('editor');form.reset();$('formtitle').textContent=r?'Modifier la recette':'Nouvelle recette';
 for(const k of FIELDS)if(form.elements.namedItem(k))form.elements.namedItem(k).value=r?.[k]??(k==='kind'?'recipe':k==='rest'?'0 min':k==='cooking'?'Sans Ninja':'');
 form.hidden=false;form.scrollIntoView({behavior:'smooth',block:'start'});form.elements.namedItem('name').focus({preventScroll:true});
}
function connectionState(){const online=navigator.onLine;$('web-state').textContent=online?(offlineReady?'Livre prêt hors connexion · connecté':'Connecté · préparation du hors connexion…'):(offlineReady?'Hors connexion · livre disponible':'Hors connexion · ouvrir le livre connecté une première fois');}
async function setupPwa(){
 if(!('serviceWorker'in navigator)||!isSecureContext){$('web-state').textContent='Consultation web · installation et hors connexion nécessitent HTTPS.';return;}
 try{
  const previouslyControlled=Boolean(navigator.serviceWorker.controller);let reloading=false;
  // Un clic de mise à jour doit aussi recharger un premier onglet ouvert sans contrôleur.
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   if(!(previouslyControlled||updateRequested)||reloading)return;
   if(unsaved||!$('editor').hidden){reloadPending=true;$('update-now').hidden=false;message('La nouvelle version est disponible. Enregistre ou exporte tes changements avant de la charger.');return;}
   reloading=true;location.reload();
  });
  registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  const offer=()=>{if(registration.waiting){$('update-now').hidden=false;message('Une nouvelle version est prête. Tes données personnelles seront conservées.');}};
  offer();registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')offer();});});
  await navigator.serviceWorker.ready;offlineReady=true;connectionState();
  registration.update().catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){registration.update().catch(()=>{});connectionState();}});
 }catch{message('La préparation du hors connexion a échoué. Le livre reste consultable ; reconnecte-toi puis réessaie.');$('web-state').textContent='Version web · hors connexion non prêt';}
}
async function start(){
 try{
  const [catResponse,legacyResponse]=await Promise.all([fetch('./catalogue.json'),fetch('./legacy-catalogue.json')]);if(!catResponse.ok||!legacyResponse.ok)throw Error('Catalogue inaccessible.');
  catalogue=await catResponse.json();original=await legacyResponse.json();
  if(!Array.isArray(catalogue.recipes)||!Array.isArray(original))throw Error('Format de catalogue invalide.');
  try{storage=localStorage;}catch{storage={getItem(){return null;},setItem(){throw Error('interdit');}};}
  const loaded=loadState(storage,catalogue.recipes,original);state=loaded.state;if(loaded.errors.length)message(loaded.errors.join(' '));
  if(state.pending.length)message('Tes anciennes données sont conservées. Ouvre « Mes données » pour comparer les modifications, sans écraser le nouveau catalogue.');
  for(const id of ['search','filter','cooking','kind','quality'])$(id).addEventListener(id==='search'?'input':'change',render);
  $('add').onclick=()=>openEditor();$('cancel').onclick=()=>{$('editor').hidden=true;editing=null;};
  $('editor').onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(e.target));for(const k of Object.keys(values))values[k]=values[k].trim();if(!values.ninja)values.ninja='Sans adaptation Ninja.';if(!values.author)values.author='Recette personnelle';const id=editing||'perso-'+crypto.randomUUID();mutate(s=>{editRecipe(s,catalogue.recipes,id,values);if(s.custom[id])s.custom[id].quality='personal';});openIds.add(id);e.target.hidden=true;editing=null;render();};
  $('manage').onclick=()=>{$('data-panel').hidden=!$('data-panel').hidden;if(!$('data-panel').hidden)$('data-panel').scrollIntoView({behavior:'smooth',block:'start'});};
  $('save').onclick=()=>download(backup(),'Mes_recettes_Ninja_'+new Date().toISOString().slice(0,10)+'.json');
  $('recovery').onclick=()=>download({format:'copies-de-secours-ninja',exportedAt:new Date().toISOString(),recovery:state.recovery,pending:state.pending},'Copies_de_secours_Ninja.json');
  $('load').onclick=()=>$('file').click();
  $('file').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>10*1024*1024)throw Error('Fichier trop volumineux (maximum 10 Mo).');const input=JSON.parse(await file.text());importDraft=input;const proposed=importBackup(state,input,catalogue.recipes,original);$('import-summary').textContent=`${proposed.pending.length-state.pending.length} comparaison(s) supplémentaire(s), ${Object.keys(proposed.custom).length-Object.keys(state.custom).length} nouvelle(s) recette(s) personnelle(s).`;if(!$('import-dialog').open)$('import-dialog').showModal();}catch(error){message('Import impossible : '+error.message);}finally{e.target.value='';}};
  $('cancel-import').onclick=()=>{importDraft=null;$('import-dialog').close();};
  $('confirm-import').onclick=()=>{try{mutate(s=>{const next=importBackup(s,importDraft,catalogue.recipes,original);Object.assign(s,next);});$('import-dialog').close();importDraft=null;$('data-panel').hidden=false;message('Sauvegarde fusionnée. Les différences sont à examiner dans « Mes données ».');}catch(error){message('Import impossible : '+error.message);}};
  $('update-now').onclick=()=>{
   if(!$('editor').hidden){message('Enregistre ou annule d’abord la modification en cours, puis lance la mise à jour.');return;}
   if(unsaved){message('Exporte tes changements en mémoire avant la mise à jour : le stockage local est indisponible.');return;}
   if(reloadPending||!registration?.waiting){location.reload();return;}
   updateRequested=true;registration.waiting.postMessage({type:'SKIP_WAITING'});
  };
  let installPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('install').hidden=false;});$('install').onclick=async()=>{if(installPrompt){await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('install').hidden=true;}};
  window.addEventListener('appinstalled',()=>{$('install').hidden=true;message('Application installée. Retrouve-la sur l’écran d’accueil.');});
  window.addEventListener('online',connectionState);window.addEventListener('offline',connectionState);
  window.addEventListener('storage',e=>{if(e.key===KEY){if(unsaved){message('Un autre onglet a changé les données. Exporte tes changements en mémoire avant de recharger.');return;}const latest=loadState(storage,catalogue.recipes,original);if(!latest.errors.length){state=latest.state;render();message('Données actualisées depuis un autre onglet.');}}});
  window.addEventListener('beforeunload',e=>{if(unsaved||!$('editor').hidden){e.preventDefault();e.returnValue='';}});
  render();connectionState();setupPwa();
 }catch(error){message('Le livre ne peut pas être chargé : '+error.message+' Vérifie la connexion puis actualise.');$('web-state').textContent='Chargement interrompu';for(const id of ['add','save','load','manage'])$(id).disabled=true;}
}
start();
