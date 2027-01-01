import {createAtlasUI} from "./atlas-ui-v8.0.8.js?v=8.0.8";
import {studyIllustrations,commonsPage,commonsImage} from "./study-illustrations-v7.6.1.js";
import {lessons,topicYears,modelCatalog,studyMeta,studyQuizzes} from "./atlas-content.js?v=7.4.0";
import {organLessons,organMeta,organQuizzes} from "./chapters/organy/content.js?v=1";
import {organLessonsPart2,organMetaPart2,organQuizzesPart2} from "./chapters/organy/content-part2.js?v=1";
Object.assign(lessons,organLessons,organLessonsPart2);
Object.assign(studyMeta,organMeta,organMetaPart2);
Object.assign(studyQuizzes,organQuizzes,organQuizzesPart2);
// Reuse relevant credited general anatomy illustrations; other cards remain text-only.
const organImages={"organy-0-1-2":"stavba-budovacpojivovtkn-9","organy-0-3-4":"stavba-svalovtkn-2","organy-0-4-0":"stavba-svalovtkn-0","organy-2-0-2":"stavba-troficktkn-1","organy-2-0-3":"stavba-troficktkn-0","organy-2-0-4":"stavba-troficktkn-2","organy-2-0-5":"stavba-troficktkn-3","organy-2-0-7":"stavba-troficktkn-4","organy-2-1-3":"heart","organy-2-2-0":"vessel","organy-2-3-0":"stavba-troficktkn-8","organy-5-0-1":"stavba-epitelovvstelkovtkn-0","organy-5-0-3":"stavba-budovacpojivovtkn-5","organy-7-1-0":"stavba-nervovtk-1","organy-7-1-1":"stavba-nervovtk-2"};
for(const [target,source] of Object.entries(organImages))if(studyIllustrations[source])studyIllustrations[target]=studyIllustrations[source];
let studyModule=null;
const study3d=()=>studyModule||(studyModule=import('./study-models-v8.js?v=8.0.0'));
const localStudyImages = new Set(["stavba-zkladnstavba-0","stavba-zkladnstavba-1","stavba-zkladnstavba-2","stavba-zkladnstavba-3","stavba-bunnorganely-0","stavba-bunnorganely-1","stavba-bunnorganely-2","stavba-bunnorganely-3","stavba-bunnorganely-4","stavba-bunnorganely-5","stavba-odbukykorganismu-0","stavba-odbukykorganismu-1","stavba-zklady-0","stavba-zklady-1","stavba-zklady-2","stavba-zklady-3","stavba-krajinyhlavyakrku-0","stavba-krajinyhlavyakrku-1","stavba-krajinytrupu-0","stavba-krajinytrupu-1","stavba-krajinytrupu-2","stavba-krajinykonetin-0","stavba-krajinykonetin-1","stavba-krajinykonetin-2","stavba-pehledtkn-0","stavba-pehledtkn-1","stavba-epitelovvstelkovtkn-0","stavba-epitelovvstelkovtkn-1","stavba-epitelovvstelkovtkn-2","stavba-epitelovvstelkovtkn-3","stavba-budovacpojivovtkn-0","stavba-budovacpojivovtkn-1","stavba-budovacpojivovtkn-2","stavba-budovacpojivovtkn-3","stavba-budovacpojivovtkn-4","stavba-budovacpojivovtkn-5","stavba-budovacpojivovtkn-6","stavba-budovacpojivovtkn-7","stavba-budovacpojivovtkn-8","stavba-budovacpojivovtkn-9","stavba-troficktkn-0","stavba-troficktkn-1","stavba-troficktkn-2","stavba-troficktkn-3","stavba-troficktkn-4","stavba-troficktkn-5","stavba-troficktkn-6","stavba-troficktkn-7","stavba-troficktkn-8","stavba-troficktkn-9","stavba-svalovtkn-0","stavba-svalovtkn-1","stavba-svalovtkn-2","stavba-svalovtkn-3","stavba-nervovtk-0","stavba-nervovtk-1","stavba-nervovtk-2","stavba-nervovtk-3","stavba-nervovtk-4","stavba-nervovtk-5"]);
const localStudyImage = type => type==='cell'?'stavba-zkladnstavba-0':localStudyImages.has(type)?type:null;
const studyImage=(type,alt)=>{const local=localStudyImage(type);if(local)return '<img class="study-render rendered study-photo" src="./assets/study/'+local+'.png" alt="'+escape(alt)+'" title="Výuková AI ilustrace" loading="lazy" decoding="async" width="520" height="300">';const entry=studyIllustrations[type];if(!entry)return '<span class="study-image-unavailable">Ilustrace není k dispozici</span>';return '<img class="study-render rendered study-photo" src="'+commonsImage(entry[0])+'" alt="'+escape(alt)+'" title="'+escape(entry[1]+' · '+entry[2])+'" loading="lazy" decoding="async" width="520" height="300">';};
const studyImageCredit=type=>{if(localStudyImage(type))return '';const entry=studyIllustrations[type];return entry?'<a class="study-image-source" href="'+commonsPage(entry[0])+'" target="_blank" rel="noopener noreferrer" title="'+escape(entry[1]+' · '+entry[2])+'">'+escape(entry[1])+' · zdroj a licence</a>':'';};
// Manually uploaded organ illustrations. An absent asset leaves the previous illustration (or text-only card) intact.
const organLocalStudyImages=new Set(["organy-0-0-0","organy-0-0-1","organy-0-0-2","organy-0-1-0","organy-0-1-1","organy-0-1-2","organy-0-1-3","organy-0-1-4","organy-0-2-0","organy-0-2-1","organy-0-2-2","organy-0-3-0","organy-0-3-1","organy-0-3-2","organy-0-3-3","organy-0-3-4","organy-0-4-0","organy-0-4-1","organy-0-4-2","organy-0-4-3","organy-0-4-4","organy-0-4-5","organy-1-0-0","organy-1-0-1","organy-1-0-2","organy-1-0-3","organy-1-0-4","organy-1-1-0","organy-1-1-1","organy-1-1-2","organy-1-1-3","organy-1-1-4","organy-1-2-0","organy-1-2-1","organy-1-2-2","organy-1-3-0","organy-1-3-1","organy-1-3-2","organy-1-4-0","organy-1-4-1","organy-1-4-2","organy-1-4-3","organy-1-4-4","organy-1-5-0","organy-1-5-1","organy-1-5-2","organy-1-5-3","organy-3-0-0","organy-3-0-1","organy-3-0-2","organy-3-1-0","organy-3-1-1","organy-3-1-2","organy-3-1-3","organy-3-1-4","organy-3-1-5","organy-3-2-0"]);
function studyCardVisual(x,organ){
 const fallback=(!organ||studyIllustrations[x.key])?studyImage(x.key,x.name)+studyImageCredit(x.key):'';
 if(!organ||!organLocalStudyImages.has(x.key))return fallback?'<div class="study-visual">'+fallback+'</div>':'';
 return '<div class="study-visual"><img class="study-render rendered study-photo" data-organ-local src="./assets/study/'+x.key+'.png" alt="'+escape(x.name)+'" title="Výuková AI ilustrace" loading="lazy" decoding="async" width="1672" height="941">'+(fallback?'<div data-organ-fallback style="display:none">'+fallback+'</div>':'')+'</div>';
}
document.addEventListener('error',event=>{
 const img=event.target;if(!(img instanceof HTMLImageElement)||!img.hasAttribute('data-organ-local'))return;
 const holder=img.parentElement;if(!holder)return;
 const fallback=holder.querySelector('[data-organ-fallback]');
 if(fallback){img.remove();fallback.style.display='contents';}else holder.remove();
},true);
function setupStudy(root,k,modelOnly=false){
 study3d().then(m=>{if(!root.isConnected||root.hidden||(!modelOnly&&page!=='theory')||(modelOnly&&page!=='model'))return;const host=root.querySelector('[data-study-model]');if(modelOnly&&host&&Number(host.dataset.studyModel)===k)m.mountStudyModel(host,k).catch(e=>{if(host.isConnected)host.textContent='Prostorový model se nepodařilo zobrazit.';console.warn(e);});m.hydrateStudyImages(root);}).catch(e=>{const host=root.querySelector('[data-study-model]');if(host)host.textContent='Prostorový atlas se nepodařilo načíst. Zkontroluj připojení.';console.warn(e);});
}
function studyModelPanel(k){return '<section class="study3d" id="study-model" data-study-model="'+k+'"><p>Načítám interaktivní 3D atlas…</p></section>';}


