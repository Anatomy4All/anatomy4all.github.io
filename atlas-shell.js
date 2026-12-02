import {lessons,topicYears,modelCatalog} from "./atlas-content.js?v=6.0.0";

const chapters=[
 {id:'roviny',title:'Anatomické roviny a směry',topics:['Anatomické roviny','Anatomické směry'],color:'#328c81',bg:'#dceee9',icon:'axis',live:true},
 {id:'stavba',title:'Stavba těl hospodářských zvířat',topics:['Krajiny těla','Buňka','Tkáně'],color:'#8871ad',bg:'#eee9f6',icon:'cell'},
 {id:'organy-1',title:'Orgánové soustavy I',topics:['Pohybová soustava','Trávicí soustava','Oběhová soustava'],color:'#b58353',bg:'#f4e9dc',icon:'bone'},
 {id:'organy-2',title:'Orgánové soustavy II',topics:['Dýchací soustava','Vylučovací soustava','Kožní soustava'],color:'#478ab1',bg:'#e0eef5',icon:'lungs'},
 {id:'organy-3',title:'Orgánové soustavy III',topics:['Endokrinní soustava','Nervová soustava','Smyslové orgány'],color:'#8871ad',bg:'#ece8f5',icon:'brain'},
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
let chapter=-1,topic=0,mode='',focus=false,sheetOpen=false;
const mobile=()=>matchMedia('(max-width:760px)').matches;
const navEl=$('atlasNav'),veil=$('atlasVeil'),home=$('atlasHome'),lesson=$('atlasLesson'),viewer=$('atlasViewer'),empty=$('atlasEmpty'),viewport=$('viewport'),drawer=$('atlasDrawer');
function setSheet(open){
 sheetOpen=!!open&&mobile();
 $('mobileChapterSheet').hidden=!sheetOpen;veil.hidden=!sheetOpen;
 const b=document.querySelector('[data-action="chapters"]');if(b){b.classList.toggle('active',sheetOpen);b.setAttribute('aria-expanded',String(sheetOpen));}
}
let page='home',term='',previewYear='all';
const routes={home:'atlasHome',theory:'atlasTheory',models:'atlasModels',quiz:'atlasQuiz',annie:'atlasAnnie',profile:'atlasProfile',model:'atlasLesson'};
const owl='<img class="annie-icon" src="./assets/annie.svg" alt="" width="34" height="34">';
const person='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M5 19c1-7 13-7 14 0"/></svg>';
const book='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c-3-3-7-3-10-2v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-7-1-10 2Zm0 0v16"/></svg>';
const check='<svg class="atlas-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="3"/><path d="m8 12 3 3 5-6M9 4V2h6v2"/></svg>';
const key=(i,k)=>chapters[i].id+'/'+k;
const data=(i,k)=>lessons[key(i,k)]||[];
const hasModel=(i,k)=>modelCatalog.some(m=>m.chapter===chapters[i]?.id&&m.topics.includes(k));
const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const topicAllowed=(i,k)=>previewYear==='all'||!topicYears[key(i,k)]?.length||topicYears[key(i,k)].includes(Number(previewYear));
const shownTopics=(i)=>chapters[i].topics.map((t,k)=>({t,k})).filter(({k})=>topicAllowed(i,k));
function renderNav(){
 const entry=(i,c)=>'<button type="button" data-ch="'+i+'" aria-label="'+c.title+'" class="rail-button '+(i===chapter?'active':'')+'"><span style="color:'+c.color+'">'+ico(c.icon)+'</span><span class="rail-flyout" aria-hidden="true">'+c.title+'</span></button>';
 $('navList').innerHTML='<button type="button" data-page="home" aria-label="Domů" class="rail-button '+(page==='home'?'active':'')+'">'+ico('grid')+'<span class="rail-flyout">Domů</span></button><div class="rail-divider"></div>'+chapters.map((c,i)=>shownTopics(i).length?entry(i,c):'').join('');
 const tabs=[['home','Domů',ico('home')],['theory','Teorie',book],['models','3D modely',ico('cube')],['quiz','Kvízy',check],['annie','Annie',owl]];
 $('mobileNav').innerHTML=tabs.map(([id,label,icon])=>'<button type="button" data-page="'+id+'" class="'+((page===id||(id==='models'&&page==='model'))?'active':'')+'" '+((page===id||(id==='models'&&page==='model'))?'aria-current="page"':'')+'>'+icon+'<span>'+label+'</span></button>').join('');
 $('atlasHomeLink').classList.toggle('active',page==='profile');
}
function yearBar(){return '<div class="v6-year"><strong>Ročník:</strong>'+['all','1','2','3','4'].map(y=>'<button type="button" data-year="'+y+'" class="'+(previewYear===y?'active':'')+'">'+(y==='all'?'Všechny':y+'. ročník')+'</button>').join('')+'</div><p class="v6-muted">Rozdělení učiva podle ročníků doplníme podle výukových podkladů. Nepřiřazená témata zůstávají dostupná všem.</p>'}
function renderHome(){
 $('atlasCards').innerHTML=chapters.map((c,i)=>shownTopics(i).length?'<button class="atlas-card" data-ch="'+i+'" style="--tile-bg:'+c.bg+'"><div class="atlas-art">'+art(c)+'</div><div class="atlas-card-content"><h2>'+c.title+'</h2><p><span>'+shownTopics(i).length+' témat</span><span>Otevřít →</span></p></div></button>':'').join('');
 $('homeYears').innerHTML=yearBar();
}
function renderTheory(){
 const root=$('atlasTheory');
 if(chapter<0){root.innerHTML='<h1>Teorie</h1><p class="atlas-intro">Vyber si výukovou kapitolu.</p>'+yearBar()+'<div class="v6-list">'+chapters.map((c,i)=>shownTopics(i).length?'<button class="v6-row" data-ch="'+i+'"><span class="v6-symbol" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon)+'</span><span><strong>'+c.title+'</strong><small>'+shownTopics(i).length+' témat</small></span><b>›</b></button>':'').join('')+'</div>';return;}
 const c=chapters[chapter],items=topic<0?[]:data(chapter,topic);
 root.innerHTML='<button class="v6-link" data-page="theory">‹ Všechny kapitoly</button><div class="v6-chapter" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon)+'<h1>'+c.title+'</h1></div><h2>Témata kapitoly</h2><div class="v6-list">'+shownTopics(chapter).map(({t,k})=>'<button class="v6-row '+(topic===k?'selected':'')+'" data-theory="'+chapter+'/'+k+'">'+book+'<span><strong>'+t+'</strong></span><b>›</b></button>').join('')+'</div>'+(topic<0?'':('<article class="v6-article"><h2>'+c.topics[topic]+'</h2>'+(items.length?items.map(x=>'<div class="v6-definition"><h3 style="color:'+(x.color||'#328c81')+'">'+x.name+'</h3><p>'+escape(x.text)+'</p>'+(hasModel(chapter,topic)?'<button class="v6-link" data-model="'+chapter+'/'+topic+'" data-highlight="'+x.key+'">Zobrazit ve 3D →</button>':'')+'</div>').join(''):'<p class="v6-muted">Výukový obsah připravujeme podle prezentace.</p>')+(hasModel(chapter,topic)?'<button class="v6-primary" data-model="'+chapter+'/'+topic+'">'+ico('cube')+' Otevřít související 3D model</button>':'')+'</article>'));
}
function renderModels(){
 $('atlasModels').innerHTML='<h1>3D modely</h1><p class="atlas-intro">Knihovna interaktivních anatomických modelů.</p><div class="atlas-grid">'+modelCatalog.map(m=>{const i=chapters.findIndex(c=>c.id===m.chapter);return '<button class="atlas-card" data-model="'+i+'/'+m.topics[0]+'" style="--tile-bg:'+chapters[i].bg+'"><div class="atlas-art">'+art(chapters[i])+'</div><div class="atlas-card-content"><h2>'+m.title+'</h2><p><span>3D atlas · AR beta</span><span class="available">Otevřít →</span></p></div></button>'}).join('')+'</div><p class="v6-muted">Další modely přidáme postupně s výukovými kapitolami.</p>';
}
const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function search(q){
 const words=normalize(q).match(/[a-z0-9]+/g)||[];
 const stop=['co','je','jak','kde','najdu','mi','prosim','a','se','si','to','jaka','jaky','funguje','ukaz','v','na','o','z','do','k','u'];
 const terms=words.filter(w=>!stop.includes(w)&&w.length>2);
 if(!terms.length)return [];
 const score=(title,body)=>terms.reduce((s,w)=>{const stem=w.length>5?w.slice(0,5):w;return s+(normalize(title).includes(w)?8:normalize(title).includes(stem)?5:normalize(body).includes(stem)?2:0)},0);
 const results=[];
 chapters.forEach((c,i)=>c.topics.forEach((t,k)=>{
  const items=data(i,k);
  if(items.length)items.forEach(x=>{const n=score(x.name+' '+t,x.text);if(n)results.push({i,k,name:x.name,text:x.text,score:n,key:x.key});});
  else{const n=score(t+' '+c.title,'');if(n)results.push({i,k,name:t,text:'Téma je v rozcestníku, jeho výukový obsah zatím připravujeme.',score:n});}
 }));
 return results.sort((a,b)=>b.score-a.score).slice(0,10);
}
function renderSearch(){
 const out=$('annieResults');if(!out)return;
 if(!term.trim()){out.innerHTML='<p class="v6-muted">Zkus například „mediánní rovina“ nebo „kraniální“.</p>';return;}
 const results=search(term);
 out.innerHTML='<h2>Výsledky z aplikace</h2>'+(results.length?results.map(r=>'<article class="v6-result"><h3>'+escape(r.name)+'</h3><p>'+escape(r.text)+'</p><div class="v6-actions"><button class="v6-secondary" data-theory="'+r.i+'/'+r.k+'">'+book+' Teorie</button>'+(hasModel(r.i,r.k)?'<button class="v6-secondary" data-model="'+r.i+'/'+r.k+'" data-highlight="'+(r.key||'')+'">'+ico('cube')+' 3D model</button>':'')+'</div></article>').join(''):'<p class="v6-muted">V dostupném obsahu jsem nic nenašla. Zkus jiný anatomický pojem.</p>');
}
function renderAnnie(){
 $('atlasAnnie').innerHTML='<h1>Annie</h1><div class="v6-annie-head">'+owl+'<p>Annie vyhledává informace v učivu a 3D modelech aplikace.</p></div><form id="annieSearch" class="v6-search" role="search"><input id="annieQuery" type="search" aria-label="Hledaný pojem" placeholder="Co hledáš?" value="'+escape(term)+'"><button class="v6-primary" type="submit">Hledat</button></form><div id="annieResults" aria-live="polite"></div>';
 $('annieSearch').addEventListener('submit',e=>{e.preventDefault();term=$('annieQuery').value;renderSearch();});
 $('annieQuery').addEventListener('input',e=>{term=e.target.value;renderSearch();});renderSearch();
}
function renderQuiz(){
 $('atlasQuiz').innerHTML='<h1>Kvízy</h1><p class="atlas-intro">Procvičování znalostí a testy.</p><div class="v6-list"><div class="v6-row disabled"><span class="v6-symbol">'+check+'</span><span><strong>Rychlé procvičení</strong><small>Připravujeme</small></span></div><div class="v6-row disabled"><span class="v6-symbol">'+book+'</span><span><strong>Test kapitoly</strong><small>Připravujeme</small></span></div><button class="v6-row" data-page="profile"><span class="v6-symbol">'+ico('branch')+'</span><span><strong>Moje výsledky</strong><small>Po připojení uživatelských účtů</small></span><b>›</b></button></div>';
}
function renderProfile(){
 $('atlasProfile').innerHTML='<h1>Můj profil</h1><div class="v6-article"><div class="v6-profile-head">'+person+'<h2>Studuj vlastním tempem</h2></div><p>Přihlášený uživatel si bude moci zvolit ročník a ukládat výsledky kvízů.</p><button class="v6-primary" disabled>Přihlásit se</button> <button class="v6-secondary" disabled>Vytvořit účet</button><p class="v6-muted">Uživatelské účty zatím nejsou připojené k databázi. Přihlášení zprovozníme po nastavení autentizace.</p></div><div class="v6-article"><h2>Ročník</h2><p>Jako host máš přístup ke všem tématům.</p><p class="v6-muted">Volba ročníku v profilu bude dostupná po přihlášení. Dočasný filtr v přehledu není uložený účet.</p><h2>Moje výsledky</h2><p class="v6-muted">Historie kvízů bude dostupná po přihlášení.</p></div><button class="v6-link" data-page="home">‹ Pokračovat bez přihlášení</button>';
}
function routePage(next,i=-1,k=-1,write=true){
 if(!routes[next])next='home';
 if((next==='theory'||next==='model')&&i>=0&&(!chapters[i]||k>=chapters[i].topics.length)){i=-1;k=-1;}
 if(next==='model'&&(i<0||k<0||!hasModel(i,k)))next='models';
 if(focus)toggleFocus();setSheet(false);setDrawer('');
 page=next;chapter=i;topic=k;
 Object.entries(routes).forEach(([name,id])=>{$(id).hidden=name!==page;});
 if(page==='home')renderHome();
 if(page==='theory')renderTheory();
 if(page==='models')renderModels();
 if(page==='quiz')renderQuiz();
 if(page==='annie')renderAnnie();
 if(page==='profile')renderProfile();
 if(page==='model'){
  const c=chapters[i];$('chapterCrumb').textContent=c.title;$('topicTitle').textContent=c.topics[k];$('topicSelect').innerHTML=c.topics.map((t,j)=>hasModel(i,j)?'<option value="'+j+'">'+t+'</option>':'').join('');$('topicSelect').value=String(k);viewer.hidden=false;empty.hidden=true;
  $('modelTheoryLink').dataset.theory=i+'/'+k;
  if(k===1)setDrawer('directions');
 }
 renderNav();if(write){const hash='#'+page+((page==='theory'||page==='model')&&i>=0?'/'+chapters[i].id+(k>=0?'/'+k:''):'');if(location.hash!==hash)history.pushState(null,'',hash);}
 window.scrollTo(0,0);requestAnimationFrame(()=>window.atlas3d?.resize());
}
function fromHash(){
 const [p,id,k]=location.hash.slice(1).split('/');
 if(routes[p]){const i=chapters.findIndex(c=>c.id===id);routePage(p,i,k===undefined?-1:Number(k)||0,false);}
 else{const i=chapters.findIndex(c=>c.id===p);if(i>=0){const t=Math.min(chapters[i].topics.length-1,Math.max(0,Number(id)||0));routePage(hasModel(i,t)?'model':'theory',i,t,false);}else routePage('home',-1,-1,false);}
}
function setDrawer(value){mode=value===mode?'':value;drawer.hidden=!mode;drawer.dataset.mode=mode;const titles={planes:'Anatomické roviny',directions:'Anatomické směry',views:'Pohledy',opacity:'Průhlednost',settings:'Nastavení modelu'};$('drawerTitle').textContent=titles[mode]||'';$('drawerViews').hidden=mode!=='views';$('drawerOpacity').hidden=mode!=='opacity';document.querySelectorAll('[data-drawer]').forEach(b=>{b.classList.toggle('active',b.dataset.drawer===mode);b.setAttribute('aria-pressed',String(b.dataset.drawer===mode));});}
function toggleFocus(){focus=!focus;if(focus){setSheet(false);setDrawer('');}viewport.classList.toggle('atlas-focus',focus);document.body.classList.toggle('atlas-focus-mode',focus);requestAnimationFrame(()=>window.atlas3d?.resize());}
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
$('mobileSheetClose').addEventListener('click',()=>setSheet(false));veil.addEventListener('click',()=>setSheet(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheetOpen)setSheet(false);});
$('atlasHomeLink').addEventListener('click',()=>routePage('profile'));$('atlasBrand').addEventListener('click',()=>routePage('home'));$('crumbHome').addEventListener('click',()=>routePage('home'));$('closeDrawer').addEventListener('click',()=>setDrawer(''));
async function openAR(){
 const dialog=$('atlasAr'),status=$('arStatus'),root=$('arModel');dialog.showModal();root.replaceChildren();const source=window.atlas3d?.source();if(!source){status.textContent='Nejdřív načti model koně z dostupného webového zdroje. Vlastní lokální soubor zatím v AR nepodporujeme.';return;}
 status.textContent='Načítám model pro AR…';try{await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');await customElements.whenDefined('model-viewer');if(!dialog.open)return;const mv=document.createElement('model-viewer');mv.setAttribute('src',source);mv.setAttribute('ar','');mv.setAttribute('ar-modes','webxr scene-viewer quick-look');mv.setAttribute('camera-controls','');mv.setAttribute('ar-scale','auto');mv.setAttribute('alt','3D model koně');const arBtn=document.createElement('button');arBtn.slot='ar-button';arBtn.className='ar-start';arBtn.textContent='Umístit do prostoru';mv.append(arBtn);mv.addEventListener('load',()=>{status.textContent=mv.canActivateAR?'Model připraven. Klepni na Umístit do prostoru.':'3D náhled je připraven; AR není na tomto zařízení dostupné.';});mv.addEventListener('error',()=>{status.textContent='Model se nepodařilo načíst do AR prohlížeče.';});mv.addEventListener('ar-status',e=>{if(e.detail.status==='failed')status.textContent='AR se nepodařilo spustit. Zkontroluj podporu telefonu a oprávnění kamery.';});root.append(mv);}catch(e){status.textContent='AR prohlížeč se nepodařilo načíst. Zkontroluj připojení.';}
}
$('arClose').addEventListener('click',()=>$('atlasAr').close());$('atlasAr').addEventListener('close',()=>$('arModel').replaceChildren());
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.page)routePage(b.dataset.page);
 else if(b.dataset.year){previewYear=b.dataset.year;if(page==='home')renderHome();else if(page==='theory')renderTheory();renderNav();}
 else if(b.dataset.ch!==undefined)routePage('theory',Number(b.dataset.ch),-1);
 else if(b.dataset.theory){const [i,k]=b.dataset.theory.split('/').map(Number);routePage('theory',i,k);}
 else if(b.dataset.model){const [i,k]=b.dataset.model.split('/').map(Number);const highlight=b.dataset.highlight;routePage('model',i,k);if(highlight){const selector=k===0?'[data-plane="'+highlight+'"]':'[data-direction="'+highlight+'"],[data-glossary="'+highlight+'"]';const target=document.querySelector(selector);if(target){if(k===0){document.querySelectorAll('.plane-toggle').forEach(p=>{const wanted=p===target;if((p.getAttribute('aria-pressed')==='true')!==wanted)p.click();});}else if(target.getAttribute('aria-pressed')!=='true')target.click();if(!mode)setDrawer(k===0?'planes':'directions');}}}
 else if(b.dataset.drawer)setDrawer(b.dataset.drawer);
 else if(b.dataset.action){const m=window.atlas3d;switch(b.dataset.action){case'zoom-in':m?.zoom(1.2);break;case'zoom-out':m?.zoom(1/1.2);break;case'rotate':m?.rotate(20);break;case'center':m?.center();break;case'focus':toggleFocus();break;case'labels':$('showLabels').click();break;case'snapshot':m?.snapshot();break;case'ar':openAR();break;}}
});
window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',fromHash);matchMedia('(max-width:760px)').addEventListener('change',()=>{setSheet(false);requestAnimationFrame(()=>window.atlas3d?.resize());});
fromHash();
