'use strict';
const app=document.querySelector('#app');
let catalog=[],tab='faites',query='',seq=0;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const norm=s=>String(s||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const count=r=>r.realisations.length;
const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)?s.split('-').reverse().join('/'):'Date non renseignée';
const link=(text,href,cls='action')=>{let a=el('a',cls,text);a.href=href;return a};
const safePhoto=p=>typeof p==='string'&&/^photos\/[a-zA-Z0-9_/-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(p)&&!p.includes('..');
function error(message){app.replaceChildren(el('p','error',message),link('Retour aux recettes','#'))}
function list(){
 document.title='Ma cuisine';
 const intro=el('div','intro');intro.append(el('h1','','Mes recettes'),el('p','','Les plats que je cuisine et ceux que je veux essayer.'));
 const tabs=el('div','tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Afficher les recettes');
 for(const [id,title,n] of [['faites','Déjà faites',catalog.filter(r=>count(r)>0).length],['afaire','À faire',catalog.filter(r=>count(r)===0).length]]){
  let b=el('button','',title);b.type='button';b.setAttribute('aria-selected',String(tab===id));b.append(el('span','tab-count',String(n)));b.onclick=()=>{tab=id;list()};tabs.append(b);
 }
 const search=el('input','search');search.type='search';search.placeholder='Rechercher une recette…';search.setAttribute('aria-label','Rechercher une recette');search.value=query;
 const rows=el('div','list');
 function draw(){
  let filtered=catalog.filter(r=>(tab==='faites'?count(r)>0:count(r)===0)&&norm(r.title+' '+r.category).includes(norm(query)));
  filtered.sort((a,b)=>tab==='faites'?(b.realisations.map(x=>x.date).sort().at(-1)||'').localeCompare(a.realisations.map(x=>x.date).sort().at(-1)||'')||a.title.localeCompare(b.title,'fr'):a.title.localeCompare(b.title,'fr'));
  rows.replaceChildren();
  for(const r of filtered){let a=link('','#'+encodeURIComponent(r.id),'list-item'),left=el('div'),meta=el('div','list-meta'),side=el('div','list-side');
   left.append(el('div','list-name',r.title));meta.append(el('span','',r.minutes+' min'),el('span','',r.category));left.append(meta);
   if(count(r))side.append(el('span','count',count(r)+' fois'));side.append(el('span','chevron','›'));a.append(left,side);rows.append(a);
  }
  if(!filtered.length)rows.append(el('p','empty',query?'Aucune recette trouvée.':'Aucune recette dans cette liste.'));
 }
 search.oninput=()=>{query=search.value;draw()};draw();app.replaceChildren(intro,tabs,search,rows,el('p','footer','Lecture seule · recettes téléchargeables individuellement'));
}
async function detail(r,ticket){
 document.title=r.title+' · Ma cuisine';
 const tools=el('div','reader-tools');const back=link('← Recettes','#');const download=link('Télécharger la recette',r.file,'action primary');download.download=r.id+'.html';tools.append(back,download);
 const reader=el('div','reader');reader.append(el('p','','Chargement de la recette…'));app.replaceChildren(tools,reader);
 try{const response=await fetch(r.file,{cache:'no-cache'});if(!response.ok)throw Error('Fichier indisponible');const doc=new DOMParser().parseFromString(await response.text(),'text/html');const article=doc.querySelector('article.recipe');if(!article)throw Error('Recette invalide');if(ticket!==seq)return;
 reader.replaceChildren(document.importNode(article,true));const history=el('section','history');history.append(el('h2','',count(r)?'Mes réalisations · '+count(r)+' fois':'Pas encore réalisée'));
 if(!count(r))history.append(el('p','','Cette recette est à essayer.'));
 for(const m of [...r.realisations].sort((a,b)=>b.date.localeCompare(a.date))){const row=el('div','attempt');row.append(el('strong','',date(m.date)+(m.avis&&m.avis!=='non noté'?' · '+m.avis:'')));if(m.note)row.append(el('p','',m.note));const pics=(m.photos||[]).filter(safePhoto);if(pics.length){const gallery=el('div','gallery');for(const p of pics){const a=link('',p,'');a.target='_blank';a.rel='noopener';const img=el('img');img.src=p;img.alt=r.title+' — '+date(m.date);img.loading='lazy';a.append(img);gallery.append(a)}row.append(gallery)}history.append(row)}
 reader.append(history);
 }catch(e){if(ticket===seq)reader.replaceChildren(el('p','error','Impossible de charger la recette.'),link('Ouvrir le fichier directement',r.file))}
}
function route(){let ticket=++seq,id='';try{id=decodeURIComponent(location.hash.slice(1))}catch(e){error('Lien invalide.');return}if(!id){list();window.scrollTo(0,0);return}let r=catalog.find(x=>x.id===id);if(!r){error('Recette introuvable.');return}tab=count(r)?'faites':'afaire';window.scrollTo(0,0);detail(r,ticket)}
async function init(){try{const response=await fetch('catalogue.json',{cache:'no-cache'});if(!response.ok)throw Error('Catalogue indisponible');const data=await response.json();if(!Array.isArray(data.recipes))throw Error('Catalogue invalide');catalog=data.recipes;window.addEventListener('hashchange',route);route()}catch(e){error('Impossible de charger le catalogue. Ouvre le site via GitHub Pages ou un serveur local. Les fichiers dans recettes/ restent utilisables individuellement.')}}
init();