const chapters=[
 {id:'roviny',title:'Anatomické roviny a směry',topics:['Anatomické roviny','Anatomické směry'],color:'#328c81',bg:'#dceee9',icon:'axis',live:true},
 {id:'stavba',title:'Stavba těl hospodářských zvířat',topics:['Krajiny těla','Buňka','Tkáně'],color:'#8871ad',bg:'#eee9f6',icon:'cell'},
 {id:'organy',title:'Orgánové soustavy',topics:['Pohybová soustava','Trávicí soustava','Oběhová soustava','Dýchací soustava','Vylučovací soustava','Kožní soustava','Endokrinní soustava','Nervová soustava','Smyslové orgány'],color:'#b58353',bg:'#f4e9dc',icon:'heart'},
 {id:'reprodukce',title:'Reprodukce',topics:['Pohlavní ústrojí','Dospělost','Říje a páření','Oplození','Zárodek a plod','Březost a porod','Mléčná žláza'],color:'#b97491',bg:'#f5e5ed',icon:'dna'},
 {id:'zootechnika',title:'Zootechnika',topics:['Původ hospodářských zvířat','Domestikace','Základní chovatelské pojmy','Plemena','Užitkové vlastnosti'],color:'#7d9858',bg:'#e8efdf',icon:'farm'},
 {id:'zdravi',title:'Zdraví a nemoc',topics:['Charakteristika','Rozdělení nemocí','Hygiena a prevence'],color:'#c26969',bg:'#f8e6e5',icon:'heart'},
 {id:'plemenareni',title:'Plemenářská práce',topics:['Výběr zvířat','Metody plemenitby','Organizace plemenářské práce'],color:'#a58b59',bg:'#f2ecdc',icon:'branch'}
];
const shapes={menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',axis:'<path d="M4 20V4m0 16h16M4 20l11-11M1 7l3-3 3 3m10 10 3 3-3 3m-6-14h4v4"/>',cell:'<ellipse cx="12" cy="12" rx="9" ry="8"/><circle cx="12" cy="12" r="3"/><path d="M5 10l2 1m10 4 2-1M10 5v2"/>',bone:'<path d="M6 3a3 3 0 0 1 4 4l7 7a3 3 0 1 1 4 4 3 3 0 1 1-4 4l-7-7a3 3 0 1 1-4-4 3 3 0 0 1 0-8Z" transform="translate(-1 -1) scale(.98)"/>',lungs:'<path d="M11 3v9m2-9v9m-2-2C6 3 2 11 2 17c0 3 7 4 9 0zm2 0c5-7 9 1 9 7 0 3-7 4-9 0z"/>',brain:'<path d="M12 5c-2-4-7-2-7 2-4 1-4 7-1 8-1 4 3 7 8 4 5 3 9 0 8-4 3-1 3-7-1-8 0-4-5-6-7-2Zm0 0v14M5 7l3 2m11-2-3 2M4 15l4-2m12 2-4-2"/>',dna:'<path d="M6 3c0 10 12 8 12 18M18 3c0 10-12 8-12 18M7 5h10M9 9h6m-6 6h6m-8 4h10"/>',farm:'<path d="M3 8h13l3-4 3 2-1 7-4 3H6l-3-2zm2 8v5m4-5v5m6-5v5m4-7v7M3 8 1 5"/>',heart:'<path d="M20 5c-3-3-7 0-8 2-1-2-5-5-8-2-5 5 3 12 8 15 5-3 13-10 8-15Z"/><path d="M3 12h5l2-4 3 8 2-4h6"/>',branch:'<circle cx="12" cy="4" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 6v6M5 17v-5h14v5"/>',layers:'<path d="m12 3 10 6-10 6L2 9zm-9 11 9 5 9-5M3 18l9 5 9-5"/>',directions:'<path d="M12 2v20M2 12h20m-13-7 3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',tag:'<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7" cy="7" r="1"/>',settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',rotate:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h7"/>',center:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',camera:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5L3 7m9 5v10"/>',opacity:'<path d="M12 2C8 8 4 12 4 16a8 8 0 0 0 16 0c0-4-4-8-8-14Z"/><path d="M8 16a4 4 0 0 0 4 4"/>',panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'};
const ico=(name)=>'<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true">'+(shapes[name]||shapes.cube)+'</svg>';
function art(ch){
 const horse='<g stroke="#91aaa9" stroke-width="1.1" stroke-linejoin="round"><path fill="#d2dfdf" d="M49 61 74 53 121 58 145 47 157 22 174 17 190 34 184 45 169 44 156 76 139 88 140 117 151 130 137 130 125 100 124 86 83 86 72 109 79 130 65 130 60 108 64 84 47 79Z"/><path fill="#a9bfc2" d="m49 61-19 10-13 29 14-9 14-19m30-19 19 18-11 15-19-2m30-13 27-13 18 30-45-17m51-24 12-25 12 22-13 32m18-59 5-13 4 17"/><path fill="#f3f8f8" d="m94 71 27-13-17-2m53-34 17-5 10 28-15-1"/></g><path d="M48 38h117v68H48z" fill="#79b8df" fill-opacity=".2" stroke="#6b9dc3"/><path d="m37 69 132 0 25 25H62z" fill="#69c8ae" fill-opacity=".24" stroke="#49a98d"/><path d="m104 37 25-16v86l-25 18z" fill="#e1a36b" fill-opacity=".25" stroke="#d39a61"/>';
 if(ch.id==='roviny')return '<svg viewBox="0 0 210 145" aria-hidden="true"><ellipse cx="103" cy="132" rx="75" ry="7" fill="#19333c" opacity=".06"/>'+horse+'</svg>';
 return '<svg viewBox="0 0 210 145" aria-hidden="true"><circle cx="105" cy="72" r="58" fill="#fff" opacity=".36"/><circle cx="105" cy="72" r="43" fill="#fff" opacity=".37"/><g transform="translate(57 24) scale(4)" stroke="'+ch.color+'" stroke-width="1.25" fill="none" stroke-linecap="round" stroke-linejoin="round">'+shapes[ch.icon]+'</g><circle cx="166" cy="32" r="5" fill="'+ch.color+'" opacity=".22"/><circle cx="43" cy="108" r="8" fill="'+ch.color+'" opacity=".13"/></svg>';
}
const $=id=>document.getElementById(id);
let chapter=-1,topic=0,mode='',focus=false,annieOpen=false;
const mobile=()=>matchMedia('(max-width:760px)').matches;
const home=$('atlasHome'),lesson=$('atlasLesson'),viewer=$('atlasViewer'),empty=$('atlasEmpty'),viewport=$('viewport'),drawer=$('atlasDrawer');
let page='home',term='',previewYear='all';
const routes={home:'atlasHome',theory:'atlasTheory',models:'atlasModels',games:'atlasGames',quiz:'atlasQuiz',profile:'atlasProfile',model:'atlasLesson'};
const owl='<img class="annie-icon" src="./assets/annie.svg" alt="" width="34" height="34">';
const person='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M5 19c1-7 13-7 14 0"/></svg>';
const book='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c-3-3-7-3-10-2v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-7-1-10 2Zm0 0v16"/></svg>';
const check='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="3"/><path d="m8 12 3 3 5-6M9 4V2h6v2"/></svg>';
const gameIcon='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10c3 0 4 3 5 8 1 4-2 5-4 3l-3-3H9l-3 3c-2 2-5 1-4-3 1-5 2-8 5-8Z"/><path d="M5 11h6m-3-3v6m8-3h.1m3 2h.1"/></svg>';
const key=(i,k)=>chapters[i].id+'/'+k;
const data=(i,k)=>lessons[key(i,k)]||[];
const hasModel=(i,k)=>modelCatalog.some(m=>m.chapter===chapters[i]?.id&&m.topics.includes(k));
const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const topicAllowed=(i,k)=>previewYear==='all'||!topicYears[key(i,k)]?.length||topicYears[key(i,k)].includes(Number(previewYear));
const studyOrder=[1,2,0];
const shownTopics=(i)=>(chapters[i].id==='stavba'?studyOrder.map(k=>({t:chapters[i].topics[k],k})):chapters[i].topics.map((t,k)=>({t,k}))).filter(({k})=>topicAllowed(i,k));
// Local continuation history: real opened items only, never simulated progress.
// Compatibility with the former three organ chapters.
const legacyOrganOffsets={'organy-1':0,'organy-2':3,'organy-3':6};
function canonicalTopic(id,k){
 if(Object.prototype.hasOwnProperty.call(legacyOrganOffsets,id))return {id:'organy',topic:k<0?-1:legacyOrganOffsets[id]+Math.min(2,Math.max(0,k))};
 return {id,topic:k};
}
const recentKey='anatomy4all.recent.v1';
function getRecent(){try{const a=JSON.parse(localStorage.getItem(recentKey)||'[]');return Array.isArray(a)?a.filter(x=>x&&Number.isInteger(x.topic)&&x.topic>=0).map(x=>({...x,...canonicalTopic(x.id,x.topic)})).filter(x=>x&&['theory','model'].includes(x.page)&&chapters.some(c=>c.id===x.id&&Number.isInteger(x.topic)&&x.topic>=0&&x.topic<c.topics.length)).slice(0,12):[];}catch{return [];}}
function remember(next,i,k){if(!['theory','model'].includes(next)||i<0||k<0)return;if(next==='theory'&&!data(i,k).length)return;if(next==='model'&&!hasModel(i,k))return;const item={page:next,id:chapters[i].id,topic:k};try{localStorage.setItem(recentKey,JSON.stringify([item,...getRecent().filter(x=>!(x.page===next&&x.id===item.id&&x.topic===k))].slice(0,12)));}catch{}}
function renderNav(){
 const tabs=[['home','Domů',ico('home')],['theory','Teorie',book],['models','3D modely',ico('cube')],['games','Hry',gameIcon],['quiz','Kvízy',check]];
 const html=tabs.map(([id,label,icon])=>'<button type="button" data-page="'+id+'" class="'+((page===id||(id==='models'&&page==='model'))?'active':'')+'" '+((page===id||(id==='models'&&page==='model'))?'aria-current="page"':'')+'>'+icon+'<span>'+label+'</span></button>').join('');
 $('mobileNav').innerHTML=html;$('desktopNav').innerHTML=html;
 $('atlasHomeLink').classList.toggle('active',page==='profile');
}
function yearBar(){return '<div class="v6-year"><strong>Ročník:</strong>'+['all','1','2','3','4'].map(y=>'<button type="button" data-year="'+y+'" class="'+(previewYear===y?'active':'')+'" aria-pressed="'+(previewYear===y)+'">'+(y==='all'?'Všechny':y+'. ročník')+'</button>').join('')+'</div><p class="v6-muted">Nepřiřazená témata jsou dostupná všem. Rozdělení podle ročníků postupně doplníme.</p>'}
function renderRecent(){
 const items=getRecent().filter(x=>topicAllowed(chapters.findIndex(c=>c.id===x.id),x.topic)).slice(0,8);
 $('homeRecent').innerHTML=items.length?'<div class="recent-strip">'+items.map(x=>{const i=chapters.findIndex(c=>c.id===x.id),ch=chapters[i];return '<button type="button" class="recent-item" data-'+x.page+'="'+i+'/'+x.topic+'"><span class="recent-icon" style="background:'+ch.bg+';color:'+ch.color+'">'+(x.page==='model'?ico('cube'):ico(ch.icon))+'</span><strong>'+escape(ch.topics[x.topic])+'</strong><small>'+(x.page==='model'?'3D model':'Teorie')+'</small></button>'}).join('')+'</div>':'<div class="recent-empty">'+book+'<span>Až otevřeš výukové téma nebo model, objeví se tady pro rychlý návrat.</span></div>';
}
let bannerIndex=0,bannerTarget=null,bannerScrollTimer=null,bannerPaused=true,bannerLastMove=0;
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
function renderBanners(){
 const last=getRecent().find(x=>x.page==='model'),lastI=last?chapters.findIndex(c=>c.id===last.id):0,lastK=last?last.topic:0;
 const modelAction=hasModel(lastI,lastK)?'data-model="'+lastI+'/'+lastK+'"':'data-page="models"';
 const banners=[
 {title:'Rozpracované kvízy',text:'Procvičování znalostí a testy',cta:'Přejít na kvízy',action:'data-page="quiz"',color:'mint',art:check},
 {title:'Zajímavé téma',text:'Jak se orientovat na těle zvířete?',cta:'Objevit téma',action:'data-theory="0/0"',color:'gold',art:art(chapters[0])},
 {title:'Tip od Annie',text:'Zkus vyhledat mediánní rovinu.',cta:'Zeptat se Annie',action:'data-action="annie-tip"',color:'lilac',art:owl},
 {title:last?'Pokračovat ve 3D modelu':'Prozkoumej 3D atlas',text:last?chapters[lastI].topics[lastK]:'Kůň – anatomické roviny a směry',cta:'Otevřít model',action:modelAction,color:'blue',art:art(chapters[0])}
 ];
 $('bannerTrack').innerHTML=banners.map((x,i)=>'<article class="home-banner '+x.color+'" data-banner="'+i+'"><div class="banner-copy"><h2>'+x.title+'</h2><p>'+escape(x.text)+'</p><button type="button" '+x.action+'>'+x.cta+' →</button></div><div class="banner-art" aria-hidden="true">'+x.art+'</div></article>').join('');
 $('bannerDots').innerHTML=banners.map((x,i)=>'<button type="button" data-banner-go="'+i+'" aria-label="Banner '+(i+1)+'" class="'+(bannerIndex===i?'active':'')+'"></button>').join('');
 clearTimeout(bannerScrollTimer);bannerTarget=null;bannerIndex=Math.min(bannerIndex,banners.length-1);
 selectBanner(bannerIndex,false);updateBannerPause();
}
function selectBanner(i,animate=true){
 const track=$('bannerTrack'),cards=[...track.children];if(!cards.length)return;
 const next=((i%cards.length)+cards.length)%cards.length;bannerIndex=next;bannerTarget=next;bannerLastMove=Date.now();
 const el=cards[next],left=el.offsetLeft-cards[0].offsetLeft;
 track.scrollTo({left,behavior:animate&&!reducedMotion.matches?'smooth':'instant'});
 updateBannerDots();
 clearTimeout(bannerScrollTimer);bannerScrollTimer=setTimeout(syncBanner,650);
}
function syncBanner(){
 const t=$('bannerTrack'),a=[...t.children];if(!a.length||home.hidden)return;
 const x=t.scrollLeft;bannerIndex=a.reduce((best,el,i)=>Math.abs(el.offsetLeft-a[0].offsetLeft-x)<Math.abs(a[best].offsetLeft-a[0].offsetLeft-x)?i:best,0);bannerTarget=null;updateBannerDots();
}
function updateBannerDots(){$('bannerDots').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===bannerIndex);b.setAttribute('aria-current',i===bannerIndex?'true':'false');});}
function updateBannerPause(){const b=$('bannerPause');b.hidden=reducedMotion.matches;b.textContent=bannerPaused?'▶':'Ⅱ';b.setAttribute('aria-label',bannerPaused?'Spustit automatické střídání bannerů':'Pozastavit automatické střídání bannerů');b.title=b.getAttribute('aria-label');}
function renderHome(){
 $('atlasCards').innerHTML=chapters.map((ch,i)=>shownTopics(i).length?'<button class="home-topic" data-ch="'+i+'" style="--tile-bg:'+ch.bg+';--tile-color:'+ch.color+'"><span class="topic-art">'+art(ch)+'</span><span class="topic-title">'+ch.title+'<small>'+shownTopics(i).length+' témat</small></span><span class="topic-arrow">›</span></button>':'').join('');
 $('homeYears').innerHTML=yearBar();renderBanners();renderRecent();
}

function recallCards(id,inLesson=false){
 const questions=studyQuizzes[id]||[];
 return '<div class="study-recall">'+questions.map(([q,a],i)=>'<details class="study-question"'+(inLesson?' id="annie-question-'+i+'"':'')+'><summary><span class="study-number">'+(i+1)+'</span><span>'+escape(q)+'</span><span class="study-reveal" aria-hidden="true">+</span></summary><p>'+escape(a)+'</p></details>').join('')+'</div>';
}

const studySteps=[
 {k:1,title:'Buňka',type:'cell',why:'Nejmenší stavební a funkční jednotka.',next:'Podobně specializované buňky společně s mezibuněčnou hmotou tvoří tkáň.'},
 {k:2,title:'Tkáně',type:'epithelium',why:'Skupiny buněk plní společné úkoly.',next:'Různé tkáně spolupracují uvnitř orgánu. Například srdce obsahuje svalovou, nervovou i pojivovou tkáň.'},
 {k:0,title:'Krajiny těla',type:'horse',why:'Vnější členění celého organismu.',next:'Když známe stavbu těla i jeho krajiny, můžeme přesně popisovat polohu orgánů, svalů nebo nálezů.'}
];
const groupLinks={
 'Základní stavba':'Nejprve si představ buňku jako celek. Membrána odděluje její vnitřek od okolí a jádro uchovává genetickou informaci.',
 'Buněčné organely':'Uvnitř buňky jednotlivé organely spolupracují: získávají energii, vytvářejí a upravují látky a udržují její stavbu.',
 'Od buňky k organismu':'Buňky nezůstávají izolované. Z buněk a mezibuněčné hmoty vznikají tkáně – další krok výuky.',
 'Přehled tkání':'Buňky se liší stavbou podle toho, jaký úkol v těle plní. Pět skupin v této lekci odpovídá členění v prezentaci.',
 'Epitelové (výstelkové) tkáně':'Představ si povrch těla a vnitřní výstelku orgánů: epitel tvoří hranici, chrání a umožňuje výměnu látek.',
 'Budovací (pojivové) tkáně':'Pod výstelkou potřebuje tělo oporu, spojení a ochranu. Tyto úkoly zajišťují pojivové tkáně.',
 'Trofické tkáně':'Buňky potřebují živiny a kyslík. Krev, míza a tkáňový mok pomáhají propojit výživu s činností ostatních tkání.',
 'Svalové tkáně':'Živiny a kyslík umožňují svalovým buňkám pracovat. Svalovina zajišťuje pohyb končetin, srdce i vnitřních orgánů.',
 'Nervová tkáň':'Aby orgány pracovaly koordinovaně, musí si části těla předávat informace. Nervová tkáň přijímá a vede signály.',
 'Základy':'Celý organismus můžeme popisovat podle jeho stavby a funkce. Pro orientaci nejprve rozlišujeme hlavu, trup a končetiny.',
 'Krajiny hlavy a krku':'Začínáme u hlavy a pokračujeme po krku směrem k trupu.',
 'Krajiny trupu':'Na krk navazuje vlastní trup. Jeho povrch dělíme na oblasti hrudníku, hřbetu, břicha a pánve.',
 'Krajiny končetin':'Nakonec sledujeme končetiny od místa spojení s trupem směrem ke kopytu nebo paznehtu.'
};
function studyMap(){
 return '<section class="study-map"><small class="study-eyebrow">JAK TO SPOLU SOUVISÍ</small><h2>Od buňky k celému zvířeti</h2><p>Každá úroveň vzniká spoluprací částí předchozí úrovně. Krajiny těla pak popisují povrch celého organismu.</p><img class="study-map-illustration" src="./assets/study/stavba-odbukykorganismu-0.png" alt="Buňka → tkáň → orgán (srdce) → orgánová soustava (krevní oběh)." width="1672" height="941" decoding="async"><div class="study-map-note"><strong>Příklad: srdce a krevní oběh</strong><p>Svalové buňky tvoří srdeční svalovinu. Ta spolu s dalšími tkáněmi vytváří srdce. Srdce a cévy společně zajišťují krevní oběh v těle zvířete.</p></div></section>';
}
function studyOverview(i,k){
 return studyMap()+'<div class="study-route"><small class="study-eyebrow">DOPORUČENÝ POSTUP STUDIA</small><div class="study-route-grid">'+studySteps.map((step,n)=>'<article class="study-route-card '+(k===step.k?'current':'')+'">'+studyImage(step.k===2?'tissues':step.type,step.title)+'<div class="study-route-content"><div class="study-route-meta"><span class="study-step">Krok '+(n+1)+' / 3</span>'+(k===step.k?'<span class="study-route-status">Právě studuješ</span>':'')+'</div><strong>'+step.title+'</strong><p>'+step.why+'</p><div class="study-route-actions"><button type="button" class="v6-primary" data-theory="'+i+'/'+step.k+'">'+book+' Otevřít lekci</button><button type="button" class="v6-secondary" data-model="'+i+'/'+step.k+'"'+(hasModel(i,step.k)?'':' disabled')+'>'+ico('cube')+' Otevřít 3D modely</button></div></div></article>').join('')+'</div></div>';
}
function studyBridge(i,k){
 const n=studyOrder.indexOf(k),step=studySteps[n],next=studySteps[n+1],prev=studySteps[n-1];
 return '<section class="study-bridge"><small class="study-eyebrow">PROPOJENÍ UČIVA</small><h3>'+ (next?'Proč pokračujeme na téma '+next.title.toLowerCase()+'?':'Jak na kapitolu navážeme?')+'</h3><p>'+escape(step.next)+'</p>'+(k===2?'<div class="study-tissue-links"><span>Epitel → kůže a sliznice</span><span>Pojivo → kostra a šlachy</span><span>Trofické → krevní oběh</span><span>Svalové → pohyb</span><span>Nervové → řízení těla</span></div>':'')+'<div class="study-next-row">'+(prev?'<button type="button" class="v6-secondary" data-theory="'+i+'/'+prev.k+'">‹ '+prev.title+'</button>':'')+(next?'<button type="button" class="v6-primary" data-theory="'+i+'/'+next.k+'">Pokračovat: '+next.title+' →</button>':'<button type="button" class="v6-primary" data-theory="0/0">Anatomické roviny a směry →</button>')+'</div></section>';
}

function organOverview(i){
 const c=chapters[i];return '<div class="study-route"><small class="study-eyebrow">PŘEHLED ORGÁNOVÝCH SOUSTAV</small><p>Prozkoumej stavbu a funkci jednotlivých soustav a rozdíly mezi druhy hospodářských zvířat.</p><div class="study-route-grid">'+shownTopics(i).map(({t,k})=>{
 const id=key(i,k),ready=!!studyMeta[id],items=data(i,k),image=k===0?'organy-0-1-2':k===2?'heart':null;
 return '<article class="study-route-card">'+(image?studyImage(image,t)+studyImageCredit(image):'')+'<div class="study-route-content"><div class="study-route-meta"><span class="study-step">'+String(k+1).padStart(2,'0')+' / '+c.topics.length+'</span><span class="study-route-status">'+(ready?items.length+' karet':'Připravujeme')+'</span></div><strong>'+escape(t)+'</strong><p>'+escape(ready?studyMeta[id].intro:'Obsah doplníme podle studijních podkladů.')+'</p><div class="study-route-actions"><button type="button" class="v6-primary" data-theory="'+i+'/'+k+'"'+(ready?'':' disabled')+'>'+book+' Otevřít lekci</button><button type="button" class="v6-secondary" data-model="'+i+'/'+k+'"'+(hasModel(i,k)?'':' disabled')+'>'+ico('cube')+' Otevřít 3D modely</button></div></div></article>';
 }).join('')+'</div></div>';
}
function organTopicNav(i,k){
 const c=chapters[i];return '<nav class="study-topic-nav" aria-label="Témata kapitoly"><div class="study-topic-nav-head"><strong>Témata kapitoly</strong><button type="button" class="v6-link" data-ch="'+i+'">Přehled kapitoly →</button></div><div class="study-topic-tabs" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">'+shownTopics(i).map(({t,k:j})=>'<button type="button" class="study-topic-tab'+(k===j?' current':'')+'" data-theory="'+i+'/'+j+'"'+(k===j?' aria-current="page"':'')+(studyMeta[key(i,j)]?'':' disabled')+'><small>'+(j+1)+' / '+c.topics.length+'</small><strong>'+escape(t)+'</strong></button>').join('')+'</div></nav>';
}
function organBridge(i,k){
 const prev=k>0&&studyMeta[key(i,k-1)],next=studyMeta[key(i,k+1)];
 const connections=['Kosti a svaly potřebují živiny a kyslík. Trávicí a oběhová soustava je pomáhají dodávat.','Vstřebané živiny se dostávají do krve; krev je rozvádí do tkání.','Krev přenáší kyslík získaný v plicích a odvádí oxid uhličitý.','Oběhová soustava propojuje výměnu plynů v plicích s tkáněmi. Ledviny pomáhají udržovat stálé vnitřní prostředí.','Ledviny filtrují krev a odvádějí odpadní látky. Spolu s dalšími soustavami udržují homeostázu.','Kůže chrání tělo, přijímá podněty a pomáhá regulovat teplotu. Hormony ovlivňují růst srsti i činnost mléčné žlázy.','Hormony a nervové vzruchy koordinují činnost orgánů; hypotalamus propojuje oba způsoby řízení.','Nervová soustava zpracovává informace přijaté smyslovými receptory.','Smyslové orgány spolu s nervovou soustavou umožňují zvířeti reagovat na okolí. Všechny soustavy spolupracují.'];
 return '<section class="study-bridge"><small class="study-eyebrow">PROPOJENÍ UČIVA</small><p>'+escape(connections[k]||'')+'</p><div class="study-next-row">'+(prev?'<button type="button" class="v6-secondary" data-theory="'+i+'/'+(k-1)+'">‹ '+escape(chapters[i].topics[k-1])+'</button>':'')+(next?'<button type="button" class="v6-primary" data-theory="'+i+'/'+(k+1)+'">Pokračovat: '+escape(chapters[i].topics[k+1])+' →</button>':'<button type="button" class="v6-primary" data-ch="'+i+'">Přehled kapitoly →</button>')+'</div></section>';
}
function studyTopicNav(i,k){
 return '<nav class="study-topic-nav" aria-label="Témata kapitoly"><div class="study-topic-nav-head"><strong>Témata kapitoly</strong><button type="button" class="v6-link" data-ch="'+i+'">Přehled kapitoly →</button></div><div class="study-topic-tabs">'+studySteps.map((step,n)=>'<button type="button" class="study-topic-tab'+(k===step.k?' current':'')+'" data-theory="'+i+'/'+step.k+'"'+(k===step.k?' aria-current="page"':'')+'><small>'+ (n+1) +' / 3</small><strong>'+escape(step.title)+'</strong></button>').join('')+'</div></nav>';
}
function studyFold(title,content,{id='',accent='#328c81',count=''}={}){
 return '<details class="study-group study-fold"'+(id?' id="'+id+'"':'')+' style="--study-accent:'+accent+'"><summary><span class="study-fold-dot" aria-hidden="true"></span><strong>'+escape(title)+'</strong>'+(count?'<small>'+escape(count)+'</small>':'')+'<span class="study-fold-chevron" aria-hidden="true"></span></summary><div class="study-fold-content">'+content+'</div></details>';
}
function studyLesson(i,k){
 const id=key(i,k),meta=studyMeta[id],items=data(i,k),groups=[...new Set(items.map(x=>x.group))],questions=studyQuizzes[id]||[],organ=chapters[i].id==="organy";
 const sections=groups.map((g,n)=>{
  const cards=items.filter(x=>x.group===g);
  return studyFold(g,(groupLinks[g]&&!organ?'<p class="study-group-context">'+escape(groupLinks[g])+'</p>':'')+'<div class="study-grid">'+cards.map(x=>'<div class="study-card" id="annie-card-'+items.indexOf(x)+'" style="--study-accent:'+x.color+'">'+studyCardVisual(x,organ)+'<div class="study-card-body"><h4>'+escape(x.name)+'</h4><p>'+escape(x.text)+'</p></div></div>').join('')+'</div>',{id:'study-group-'+n,accent:cards[0].color,count:String(cards.length)});
 }).join('');
 const related=!organ&&k===0?studyFold('Související učivo','<div class="v6-actions"><button type="button" class="v6-secondary" data-theory="0/0">Anatomické roviny</button><button type="button" class="v6-secondary" data-theory="0/1">Anatomické směry</button><button type="button" class="v6-primary" data-model="0/0">'+ico('cube')+' Prozkoumat 3D roviny koně</button></div>'):'';
 return '<article class="v6-article study-lesson"><div class="study-intro"><small class="study-eyebrow">KROK '+(organ?k+1:studyOrder.indexOf(k)+1)+' / '+(organ?chapters[i].topics.length:3)+'</small><h2>'+escape(chapters[i].topics[k])+'</h2><p>'+escape(meta.intro)+'</p><div class="study-stats"><span>'+items.length+' výukových karet</span><span>'+questions.length+' kontrolních otázek</span></div></div><div class="study-jumps"><button type="button" class="v6-secondary" data-model="'+i+'/'+k+'"'+(hasModel(i,k)?'':' disabled')+'>'+ico('cube')+' Otevřít 3D modely</button></div>'+sections+related+studyFold('Ověř si znalosti','<p>Odpověz si nahlas a potom rozbal správnou odpověď.</p>'+recallCards(id,true),{id:'study-review',count:String(questions.length)})+studyFold('Propojení učiva',organ?organBridge(i,k):studyBridge(i,k))+studyFold('Studijní podklady','<div class="study-source"><p>'+escape(meta.source)+'</p>'+(meta.note?'<p>'+escape(meta.note)+'</p>':'')+'</div>')+'</article>';
}

function renderTheory(){
 const root=$('atlasTheory');
 if(chapter<0){root.innerHTML='<h1>Teorie</h1><p class="atlas-intro">Vyber si výukovou kapitolu.</p>'+yearBar()+'<div class="v6-list">'+chapters.map((c,i)=>shownTopics(i).length?'<button class="v6-row" data-ch="'+i+'"><span class="v6-symbol" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon)+'</span><span><strong>'+c.title+'</strong><small>'+shownTopics(i).length+' témat</small></span><b>›</b></button>':'').join('')+'</div>';return;}
 const c=chapters[chapter],items=topic<0?[]:data(chapter,topic);
 root.innerHTML='<button class="v6-link" data-page="theory">‹ Všechny kapitoly</button><div class="v6-chapter" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon)+'<h1>'+c.title+'</h1></div>'+(c.id==='stavba'?(topic<0?studyOverview(chapter,topic):studyTopicNav(chapter,topic)):c.id==='organy'?(topic<0?organOverview(chapter):organTopicNav(chapter,topic)):'<h2>Témata kapitoly</h2><div class="v6-list">'+shownTopics(chapter).map(({t,k})=>'<button class="v6-row '+(topic===k?'selected':'')+'" data-theory="'+chapter+'/'+k+'">'+book+'<span><strong>'+t+'</strong></span><b>›</b></button>').join('')+'</div>')+(topic<0?'':studyMeta[key(chapter,topic)]?studyLesson(chapter,topic):('<article class="v6-article"><h2>'+c.topics[topic]+'</h2>'+(items.length?items.map((x,n)=>'<div class="v6-definition" id="annie-card-'+n+'"><h3 style="color:'+(x.color||'#328c81')+'">'+x.name+'</h3><p>'+escape(x.text)+'</p>'+(hasModel(chapter,topic)?'<button class="v6-link" data-model="'+chapter+'/'+topic+'" data-highlight="'+x.key+'">Zobrazit ve 3D →</button>':'')+'</div>').join(''):'<p class="v6-muted">Výukový obsah připravujeme podle prezentace.</p>')+(hasModel(chapter,topic)?'<button class="v6-primary" data-model="'+chapter+'/'+topic+'">'+ico('cube')+' Otevřít související 3D model</button>':'')+'</article>'));
 if(c.id==='stavba')setupStudy(root,topic);
}
function renderModels(){
 const root=$('atlasModels');root.innerHTML='<h1>3D modely</h1><p class="atlas-intro">Knihovna interaktivních anatomických modelů.</p><div class="atlas-grid">'+modelCatalog.map(m=>{const i=chapters.findIndex(c=>c.id===m.chapter);return '<button class="atlas-card" data-model="'+i+'/'+m.topics[0]+'" style="--tile-bg:'+chapters[i].bg+'"><div class="atlas-art">'+(m.chapter==='stavba'?studyImage(m.topics[0]===1?'cell':m.topics[0]===2?'tissues':'horse',m.title):art(chapters[i]))+'</div><div class="atlas-card-content"><h2>'+m.title+'</h2><p><span>'+(m.chapter==='stavba'?'Interaktivní 3D atlas':'3D atlas · AR beta')+'</span><span class="available">Otevřít →</span></p></div></button>'}).join('')+'</div><p class="v6-muted">Další modely přidáme postupně s výukovými kapitolami.</p>';
 study3d().then(m=>{if(page==='models')m.hydrateStudyImages(root);}).catch(console.warn);
}
const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function annieFind(q, chapters, lessons, quizzes) {
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const tokens=s=>norm(s).match(/[a-z0-9]+/g)||[];
 const stop=new Set('co je jsou jak jaka jake jaky jakou jakeho jakych kde kdy proc k cemu cim ktery ktera ktere kterych mi prosim a se si to ten ta ty v ve na o z ze do u s za od pro po ukaz vysvetli popis rekni najdu najit slouzi funguje znamena plni ma maji mam mame mate dela delaji vyjmenuj kolik rozdil mezi podle tvoreny sklada skladaji'.split(' '));
 const alias=w=>/^(typ|druh|skupin)/.test(w)?'typ':w;
 const termsOf=s=>[...new Set(tokens(s).filter(w=>w.length>2&&!stop.has(w)).map(alias))];
 const terms=termsOf(q);
 if(!terms.length)return {hits:[],topics:[]};
 const match=(w,t)=>{if(w===t)return 1;if(w.length>=5&&t.length>=5&&w.slice(0,5)===t.slice(0,5))return .72;if(w.length>=4&&t.length>=4&&['bunk','tkan','sval','kost','krev','nerv','jadr'].includes(w.slice(0,4))&&w.slice(0,4)===t.slice(0,4))return .72;return 0;};
 const strength=(w,words)=>words.reduce((m,t)=>Math.max(m,match(w,t)),0);
 const hits=[],topics=[];
 chapters.forEach((c,i)=>c.topics.forEach((topic,k)=>{
  const id=c.id+'/'+k, items=lessons[id]||[];
  const topicTokens=tokens(topic+' '+c.title);
  if(!items.length){const covered=terms.filter(w=>strength(w,topicTokens)).length;if(covered===terms.length)topics.push({i,k,name:topic});return;}
  items.forEach((x,n)=>{
   if(!x.text)return;
   const title=tokens(x.name), body=tokens(x.text), group=tokens(x.group);
   const parts=terms.map(w=>{const a=strength(w,title),b=strength(w,body),g=strength(w,group),t=strength(w,topicTokens);return {direct:Math.max(a,b),score:a*12+b*4+g*1.5+t};});
   const covered=parts.filter(p=>p.direct>0).length;
   if(!covered||covered/terms.length<.6)return;
   const score=parts.reduce((s,p)=>s+p.score,0)+covered/terms.length*12+(norm(x.name)===norm(q).trim()?12:0);
   hits.push({i,k,name:x.name,text:x.text,group:x.group,key:x.key,anchor:'annie-card-'+n,score,covered,kind:'lesson'});
  });
  (quizzes[id]||[]).forEach(([question,answer],n)=>{
   const full=tokens(question).join(' ')===tokens(q).join(' ');
   const questionTerms=termsOf(question).filter(w=>!['prezentace','pet','tri','dva','dve'].includes(w));
   const equivalent=terms.length>=2&&terms.length===questionTerms.length&&terms.every(w=>strength(w,questionTerms))&&questionTerms.every(w=>strength(w,terms));
   if(!(full||equivalent)||!answer)return;
   hits.push({i,k,name:question,text:answer,group:'Ověř si znalosti',anchor:'annie-question-'+n,score:full?1000:500,covered:terms.length,kind:'quiz'});
  });
 }));
 hits.sort((a,b)=>b.covered-a.covered||b.score-a.score);
 const first=hits[0];return {hits:first?hits.filter(x=>x.covered===first.covered&&x.score>=first.score*.64).slice(0,3):[],topics:topics.slice(0,3)};
}

function search(q){return annieFind(q,chapters,lessons,studyQuizzes);}
function renderSearch(){
 const out=$('annieResults');if(!out)return;
 if(!term.trim()){out.innerHTML='<p class="v6-muted">Zkus například „K čemu slouží mitochondrie?“ nebo „Co je mediánní rovina?“.</p>';return;}
 const {hits,topics}=search(term);
 const resultCard=(r,primary)=>'<article class="v6-result"><small class="v6-muted">'+(primary?(r.kind==='quiz'?'Odpověď z kontrolní otázky':'Nejbližší pasáž z učiva'):'Další související pasáž')+'</small><h3>'+escape(r.name)+'</h3><p>„'+escape(r.text)+'“</p><p class="v6-muted"><strong>Zdroj:</strong> '+escape(chapters[r.i].title+' › '+chapters[r.i].topics[r.k]+(r.group?' › '+r.group:''))+'</p><div class="v6-actions"><button type="button" class="v6-primary" data-theory="'+r.i+'/'+r.k+'" data-annie-anchor="'+escape(r.anchor)+'">'+book+' Otevřít zdroj →</button>'+(hasModel(r.i,r.k)?'<button type="button" class="v6-secondary" data-model="'+r.i+'/'+r.k+'" data-highlight="'+escape(r.key||'')+'">'+ico('cube')+' 3D model</button>':'')+'</div></article>';
 out.innerHTML=hits.length?'<h2>Našla jsem v učivu</h2>'+hits.map((r,n)=>resultCard(r,n===0)).join(''):'<p class="v6-muted">V dostupném učivu jsem nenašla odpovídající pasáž. Zkus přesnější anatomický pojem.</p>'+(topics.length?'<p class="v6-muted">Tato související témata zatím nemají výukový text:</p>'+topics.map(r=>'<button type="button" class="v6-secondary" data-theory="'+r.i+'/'+r.k+'">'+escape(r.name)+' →</button>').join(''):'');
}
function renderAnnie(){
 $('atlasAnnie').innerHTML='<div class="annie-head">'+owl+'<div><strong>Annie</strong><small>Vyhledávání v aplikaci</small></div><button id="annieClose" type="button" aria-label="Zavřít Annie">×</button></div><div class="annie-body"><p class="annie-greeting">Ahoj! Zeptej se mě na anatomii. Najdu ti citaci z učiva a ukážu, kde ji najdeš.</p><form id="annieSearch" class="v6-search" role="search"><input id="annieQuery" type="search" aria-label="Otázka pro Annie" placeholder="Zeptej se na anatomii…" value="'+escape(term)+'"><button class="v6-primary" type="submit">Zeptat se</button></form><div id="annieResults" aria-live="polite"></div></div>';
 $('annieClose').addEventListener('click',()=>setAnnie(false,true));
 $('annieSearch').addEventListener('submit',e=>{e.preventDefault();term=$('annieQuery').value;renderSearch();});
 $('annieQuery').addEventListener('input',e=>{term=e.target.value;renderSearch();});renderSearch();
}
function setAnnie(open,returnFocus=false){annieOpen=!!open;$('atlasAnnie').hidden=!annieOpen;$('annieBubble').setAttribute('aria-expanded',String(annieOpen));$('annieBubble').setAttribute('aria-label',annieOpen?'Zavřít Annie':'Otevřít Annie');if(annieOpen){renderAnnie();if(!mobile())$('annieQuery').focus({preventScroll:true});}else if(returnFocus)$('annieBubble').focus({preventScroll:true});}
function renderQuiz(){
 const blocks=chapters.map((c,i)=>{
 const available=c.topics.map((t,k)=>({t,k,q:studyQuizzes[key(i,k)]})).filter(x=>x.q?.length);
 if(!available.length)return '';
 return '<div class="v6-chapter" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon)+'<h1>'+escape(c.title)+'</h1></div>'+available.map(({t,k,q})=>'<details class="v6-article study-quiz-topic"><summary><span><strong>'+escape(t)+'</strong><small>'+q.length+' otázek</small></span><span class="study-reveal" aria-hidden="true">+</span></summary>'+recallCards(key(i,k))+'<button type="button" class="v6-link" data-theory="'+i+'/'+k+'">Přejít na teorii →</button></details>').join('');
 }).join('');
 $('atlasQuiz').innerHTML='<h1>Kvízy</h1><p class="atlas-intro">Vyber si téma, zkus odpovědět bez nápovědy a zkontroluj správnou odpověď. Výsledky se zatím neukládají.</p>'+blocks+'<div class="v6-list"><div class="v6-row disabled"><span class="v6-symbol">'+check+'</span><span><strong>Bodované testy</strong><small>Připravujeme</small></span></div><button class="v6-row" data-page="profile"><span class="v6-symbol">'+ico('branch')+'</span><span><strong>Moje výsledky</strong><small>Po připojení uživatelských účtů</small></span><b>›</b></button></div>';
}
function renderProfile(){
 $('atlasProfile').innerHTML='<h1>Můj profil</h1><div class="v6-article"><div class="v6-profile-head">'+person+'<h2>Studuj vlastním tempem</h2></div><p>Přihlášený uživatel si bude moci zvolit ročník a ukládat výsledky kvízů.</p><button class="v6-primary" disabled>Přihlásit se</button> <button class="v6-secondary" disabled>Vytvořit účet</button><p class="v6-muted">Uživatelské účty zatím nejsou připojené k databázi. Přihlášení zprovozníme po nastavení autentizace.</p></div><div class="v6-article"><h2>Ročník</h2><p>Jako host máš přístup ke všem tématům.</p><p class="v6-muted">Volba ročníku v profilu bude dostupná po přihlášení. Dočasný filtr v přehledu není uložený účet.</p><h2>Moje výsledky</h2><p class="v6-muted">Historie kvízů bude dostupná po přihlášení.</p></div><div class="v6-article"><h2>Zdroje a licence</h2><p class="v6-muted">Model: <a href="https://sketchfab.com/3d-models/animal-cell-downloadable-ddc40bb0900544959f02d3ff83c32615" target="_blank" rel="noopener">Animal cell – Downloadable</a> – Lauri Purhonen, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Upraveno pro Anatomy4All: materiály, orientace a české popisky.</p></div><button class="v6-link" data-page="home">‹ Pokračovat bez přihlášení</button>';
}
function routePage(next,i=-1,k=-1,write=true){
 if(!routes[next])next='home';
 if((next==='theory'||next==='model')&&i>=0&&(!chapters[i]||k>=chapters[i].topics.length)){i=-1;k=-1;}
 if(next==='model'&&(i<0||k<0||!hasModel(i,k)))next='models';
 UI.resetActivity();
 if(studyModule)studyModule.then(m=>m.unmountStudyModel()).catch(()=>{});if(focus)toggleFocus();setDrawer('');
 page=next;chapter=i;topic=k;remember(next,i,k);
 Object.entries(routes).forEach(([name,id])=>{$(id).hidden=name!==page;});
 if(page==='home')UI.home();
 if(page==='theory'){UI.theory(i,k);if(i===1&&k>=0)setupStudy($('atlasTheory'),k);}
 if(page==='models')UI.models();
 if(page==='quiz'||page==='games')UI.exercises(page,i,k);
 if(page==='profile'){renderProfile();UI.renderProfile();}
 if(page==='model'){
  const c=chapters[i];$('chapterCrumb').textContent=c.title;$('topicTitle').textContent=c.topics[k];$('topicSelect').innerHTML=c.topics.map((t,j)=>hasModel(i,j)?'<option value="'+j+'">'+t+'</option>':'').join('');$('topicSelect').value=String(k);empty.hidden=true;
  let studyHost=$('atlasStudyViewer');if(!studyHost){studyHost=document.createElement('div');studyHost.id='atlasStudyViewer';lesson.append(studyHost);}
  if(c.id==='stavba'){viewer.hidden=true;studyHost.hidden=false;studyHost.innerHTML='<div class="v6-model-links"><button class="v6-link" data-page="models">‹ Všechny 3D modely</button><button class="v6-primary" data-theory="'+i+'/'+k+'">Související teorie →</button></div>'+studyModelPanel(k);setupStudy(studyHost,k,true);}
  else{studyHost.hidden=true;studyHost.replaceChildren();viewer.hidden=false;$('modelTheoryLink').dataset.theory=i+'/'+k;if(k===1)setDrawer('directions');}
  UI.modelToolbar(i,k);
 }
 renderNav();if(write){const hash='#'+page+((['theory','model','games','quiz'].includes(page))&&i>=0&&chapters[i]?'/'+chapters[i].id+(k>=0?'/'+k:''):'');if(location.hash!==hash)history.pushState(null,'',hash);}
 window.scrollTo(0,0);UI.afterRoute();requestAnimationFrame(()=>window.atlas3d?.resize());
}
function fromHash(){
 const [p,id,k]=location.hash.slice(1).split('/');
 if(p==='annie'){routePage('home',-1,-1,false);setAnnie(true);return;}
 if(routes[p]){
  const mapped=canonicalTopic(id,k===undefined?-1:Number(k)||0);
  const i=chapters.findIndex(c=>c.id===mapped.id);
  routePage(p,i,mapped.topic,false);
 }else{
  const mapped=canonicalTopic(p,Number(id)||0);
  const i=chapters.findIndex(c=>c.id===mapped.id);
  if(i>=0){const t=Math.min(chapters[i].topics.length-1,Math.max(0,mapped.topic));routePage(hasModel(i,t)?'model':'theory',i,t,false);}
  else routePage('home',-1,-1,false);
 }
}
function setDrawer(value){mode=value===mode?'':value;drawer.hidden=!mode;drawer.dataset.mode=mode;const titles={planes:'Anatomické roviny',directions:'Anatomické směry',views:'Pohledy',opacity:'Průhlednost',settings:'Nastavení modelu'};$('drawerTitle').textContent=titles[mode]||'';$('drawerViews').hidden=mode!=='views';$('drawerOpacity').hidden=mode!=='opacity';document.querySelectorAll('[data-drawer]').forEach(b=>{b.classList.toggle('active',b.dataset.drawer===mode);b.setAttribute('aria-pressed',String(b.dataset.drawer===mode));});}
function toggleFocus(){focus=!focus;if(focus){setDrawer('');}viewport.classList.toggle('atlas-focus',focus);document.body.classList.toggle('atlas-focus-mode',focus);requestAnimationFrame(()=>window.atlas3d?.resize());}
const button=(icon,label,action,cls='')=>'<button type="button" class="'+cls+'" title="'+label+'" aria-label="'+label+'" '+action+'>'+ico(icon)+'</button>';
const dock=(icon,label,action)=>'<button type="button" '+action+' title="'+label+'">'+ico(icon)+'<span>'+label+'</span></button>';
$('atlasHomeLink').innerHTML=person;
$('atlasLeft').innerHTML=button('layers','Roviny','data-drawer="planes"')+button('directions','Směry','data-drawer="directions"')+button('tag','Popisky','data-action="labels"')+button('settings','Nastavení','data-drawer="settings"');
$('atlasRight').innerHTML=button('plus','Přiblížit','data-action="zoom-in"')+button('minus','Oddálit','data-action="zoom-out"')+button('rotate','Otočit model','data-action="rotate"')+button('center','Vycentrovat','data-action="center"');
$('atlasTop').innerHTML='<button type="button" class="ar-launch" data-action="ar">'+ico('cube')+' AR</button>'+button('camera','Snímek modelu','data-action="snapshot"')+button('focus','Skrýt rozhraní','data-action="focus"');
$('atlasDock').innerHTML=dock('layers','Roviny','data-drawer="planes"')+dock('directions','Směry','data-drawer="directions"')+dock('cube','Pohledy','data-drawer="views"')+dock('opacity','Průhlednost','data-drawer="opacity"')+dock('center','Vycentrovat','data-action="center"')+dock('focus','Soustředění','data-action="focus"')+dock('tag','Popisky','data-action="labels"')+dock('plus','Přiblížit','data-action="zoom-in"')+dock('minus','Oddálit','data-action="zoom-out"')+dock('rotate','Otočit','data-action="rotate"')+dock('camera','Snímek','data-action="snapshot"')+dock('settings','Nastavení','data-drawer="settings"');
$('atlasReturn').innerHTML=ico('focus')+' Zobrazit ovládání';
$('drawerViews').append(document.querySelector('.view-nav'));$('drawerViews').querySelector('.view-nav').className='atlas-view-buttons';
$('atlasDrawer').append(document.querySelector('.controls-panel'));
$('modelOpacity').addEventListener('input',e=>{window.atlas3d?.opacity(Number(e.target.value)/100);$('modelOpacityValue').textContent=e.target.value+' %';});
$('planeOpacityProxy').addEventListener('input',e=>{const el=$('opacityRange');el.value=e.target.value;el.dispatchEvent(new Event('input',{bubbles:true}));$('planeOpacityValue').textContent=e.target.value+' %';});
$('opacityRange').addEventListener('input',e=>{$('planeOpacityProxy').value=e.target.value;$('planeOpacityValue').textContent=e.target.value+' %';});
$('showLabels').addEventListener('change',()=>document.querySelectorAll('[data-action="labels"]').forEach(b=>{b.classList.toggle('active',$('showLabels').checked);b.setAttribute('aria-pressed',String($('showLabels').checked));}));
$('topicSelect').addEventListener('change',e=>routePage('model',chapter,Number(e.target.value)));
$('annieBubble').addEventListener('click',()=>setAnnie(!annieOpen));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&annieOpen){e.stopPropagation();setAnnie(false,true);}});
$('bannerPrev').addEventListener('click',()=>selectBanner(bannerIndex-1));$('bannerNext').addEventListener('click',()=>selectBanner(bannerIndex+1));
$('bannerTrack').addEventListener('scroll',()=>{clearTimeout(bannerScrollTimer);bannerScrollTimer=setTimeout(syncBanner,150);},{passive:true});
$('bannerTrack').addEventListener('pointerdown',()=>{bannerLastMove=Date.now();},{passive:true});
$('bannerPause').addEventListener('click',()=>{bannerPaused=!bannerPaused;bannerLastMove=Date.now();updateBannerPause();});
reducedMotion.addEventListener('change',updateBannerPause);
window.addEventListener('resize',()=>{if(page==='home')selectBanner(bannerIndex,false);});
setInterval(()=>{
 const carousel=document.querySelector('.home-banners');
 if(page!=='home'||document.hidden||mobile()||bannerPaused||reducedMotion.matches||bannerTarget!==null||!carousel||carousel.matches(':hover,:focus-within')||Date.now()-bannerLastMove<6000)return;
 selectBanner(bannerIndex+1);
},500);
$('atlasHomeLink').addEventListener('click',()=>routePage('profile'));$('atlasBrand').addEventListener('click',()=>routePage('home'));$('crumbHome').addEventListener('click',()=>routePage('home'));$('closeDrawer').addEventListener('click',()=>setDrawer(''));
async function openAR(){
 const dialog=$('atlasAr'),status=$('arStatus'),root=$('arModel');dialog.showModal();root.replaceChildren();const source=window.atlas3d?.source();if(!source){status.textContent='Nejdřív načti model koně z dostupného webového zdroje. Vlastní lokální soubor zatím v AR nepodporujeme.';return;}
 status.textContent='Načítám model pro AR…';try{await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');await customElements.whenDefined('model-viewer');if(!dialog.open)return;const mv=document.createElement('model-viewer');mv.setAttribute('src',source);mv.setAttribute('ar','');mv.setAttribute('ar-modes','webxr scene-viewer quick-look');mv.setAttribute('camera-controls','');mv.setAttribute('ar-scale','auto');mv.setAttribute('alt','3D model koně');const arBtn=document.createElement('button');arBtn.slot='ar-button';arBtn.className='ar-start';arBtn.textContent='Umístit do prostoru';mv.append(arBtn);mv.addEventListener('load',()=>{status.textContent=mv.canActivateAR?'Model připraven. Klepni na Umístit do prostoru.':'3D náhled je připraven; AR není na tomto zařízení dostupné.';});mv.addEventListener('error',()=>{status.textContent='Model se nepodařilo načíst do AR prohlížeče.';});mv.addEventListener('ar-status',e=>{if(e.detail.status==='failed')status.textContent='AR se nepodařilo spustit. Zkontroluj podporu telefonu a oprávnění kamery.';});root.append(mv);}catch(e){status.textContent='AR prohlížeč se nepodařilo načíst. Zkontroluj připojení.';}
}
$('arClose').addEventListener('click',()=>$('atlasAr').close());$('atlasAr').addEventListener('close',()=>$('arModel').replaceChildren());
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.studyJump){document.getElementById(b.dataset.studyJump)?.scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'start'});}
 else if(b.dataset.bannerGo!==undefined)selectBanner(Number(b.dataset.bannerGo));
 else if(b.dataset.page){if(b.closest('#atlasAnnie'))setAnnie(false);routePage(b.dataset.page);}
 else if(b.dataset.year){previewYear=b.dataset.year;if(page==='home')UI.home();else if(page==='theory')UI.theory(chapter,topic);renderNav();}
 else if(b.dataset.ch!==undefined)routePage('theory',Number(b.dataset.ch),-1);
 else if(b.dataset.theory){if(b.closest('#atlasAnnie'))setAnnie(false);const [i,k]=b.dataset.theory.split('/').map(Number);routePage('theory',i,k);if(b.dataset.annieAnchor){const target=$(b.dataset.annieAnchor);if(target){if(target.tagName==='DETAILS')target.open=true;for(let fold=target.closest('details');fold;fold=fold.parentElement?.closest('details'))fold.open=true;requestAnimationFrame(()=>{target.scrollIntoView({block:'center',behavior:reducedMotion.matches?'instant':'smooth'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});});}}}
 else if(b.dataset.model){if(b.closest('#atlasAnnie'))setAnnie(false);const [i,k]=b.dataset.model.split('/').map(Number);const highlight=b.dataset.highlight;routePage('model',i,k);if(highlight&&i===0){const selector=k===0?'[data-plane="'+highlight+'"]':'[data-direction="'+highlight+'"],[data-glossary="'+highlight+'"]';const target=document.querySelector(selector);if(target){if(k===0){document.querySelectorAll('.plane-toggle').forEach(p=>{const wanted=p===target;if((p.getAttribute('aria-pressed')==='true')!==wanted)p.click();});}else if(target.getAttribute('aria-pressed')!=='true')target.click();if(!mode)setDrawer(k===0?'planes':'directions');}}}
 else if(b.dataset.drawer)setDrawer(b.dataset.drawer);
 else if(b.dataset.action){const m=window.atlas3d;switch(b.dataset.action){case'zoom-in':m?.zoom(1.2);break;case'zoom-out':m?.zoom(1/1.2);break;case'rotate':m?.rotate(20);break;case'center':m?.center();break;case'focus':toggleFocus();break;case'labels':$('showLabels').click();break;case'snapshot':m?.snapshot();break;case'ar':openAR();break;case'annie-tip':term='mediánní rovina';setAnnie(true);break;}}
});
window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',fromHash);matchMedia('(max-width:760px)').addEventListener('change',()=>{requestAnimationFrame(()=>window.atlas3d?.resize());});
const heroAnimal=(kind)=>kind==='left'?'<svg viewBox="0 0 220 145" aria-hidden="true"><g fill="#c6e7dc"><circle cx="35" cy="112" r="52"/><circle cx="105" cy="120" r="65"/><circle cx="185" cy="128" r="45"/></g><g stroke="#b48b6a" stroke-width="1.5" stroke-linejoin="round"><path fill="#f3e7d6" d="M37 139 33 65 51 39 85 43 109 68 101 139Z"/><path fill="#b68b65" d="M43 69 21 51 14 64 36 83M91 67 114 44 125 60 105 85"/><path fill="#f5eee2" d="M39 54 58 32 82 32 101 56 93 100 48 100Z"/><path fill="#b58a69" d="M41 54 58 32 64 70 48 79M82 32 101 56 94 79 78 66"/><path fill="#e9b9ae" d="M47 88 64 79 86 82 95 94 86 109 59 111 47 101Z"/><path d="M58 31 50 19 43 30 48 41M84 32 94 19 101 32 95 43" fill="#d7c6a9"/><circle cx="55" cy="72" r="3" fill="#493b30"/><circle cx="84" cy="72" r="3" fill="#493b30"/></g><g stroke="#d39b98" stroke-width="1.5"><path d="M124 140 118 92 131 68 161 66 185 85 189 140" fill="#f2c7c1"/><path d="m125 84-9-28 25 12m26 0 24-12-9 30" fill="#efb6b0"/><ellipse cx="153" cy="108" rx="19" ry="13" fill="#e8a9a8"/><circle cx="147" cy="108" r="2" fill="#b67775"/><circle cx="159" cy="108" r="2" fill="#b67775"/><circle cx="137" cy="89" r="2.5" fill="#594747"/><circle cx="168" cy="89" r="2.5" fill="#594747"/></g></svg>':'<svg viewBox="0 0 220 145" aria-hidden="true"><g fill="#c6e7dc"><circle cx="40" cy="123" r="48"/><circle cx="125" cy="115" r="65"/><circle cx="200" cy="125" r="45"/></g><g stroke="#9e795c" stroke-width="1.4" stroke-linejoin="round"><path fill="#a87d59" d="M124 145 124 55 146 16 172 23 189 50 201 69 190 90 164 83 152 145Z"/><path fill="#78583f" d="M145 16 127 31 117 67 124 145 137 145 141 56Z"/><path fill="#c9a17c" d="m147 20 1-17 13 16m9 3 12-15 1 32M147 20 171 23 183 49 164 83 146 65Z"/><path fill="#e0c3a3" d="m164 83 19-34 18 20-11 21Z"/><circle cx="174" cy="44" r="3" fill="#42342d"/></g><g stroke="#b8aa96" stroke-width="1.4"><path fill="#f7f1e7" d="M16 143 12 108 24 83 56 77 84 89 99 118 93 143Z"/><path fill="#eee7da" d="M25 92 12 82 7 91 23 105m53-14 17-11 8 11-17 15"/><path fill="#e4d1ba" d="M30 90 53 81 76 94 70 122 53 133 36 122Z"/><circle cx="42" cy="105" r="2.5" fill="#50423c"/><circle cx="64" cy="105" r="2.5" fill="#50423c"/></g></svg>';
document.querySelector('.hero-left').innerHTML=heroAnimal('left');document.querySelector('.hero-right').innerHTML=heroAnimal('right');
const UI=createAtlasUI({chapters,lessons,studyMeta,studyQuizzes,modelCatalog,escape,ico,art,data,key,hasModel,shownTopics,studyCardVisual,studyImage,studyImageCredit,getRecent,route:routePage,yearBar,person,studyMap,studyBridge,organBridge,groupLinks,navIcon:id=>id==='theory'?book:id==='quiz'?check:id==='games'?gameIcon:ico(id==='models'?'cube':'home'),currentChapter:()=>chapter,currentPage:()=>page,setYear:y=>{previewYear=y;}});
previewYear=UI.setProfileYear();
fromHash();
