/* Anatomy4All v8 — live content, model links and local study progress. */
export function createAtlasUI(ctx){
const {chapters,lessons,studyMeta,studyQuizzes,modelCatalog,escape:E,ico,art,data,key,hasModel,shownTopics,studyCardVisual,studyImage,studyImageCredit,getRecent,route,yearBar}=ctx;
const $=id=>document.getElementById(id);
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const progressKey='anatomy4all.read.v1',favKey='anatomy4all.favorites.v1',profileKey='anatomy4all.local-profile.v1',gameKey='anatomy4all.games.v1',quizKey='anatomy4all.quizzes.v1';
const colors=['#345d65','#514a73','#795240','#456c62','#724c66','#42607b'];
const coverRoot='./assets/ui/';
const chapterCovers=['01-zaklady.webp','02-stavba-tel.webp','03-organove-soustavy.webp'];
const organCovers=[1,2,4,3,5,8,9,6,7];
function cover(i,k=-1){
 if(i===2&&k>=0)return coverRoot+'lesson-'+String(organCovers[k]).padStart(2,'0')+'.webp';
 if(i===1&&k===2)return coverRoot+'lesson-12.webp';
 if(i===1&&k===0)return coverRoot+'lesson-01.webp';
 if(i>=0&&i<3)return coverRoot+chapterCovers[i];
 return '';
}
const homeCovers=['01-anatomicke-roviny','02-stavba-tel','03-organove-soustavy','04-reprodukce','05-zootechnika','06-zdravi-a-nemoc','07-plemenarska-prace'];
const chapterNumber=i=>String(i+1).padStart(2,'0');
const lessonNumber=(i,k)=>String((i===1?[1,2,0].indexOf(k):k)+1).padStart(2,'0');
const homeThumb=(i,cls)=>{const file=homeCovers[i],base=coverRoot+'home/'+file;if(!file)return thumb(i,-1,cls);const sizes=cls==='a4-home-thumb'?'(max-width: 649px) 170px, 220px':cls==='a4-resume-image'?'(max-width: 649px) 210px, 380px':'(max-width: 649px) 100vw, 520px';return '<img class="'+cls+'" src="'+base+'-480.webp" srcset="'+base+'-480.webp 480w, '+base+'-1152.webp 1152w" sizes="'+sizes+'" alt="" loading="'+(cls==='a4-resume-image'?'eager':'lazy')+'" decoding="async">';};
// Add a supplied MP4 to assets/ui/home-video and list its chapter cover slug here.
const homeVideoReady=new Set([
 // '01-anatomicke-roviny',
]);
function homeMedia(i){
 const slug=homeCovers[i],available=homeVideoReady.has(slug);
 const poster=homeThumb(i,'a4-home-big-art');
 return '<div class="a4-home-media"'+(available?' data-a4-home-media':'')+'>'+poster+(available?'<video class="a4-home-video" data-src="'+coverRoot+'home-video/'+slug+'.mp4" muted playsinline loop preload="none" aria-label="Video kapitoly '+E(chapters[i].title)+'"></video><button type="button" class="a4-home-video-control" data-a4-home-video aria-label="Přehrát video">▶</button>':'')+'</div>';
}
function setHomeVideo(media,play){
 const v=media.querySelector('video');if(!v)return;
 if(!play){v.pause();return;}
 if(media.dataset.failed==='true')return;
 if(!v.dataset.wired){
  v.dataset.wired='true';const b=media.querySelector('[data-a4-home-video]');
  const state=()=>{b.textContent=v.paused?'▶':'Ⅱ';b.setAttribute('aria-label',v.paused?'Přehrát video':'Pozastavit video');};
  v.addEventListener('playing',()=>{media.classList.add('is-video-ready');state();});
  v.addEventListener('pause',state);
  v.addEventListener('error',()=>{media.classList.remove('is-video-ready');media.dataset.failed='true';b.hidden=true;v.hidden=true;});
 }
 v.muted=true;
 if(!v.getAttribute('src'))v.src=v.dataset.src;
 if(media.dataset.userPaused!=='true')v.play().catch(()=>{});
}
function syncHomeVideos(){
 document.querySelectorAll('[data-a4-home-media]').forEach(media=>{
  const active=ctx.currentPage()==='home'&&!document.hidden&&media.closest('.a4-home-chapter')?.classList.contains('is-open');
  if(!active)setHomeVideo(media,false);
  else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setHomeVideo(media,true);
 });
}
const chapterDescription=['Orientace v těle zvířat, anatomické roviny a odborné směry.','Od buňky a tkání po krajiny celého těla.','Stavba a funkce jednotlivých orgánových soustav.','Pohlavní ústrojí, rozmnožování a vývoj.','Chov a užitkové vlastnosti hospodářských zvířat.','Zdraví, prevence a charakteristika nemocí.','Výběr zvířat a metody plemenitby.'];
const thumb=(i,k=-1,cls='')=>{let src=cover(i,k);return src?'<img class="'+cls+'" src="'+src+'" alt="" loading="lazy" decoding="async">':'<div class="a4-art-fallback '+cls+'" style="background:'+chapters[i].bg+'">'+art(chapters[i])+'</div>'};
const count=(i,k)=>data(i,k).length;
function seen(i,k){const values=read(progressKey,{});return new Set(Array.isArray(values[key(i,k)])?values[key(i,k)]:[]);}
function percent(i,k){const n=count(i,k);return n?Math.round(100*data(i,k).filter((x,j)=>seen(i,k).has(x.key||String(j))).length/n):0}
function chapterPercent(i){const t=shownTopics(i).filter(({k})=>count(i,k));return t.length?Math.round(t.reduce((sum,{k})=>sum+percent(i,k),0)/t.length):0}
function mark(i,k,j){const p=read(progressKey,{}),s=seen(i,k),x=data(i,k)[j];if(!x)return;s.add(x.key||String(j));p[key(i,k)]=[...s];write(progressKey,p);const el=$('a4-lesson-progress');if(el&&activeLesson?.i===i&&activeLesson?.k===k)el.textContent=percent(i,k)+' % přečteno';const card=$('annie-card-'+j);if(card&&activeLesson?.i===i&&activeLesson?.k===k)card.classList.add('is-read');}
const bar=p=>'<span class="a4-progress" aria-label="'+p+' %"><span style="width:'+p+'%"></span></span>';
const button=(text,attr,cls='a4-primary')=>'<button type="button" class="'+cls+'" '+attr+'>'+text+'</button>';
const header=(title,desc='')=>'<header class="a4-page-header"><div><h1>'+E(title)+'</h1>'+(desc?'<p>'+E(desc)+'</p>':'')+'</div><button type="button" class="a4-profile-icon" data-page="profile" aria-label="Můj profil">'+ctx.person+'</button></header>';
const back=(text,attr)=>button('‹ '+E(text),attr,'a4-back');
const profile=()=>read(profileKey,{name:'',year:'all'});
const tabs=[['theory','Teorie','book'],['models','3D modely','cube'],['games','Hry','game'],['quiz','Kvízy','check']];
function tileChapter(c,i,large=false){
 const p=chapterPercent(i);
 if(large)return '<button type="button" class="a4-chapter-tile large" data-ch="'+i+'" style="--tile-color:'+colors[i%colors.length]+'">'+thumb(i,-1,'a4-tile-image')+'<div class="a4-tile-shade"></div><div class="a4-chapter-copy"><span class="a4-meta">Kapitola '+chapterNumber(i)+'</span><h2>'+E(c.title)+'</h2><p>'+E(chapterDescription[i])+'</p><div class="a4-chapter-pictos">'+ico(c.icon)+' '+ctx.navIcon('theory')+(i<2?' '+ico('cube'):'')+'</div><div class="a4-progress-row">'+bar(p)+'<strong>'+p+' %</strong><span class="a4-circle-arrow">→</span></div></div></button>';
 return '<article class="a4-home-chapter" data-a4-chapter="'+i+'"><button type="button" class="a4-home-chapter-toggle" data-a4-home-ch="'+i+'" aria-expanded="false" aria-label="Kapitola '+chapterNumber(i)+' '+E(c.title)+'" aria-controls="a4-home-panel-'+i+'"><span class="a4-home-chapter-copy"><span class="a4-home-no">Kapitola '+chapterNumber(i)+'</span><strong>'+E(c.title)+'</strong></span>'+homeThumb(i,'a4-home-thumb')+'<span class="a4-home-chevron" aria-hidden="true">⌄</span></button><div class="a4-home-expanded-panel" id="a4-home-panel-'+i+'" aria-hidden="true" inert><div class="a4-home-panel-clip"><div class="a4-home-panel-inner"><div class="a4-home-feature">'+homeMedia(i)+'<div class="a4-home-feature-copy"><span class="a4-home-no">Kapitola '+chapterNumber(i)+'</span><h3>'+E(c.title)+'</h3><p>'+E(chapterDescription[i])+'</p></div></div><div class="a4-home-panel-footer"><div><strong>'+p+' %</strong> <span>přečteno</span>'+bar(p)+'</div><button type="button" class="a4-circle-arrow" data-ch="'+i+'" aria-label="Otevřít kapitolu '+E(c.title)+'">→</button></div></div></div></div></article>';
}
function lessonTile(i,k){const c=chapters[i],t=c.topics[k],n=count(i,k),p=percent(i,k),desc=studyMeta[key(i,k)]?.intro||data(i,k)[0]?.text||'Výukový obsah připravujeme.';return '<button type="button" class="a4-small-tile a4-lesson-tile" data-theory="'+i+'/'+k+'" style="--tile-color:'+colors[(i+k)%colors.length]+'">'+thumb(i,k,'a4-small-image')+'<div class="a4-small-copy"><span class="a4-lesson-number">Lekce '+lessonNumber(i,k)+'</span><h3>'+E(t)+'</h3><p>'+E(desc)+'</p><span class="a4-meta">'+(n?p+' % přečteno':'Připravujeme')+'</span>'+bar(p)+'</div></button>';}
function home(){
 document.querySelectorAll('[data-a4-home-media]').forEach(media=>setHomeVideo(media,false));
 const recent=getRecent().find(x=>x.page==='theory'), ri=recent?chapters.findIndex(c=>c.id===recent.id):2,rk=recent?.topic??0;
 const name=profile().name;
 const total=chapters.reduce((s,c,i)=>s+shownTopics(i).filter(({k})=>count(i,k)).length,0);
 const completed=chapters.reduce((s,c,i)=>s+shownTopics(i).filter(({k})=>count(i,k)&&percent(i,k)===100).length,0);
 const allCardCount=chapters.reduce((s,c,i)=>s+shownTopics(i).reduce((a,{k})=>a+count(i,k),0),0);
 const readCount=chapters.reduce((s,c,i)=>s+shownTopics(i).reduce((a,{k})=>a+data(i,k).filter((x,j)=>seen(i,k).has(x.key||String(j))).length,0),0);
 $('a4-home-content').innerHTML=header(name?'Ahoj, '+name+'! 👋':'Ahoj! 👋')+
 '<div class="a4-dashboard"><div class="a4-dashboard-main"><div class="a4-home-top"><button class="a4-resume" data-theory="'+ri+'/'+rk+'"><div class="a4-resume-copy"><span class="a4-meta">'+(recent?'Naposledy studováno':'Začni studovat')+'</span><h2>'+E(chapters[ri].title)+'</h2><div class="a4-resume-subtitle">'+E(chapters[ri].topics[rk])+'</div><div class="a4-resume-progress"><strong>'+percent(ri,rk)+' %</strong> <span>přečteno</span>'+bar(percent(ri,rk))+'</div></div>'+homeThumb(ri,'a4-resume-image')+'<span class="a4-circle-arrow" aria-hidden="true">↗</span></button><div class="a4-shortcuts" id="a4-home-shortcuts">'+tabs.map(([r,t,x])=>'<button type="button" data-page="'+r+'"><span>'+(r==='quiz'?ico('brain'):ctx.navIcon(r))+'</span>'+t+'</button>').join('')+'</div></div><section class="a4-home-chapter-panel"><h2 class="a4-section-title">Kapitoly</h2><div class="a4-home-chapters">'+chapters.map((c,i)=>shownTopics(i).length?tileChapter(c,i):'').join('')+'</div></section></div><aside class="a4-dashboard-side"><section class="a4-panel"><h2>Můj pokrok</h2><div class="a4-ring" style="--p:'+Math.round(100*readCount/Math.max(1,allCardCount))+'%"><strong>'+Math.round(100*readCount/Math.max(1,allCardCount))+' %</strong></div><p>'+completed+' / '+total+' dokončených lekcí</p><p>'+readCount+' / '+allCardCount+' přečtených karet</p></section><section class="a4-panel"><h2>Pokrok podle kapitol</h2>'+chapters.map((c,i)=>'<div class="a4-dashboard-progress"><span>'+E(c.title)+'</span><b>'+chapterPercent(i)+' %</b>'+bar(chapterPercent(i))+'</div>').join('')+'</section></aside></div>';
}
let selectedCard=0,activeLesson=null,modalCard=null,modalReturn=null,modalGesture=null,modalFit=false,modalTransition=null;
function modal(){
 let m=$('a4-card-dialog');if(m)return m;
 m=document.createElement('dialog');m.id='a4-card-dialog';m.className='a4-card-dialog';m.setAttribute('aria-label','Detail výukové karty');document.body.append(m);
 m.addEventListener('close',()=>{document.body.classList.remove('a4-card-open');modalCard=null;modalGesture=null;discardModalTransition();modalFit=false;if(modalReturn?.isConnected)modalReturn.focus({preventScroll:true});modalReturn=null});
 m.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepModal(e.key==='ArrowLeft'?-1:1);}});
 // The full-screen surface supports touch, trackpad horizontal scroll and mouse drag.
 m.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||modalTransition?.settling||e.target.closest('button,a,input,select,textarea'))return;
  modalGesture={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),axis:null};
 });
 m.addEventListener('pointermove',e=>{
  const g=modalGesture;if(!g||g.id!==e.pointerId||modalTransition?.settling)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;g.axis=Math.abs(dx)>Math.abs(dy)*1.25?'x':'y';if(g.axis==='x')m.setPointerCapture?.(e.pointerId);}
  if(g.axis!=='x')return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const dir=dx<0?1:-1,t=prepareModalTransition(dir);
  if(!t)return;
  setModalOffset(t,Math.max(-t.width,Math.min(t.width,dx))*(t.next?1:.22));
 });
 m.addEventListener('pointerup',e=>{
  const g=modalGesture;modalGesture=null;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y,elapsed=Math.max(1,performance.now()-g.time);
  const threshold=Math.min(100,(m.clientWidth||window.innerWidth)*.22);
  const moved=g.axis!=='y'&&Math.abs(dx)>Math.abs(dy)*1.25&&(Math.abs(dx)>=threshold||(Math.abs(dx)>=35&&Math.abs(dx)/elapsed>.25));
  if(moved)stepModal(dx<0?1:-1);else if(modalTransition&&!modalTransition.settling)settleModalTransition(false);
 });
 const cancelGesture=()=>{modalGesture=null;if(modalTransition&&!modalTransition.settling)settleModalTransition(false);};
 m.addEventListener('pointercancel',cancelGesture);m.addEventListener('lostpointercapture',()=>{if(modalGesture)cancelGesture();});
 let wheelStamp=0,wheelX=0;
 m.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const now=Date.now();if(now-wheelStamp<360)return;wheelX+=e.deltaX;if(Math.abs(wheelX)>55){stepModal(wheelX>0?1:-1);wheelStamp=now;wheelX=0;}},{passive:false});
 return m;
}
function discardModalTransition(){
 const t=modalTransition;modalTransition=null;if(!t)return;
 t.animations?.forEach(a=>a.cancel());t.current.style.transform='';t.current.classList.remove('a4-modal-moving');t.next?.remove();
}
function prepareModalTransition(dir){
 const m=$('a4-card-dialog');if(!m?.open||!modalCard)return null;
 if(modalTransition?.settling)return null;
 if(modalTransition?.dir===dir)return modalTransition;
 discardModalTransition();
 const current=m.querySelector('.a4-full-detail');if(!current)return null;
 const {i,k,j}=modalCard,target=j+dir,width=m.clientWidth||window.innerWidth;
 const t={m,current,dir,target,width,dx:0,next:null,settling:false,animations:[]};
 if(target>=0&&target<data(i,k).length){
  const holder=document.createElement('div');holder.innerHTML=cardMarkup(i,k,target);
  t.next=holder.firstElementChild;t.next.classList.add('a4-modal-neighbor','a4-modal-moving');t.next.inert=true;t.next.setAttribute('aria-hidden','true');t.next.style.top=m.scrollTop+'px';t.next.style.transform='translate3d('+dir*width+'px,0,0)';m.append(t.next);
 }
 current.classList.add('a4-modal-moving');modalTransition=t;return t;
}
function setModalOffset(t,dx){t.dx=dx;t.current.style.transform='translate3d('+dx+'px,0,0)';if(t.next)t.next.style.transform='translate3d('+(t.dir*t.width+dx)+'px,0,0)';}
function settleModalTransition(commit){
 const t=modalTransition;if(!t||t.settling)return;
 t.settling=true;commit=!!(commit&&t.next);const end=commit?-t.dir*t.width:0;
 const duration=commit?Math.round(230+150*Math.min(1,Math.abs(end-t.dx)/t.width)):230;
 const finish=()=>{
  if(modalTransition!==t)return;
  if(commit&&t.m.open&&modalCard){
   const {i,k}=modalCard,prepared=t.next;
   modalTransition=null;t.animations.forEach(a=>a.cancel());prepared.classList.remove('a4-modal-neighbor','a4-modal-moving');prepared.inert=false;prepared.removeAttribute('aria-hidden');prepared.style.top='';prepared.style.transform='';t.current.remove();
   renderCardModal(i,k,t.target,t.dir,prepared);
  }else discardModalTransition();
 };
 if(!t.current.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
 const options={duration,easing:'cubic-bezier(.22,.75,.22,1)',fill:'forwards'};
 const move=(el,from,to)=>el.animate([{transform:'translate3d('+from+'px,0,0)'},{transform:'translate3d('+to+'px,0,0)'}],options);
 t.animations.push(move(t.current,t.dx,end));if(t.next)t.animations.push(move(t.next,t.dir*t.width+t.dx,t.dir*t.width+end));
 Promise.allSettled(t.animations.map(a=>a.finished)).then(finish);
}
function stepModal(direction){
 if(!modalCard||modalTransition?.settling)return;
 const {i,k,j}=modalCard,next=j+direction;
 if(next<0||next>=data(i,k).length){if(modalTransition)settleModalTransition(false);return;}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){discardModalTransition();renderCardModal(i,k,next,direction);return;}
 const t=prepareModalTransition(direction);
 if(t)settleModalTransition(true);else renderCardModal(i,k,next,direction);
}
function visual(i,k,x){const organ=chapters[i].id==='organy';if(i===0)return thumb(i,k,'a4-fallback-study');return studyCardVisual(x,organ)||thumb(i,k,'a4-fallback-study');}
function cardText(x){return E(x.text||'')}
function controls(i,k,j,x){const fav=read(favKey,[]).includes(key(i,k)+'/'+(x.key||j));return '<div class="a4-card-actions">'+button(fav?'♥ Uloženo':'♡ Oblíbené','data-a4-fav="'+i+'/'+k+'/'+j+'" aria-pressed="'+fav+'"','a4-secondary')+button('↓ Stáhnout obrázek','data-a4-download="'+i+'/'+k+'/'+j+'"','a4-secondary')+(hasModel(i,k)?button('3D model','data-model="'+i+'/'+k+'"'+(i===0?' data-highlight="'+E(x.key||'')+'"':''),'a4-primary'):'')+'</div><div class="a4-card-status" role="status"></div>';}
function cardMarkup(i,k,j){
 const x=data(i,k)[j],n=data(i,k).length;
 const image=visual(i,k,x).replace(/<img /g,'<img draggable="false" ').replace(/loading="lazy"/g,'loading="eager"'),bg=image.replace(/<a class="study-image-source"[^>]*>.*?<\/a>/g,'').replace(/\balt="[^"]*"/g,'alt=""');
 return '<div class="a4-card-detail a4-full-detail"><div class="a4-modal-art" aria-hidden="true">'+bg+'</div><div class="a4-modal-image">'+image+'</div><div class="a4-modal-gradient"></div><header class="a4-modal-top"><div><span class="a4-modal-kicker">Lekce '+lessonNumber(i,k)+'</span><h2>'+E(x.group||'Základní pojmy')+'</h2></div><div class="a4-modal-top-actions">'+button(modalFit?'Vyplnit':'Celý obrázek','data-a4-fit aria-pressed="'+modalFit+'" aria-label="'+(modalFit?'Vyplnit obrazovku obrázkem':'Zobrazit celý obrázek bez ořezu')+'"','a4-modal-fit')+button('×','data-a4-close aria-label="Zavřít detail"','a4-modal-close')+'</div></header><div class="a4-modal-copy"><h3>'+E(x.name)+'</h3><p>'+cardText(x)+'</p>'+controls(i,k,j,x)+'<nav class="a4-modal-nav" aria-label="Karty lekce">'+button('‹','data-a4-modal-step="-1" aria-label="Předchozí karta"'+(j===0?' disabled':''),'a4-modal-step')+'<div class="a4-modal-position" aria-live="polite"><strong>'+String(j+1).padStart(2,'0')+' / '+String(n).padStart(2,'0')+'</strong><span>Přejeď doleva nebo doprava</span></div>'+button('›','data-a4-modal-step="1" aria-label="Další karta"'+(j===n-1?' disabled':''),'a4-modal-step')+'</nav></div></div>';
}
function renderCardModal(i,k,j,direction=0,prepared=null){
 const x=data(i,k)[j];if(!x)return;
 const m=modal(),first=!m.open;if(first){modalReturn=document.activeElement;modalFit=false;}discardModalTransition();modalCard={i,k,j};mark(i,k,j);
 if(activeLesson?.i===i&&activeLesson?.k===k&&matchMedia('(min-width:1050px)').matches)desktopCard(i,k,j);
 m.classList.toggle('a4-fit-image',modalFit);if(!prepared)m.innerHTML=cardMarkup(i,k,j);
 if(first){m.showModal();document.body.classList.add('a4-card-open');m.querySelector('.a4-modal-close')?.focus({preventScroll:true});}
 else{m.scrollTop=0;const next=m.querySelector('[data-a4-modal-step="'+direction+'"]:not([disabled])')||m.querySelector('.a4-modal-close');next?.focus({preventScroll:true});}
 if(first&&!matchMedia('(prefers-reduced-motion: reduce)').matches)m.querySelector('.a4-card-detail')?.animate?.([{opacity:0,transform:'scale(.96) translateY(28px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.22,.75,.22,1)'});
}
function desktopCard(i,k,j){const x=data(i,k)[j];if(!x)return;selectedCard=j;const pane=$('a4-desktop-card');if(!pane)return;pane.innerHTML='<div class="a4-desktop-visual">'+visual(i,k,x)+'</div><aside class="a4-desktop-detail"><span class="a4-meta">'+E(x.group||chapters[i].topics[k])+'</span><h2>'+E(x.name)+'</h2><p>'+cardText(x)+'</p>'+controls(i,k,j,x)+button('Celý detail ↗','data-a4-card="'+i+'/'+k+'/'+j+'"','a4-secondary')+'</aside>';document.querySelectorAll('[data-a4-select]').forEach(b=>b.classList.toggle('selected',b.dataset.a4Select===i+'/'+k+'/'+j));}
function questionRail(i,k){const q=studyQuizzes[key(i,k)]||[];if(!q.length)return '';return '<section class="a4-lesson-section"><h2>Ověř si znalosti</h2><div class="a4-rail" tabindex="0">'+q.map(([q,a],j)=>'<details class="a4-question-card" id="annie-question-'+j+'"><summary><span class="a4-meta">Otázka '+(j+1)+'</span><strong>'+E(q)+'</strong><span>Odhalit odpověď ↓</span></summary><p>'+E(a)+'</p></details>').join('')+'</div>'+button('Spustit kvíz','data-a4-quiz="'+i+'/'+k+'"','a4-secondary')+'</section>'}
function renderLesson(i,k){
 activeLesson={i,k};selectedCard=0;
 const c=chapters[i],items=data(i,k),title=c.topics[k],groups=[...new Set(items.map(x=>x.group||'Základní pojmy'))],meta=studyMeta[key(i,k)],p=percent(i,k),root=$('atlasTheory');
 const sections=groups.map((g,n)=>{let cards=items.map((x,j)=>({x,j})).filter(({x})=>(x.group||'Základní pojmy')===g);return '<section class="a4-lesson-section" id="study-group-'+n+'"><div class="a4-section-head"><h2>'+E(g)+'</h2><div class="a4-rail-controls"><button type="button" data-a4-rail="-1" aria-label="Předchozí karta">‹</button><button type="button" data-a4-rail="1" aria-label="Další karta">›</button></div></div>'+(i===1&&ctx.groupLinks?.[g]?'<p class="a4-group-context">'+E(ctx.groupLinks[g])+'</p>':'')+'<div class="a4-rail" tabindex="0">'+cards.map(({x,j})=>'<button type="button" class="a4-learning-card'+(seen(i,k).has(x.key||String(j))?' is-read':'')+'" id="annie-card-'+j+'" data-a4-card="'+i+'/'+k+'/'+j+'"><div class="a4-learning-visual">'+visual(i,k,x).replace(/<a class="study-image-source"[^>]*>.*?<\/a>/g,'')+'</div><div class="a4-learning-copy"><h3>'+E(x.name)+'</h3><p>'+cardText(x)+'</p><span>Otevřít →</span></div></button>').join('')+'</div></section>'}).join('');
 const outline=groups.map(g=>'<details open><summary>'+E(g)+'</summary>'+items.map((x,j)=>({x,j})).filter(({x})=>(x.group||'Základní pojmy')===g).map(({x,j})=>button(E(x.name),'data-a4-select="'+i+'/'+k+'/'+j+'"','a4-outline-item')).join('')+'</details>').join('');
 root.innerHTML=back('Přehled kapitoly','data-ch="'+i+'"')+'<div class="a4-lesson-hero">'+thumb(i,k,'a4-hero-image')+'<div class="a4-hero-shade"></div><div class="a4-hero-copy"><span class="a4-meta">'+E(c.title)+'</span><h1>'+E(title)+'</h1><p>'+E(meta?.intro||'')+'</p><strong id="a4-lesson-progress">'+p+' % přečteno</strong></div></div>'+(items.length?(hasModel(i,k)?'<div class="a4-lesson-tools">'+button('Otevřít 3D model','data-model="'+i+'/'+k+'"')+'</div>':'')+'<div class="a4-desktop-study"><aside class="a4-outline"><h3>Obsah lekce</h3>'+outline+'</aside><div id="a4-desktop-card" class="a4-desktop-card"></div></div>'+sections+questionRail(i,k)+(i===1?ctx.studyBridge(i,k):i===2?ctx.organBridge(i,k):''):'<div class="a4-panel">Tuto výukovou část připravujeme podle studijních podkladů.</div>')+
 '<section class="a4-lesson-section"><h2>Ostatní témata kapitoly</h2><div class="a4-related">'+shownTopics(i).filter(t=>t.k!==k).map(({t,k:j},n)=>'<button data-theory="'+i+'/'+j+'"><span>'+lessonNumber(i,j)+'</span><strong>'+E(t)+'</strong><small>'+percent(i,j)+' %</small><span>›</span></button>').join('')+'</div></section>'+(meta?.source?'<details class="a4-source"><summary>Studijní podklady</summary><p>'+E(meta.source)+'</p>'+(meta.note?'<p>'+E(meta.note)+'</p>':'')+'</details>':'');
 if(items.length&&matchMedia('(min-width:1050px)').matches)desktopCard(i,k,0);
}
function theory(i,k){
 const root=$('atlasTheory');activeLesson=null;
 if(i<0){root.innerHTML=header('Teorie')+yearBar()+'<div class="a4-chapter-list">'+chapters.map((c,j)=>shownTopics(j).length?tileChapter(c,j,true):'').join('')+'</div>';return;}
 if(k<0){root.innerHTML=back('Všechny kapitoly','data-page="theory"')+'<div class="a4-chapter-hero">'+thumb(i,-1,'a4-hero-image')+'<div class="a4-hero-shade"></div><div class="a4-hero-copy"><span class="a4-meta">Kapitola '+chapterNumber(i)+'</span><h1>'+E(chapters[i].title)+'</h1><p>'+E(chapterDescription[i])+'</p>'+bar(chapterPercent(i))+'</div></div><h2 class="a4-section-title">Lekce</h2><div class="a4-tile-grid">'+shownTopics(i).map(({k})=>lessonTile(i,k)).join('')+'</div>'+(i===1?'<details class="a4-source"><summary>Od buňky k celému zvířeti</summary>'+ctx.studyMap()+'</details>':'');return;}
 renderLesson(i,k);
}
function models(){const root=$('atlasModels');root.innerHTML=header('3D modely','Prozkoumej anatomii zvířat ze všech stran.')+'<div class="a4-filter-row"><button type="button" data-a4-model-filter="all" class="selected">Všechny</button><button type="button" data-a4-model-filter="roviny">Roviny a směry</button><button type="button" data-a4-model-filter="stavba">Stavba těla</button></div><div class="a4-tile-grid">'+modelCatalog.map(m=>{const i=chapters.findIndex(c=>c.id===m.chapter),k=m.topics[0];return '<button type="button" class="a4-small-tile model-tile" data-model="'+i+'/'+k+'" data-model-group="'+m.chapter+'" style="--tile-color:'+colors[i%colors.length]+'">'+thumb(i,k,'a4-small-image')+'<div class="a4-small-copy"><span class="a4-meta">Interaktivní 3D atlas</span><h3>'+E(m.title)+'</h3><p>Prozkoumat model a popisky</p><span class="a4-small-cta">Otevřít →</span></div></button>'}).join('')+'</div>';}
function renderProfile(){
 const p=profile();const root=$('atlasProfile');root.insertAdjacentHTML('afterbegin','<section class="a4-panel"><h2>Profil na tomto zařízení</h2><p>Nastavení se ukládá pouze v tomto prohlížeči. Nejde o přihlášení k online účtu.</p><form id="a4-local-profile"><label>Jméno<input name="name" maxlength="40" value="'+E(p.name||'')+'" placeholder="Jak ti máme říkat?"></label><label>Ročník<select name="year">'+['all','1','2','3','4'].map(y=>'<option value="'+y+'" '+(String(p.year)===y?'selected':'')+'>'+(y==='all'?'Všechny':y+'. ročník')+'</option>').join('')+'</select></label><button class="a4-primary" type="submit">Uložit profil</button><button class="a4-secondary" type="button" data-a4-clear-profile>Vymazat místní profil</button></form></section><section class="a4-panel"><h2>Oblíbené karty</h2>'+favoritesHTML()+'</section>');
}
function favoritesHTML(){const f=read(favKey,[]),items=[];chapters.forEach((c,i)=>c.topics.forEach((t,k)=>data(i,k).forEach((x,j)=>{if(f.includes(key(i,k)+'/'+(x.key||j)))items.push(button(E(x.name)+' · '+E(t),'data-a4-card="'+i+'/'+k+'/'+j+'"','a4-related-button'));})));return items.length?items.join(''):'<p>Zatím nemáš žádné oblíbené karty.</p>'}

const gameDefs=[
{id:"planes",chapter:0,name:"Roviny v prostoru",type:"Přiřazování",mode:"pairs",short:"Rozpoznej anatomické roviny.",description:"Spoj názvy anatomických rovin s tím, jak rozdělují tělo zvířete. Procvičíš orientaci na těle koně.",accent:"#a8def1",dark:"#294e68",items:[["Mediánní","Pravá a levá polovina"],["Sagitální mimo střed","Nestejné pravé a levé části"],["Dorzální","Hřbetní a břišní část"],["Transverzální","Příčně k podélné ose"]]},
{id:"directions",chapter:0,name:"Anatomické směry",type:"Přiřazování",mode:"pairs",short:"Najdi správný směr na těle.",description:"Přiřaď odborné názvy ke správným směrům na těle zvířete.",accent:"#f5d6a4",dark:"#594c3d",items:[["Kraniální","Směrem k hlavě"],["Kaudální","Směrem k ocasu"],["Dorzální","Směrem ke hřbetu"],["Ventrální","Směrem k břichu"]]},
{id:"cell",chapter:1,name:"Buněčné pexeso",type:"Pexeso",mode:"memory",short:"Najdi organelu a její funkci.",description:"Otáčej karty a hledej dvojice organel a jejich funkcí. Zapamatuj si, kde se jednotlivé karty skrývají.",accent:"#d0c3f6",dark:"#4c466c",items:[["Jádro","Uchovává DNA"],["Mitochondrie","Tvorba ATP"],["Ribozomy","Syntéza bílkovin"],["Golgiho aparát","Úprava a třídění látek"]]},
{id:"tissues",chapter:1,name:"Poznej tkáně",type:"Přiřazování",mode:"pairs",short:"Rozliš tkáně podle jejich funkce.",description:"Vyber druh tkáně a přiřaď k němu jeho typickou funkci.",accent:"#f6c6d9",dark:"#6b4358",items:[["Epitelová","Kryje povrchy a vystýlá dutiny"],["Pojivová","Opora a spojování struktur"],["Svalová","Stah a pohyb"],["Nervová","Přenos vzruchů"]]},
{id:"bones",chapter:2,name:"Kosti a klouby",type:"Přiřazování",mode:"pairs",short:"Poskládej znalosti o kostře.",description:"Přiřaď k názvům kostí a částí kostry jejich úlohu v pohybové soustavě.",accent:"#bce5d0",dark:"#315b56",items:[["Lebka","Chrání mozek"],["Páteř","Chrání míchu"],["Žebra","Chrání orgány hrudníku"],["Kloub","Pohyblivé spojení kostí"]]},
{id:"digestion",chapter:2,name:"Cesta soustem",type:"Řazení",mode:"order",short:"Najdi správnou cestu potravy.",description:"Seřaď hlavní oddíly trávicí trubice koně od příjmu potravy až po průchod do tlustého střeva.",accent:"#ffe0ac",dark:"#705038",items:[["Dutina ústní"],["Hltan"],["Jícen"],["Žaludek"],["Tenké střevo"],["Tlusté střevo"]]}
];

const questionSets=[
[
 {short:"Základní pojmy a odborné názvosloví.",questions:[
 ["Proč používáme anatomické názvosloví?","Pro jednoznačné označení částí těla","Pro označování věku zvířete","Pro měření tělesné hmotnosti","Pro klasifikaci krmiv"],
 ["Co zkoumá anatomie?","Stavbu a uspořádání těla","Především funkci orgánů","Především složení krmiv","Vývoj počasí"],
 ["Co zkoumá fyziologie?","Funkce orgánů a životní projevy","Názvy plemen zvířat","Stavbu budov pro ustájení","Pouze tvar kostí"]
 ]},
 {short:"Roviny a osy těla zvířete.",questions:[
 ["Co rozděluje mediánní rovina?","Tělo na pravou a levou polovinu","Tělo na hřbetní a břišní část","Tělo na hlavovou a ocasní část","Tělo na kosterní a svalovou část"],
 ["Která rovina odděluje hřbetní a břišní část těla?","Dorzální","Mediánní","Transverzální","Sagitální mimo střed"],
 ["Jak je orientována transverzální rovina?","Příčně k podélné ose těla","Rovnoběžně se hřbetem","Podélně středem těla","Podélně mimo střed těla"]
 ]},
 {short:"Směrové pojmy a orientace na těle.",questions:[
 ["Co znamená proximální?","Blíže k místu připojení končetiny k trupu","Dále od místa připojení končetiny","Směrem k ocasu","Směrem k povrchu"],
 ["Co znamená kraniální?","Směrem k hlavě","Směrem k ocasu","Směrem k břichu","Směrem ke hřbetu"],
 ["Co znamená ventrální?","Směrem k břichu","Směrem ke hřbetu","Směrem k hlavě","Směrem k ocasu"]
 ]}
],
[
 {short:"Stavba buňky a funkce organel.",questions:[
 ["Co je základní stavební a funkční jednotkou organismu?","Živočišná buňka","Orgánová soustava","Sval","Kost"],
 ["Kde je uložena hlavní část genetické informace buňky?","V jádře","V Golgiho aparátu","V buněčné membráně","V lysozomech"],
 ["Jaká je hlavní funkce mitochondrií?","Tvorba ATP","Syntéza ribozomálních bílkovin na membráně","Ukládání extracelulárního kolagenu","Oddělování buňky od okolí"]
 ]},
 {short:"Druhy, stavba a funkce tkání.",questions:[
 ["Která tkáň kryje povrchy a vystýlá dutiny?","Epitelová","Svalová","Nervová","Kostní"],
 ["Jak se liší epitel a pojivo množstvím mezibuněčné hmoty?","Epitel jí má málo, pojivo zpravidla mnoho","Epitel jí má vždy více než pojivo","Obě jsou bez mezibuněčné hmoty","Množství je vždy stejné"],
 ["Která tkáň přenáší nervové vzruchy?","Nervová","Tuková","Svalová","Chrupavčitá"]
 ]},
 {short:"Krajiny těla a orientace při popisu zvířat.",questions:[
 ["Co je krajina těla?","Ohraničená oblast povrchu těla","Druh pojivové tkáně","Jeden z typů kloubů","Část buněčného jádra"],
 ["K čemu slouží popis krajin těla?","K hodnocení exteriéru a lokalizaci nálezů","K určování složení krve","K výpočtu energetické hodnoty krmiva","K určování počtu chromozomů"],
 ["Která oblast patří k trupu?","Bederní krajina","Čelní krajina","Nosní krajina","Ušní krajina"]
 ]}
],
[
 {short:"Kostra, kosti, klouby a svaly.",questions:[
 ["Jaké dvě složky tvoří pohybovou soustavu?","Kosterní a svalová","Trávicí a dýchací","Nervová a oběhová","Kožní a vylučovací"],
 ["Kde probíhá krvetvorba?","V červené kostní dřeni","V kloubní dutině","V kostní okostici","Ve šlaše"],
 ["Co je osifikace?","Vznik kostní tkáně","Rozpad svalové tkáně","Vznik nervového vzruchu","Tvorba žluči"]
 ]},
 {short:"Trávicí trubice a zpracování potravy.",questions:[
 ["Jaké jsou čtyři vrstvy trávicí trubice?","Sliznice, podslizniční vazivo, svalovina, seróza nebo adventicie","Pokožka, škára, podkoží, fascie","Pleurální, perikardiální, svalová a kostní vrstva","Cement, sklovina, dentin, dřeň"],
 ["Který orgán spojuje hltan se žaludkem?","Jícen","Průdušnice","Tlusté střevo","Žlučník"],
 ["Kde se vstřebává většina živin?","V tenkém střevě","V dutině ústní","V hltanu","V jícnu"]
 ]},
 {short:"Srdce, cévy a krevní oběh.",questions:[
 ["Co tvoří krev?","Plazma a krevní elementy","Pouze erytrocyty","Pouze krevní plazma","Míza a tkáňový mok"],
 ["Jaké jsou tři druhy krevních elementů?","Erytrocyty, leukocyty, trombocyty","Neurony, gliové buňky, osteocyty","Adipocyty, chondrocyty, myocyty","Hormony, enzymy, vitaminy"],
 ["Jaká je hlavní funkce srdce?","Pohání krev v cévním systému","Filtruje moč","Produkuje žluč","Zajišťuje výměnu plynů v alveolech"]
 ]},
 {short:"Dýchací cesty, plíce a výměna plynů.",questions:[
 ["Kde v plicích probíhá výměna plynů?","V plicních sklípcích","V nosní dutině","V hrtanu","V průdušnici"],
 ["Která část následuje při průchodu vzduchu za hrtanem?","Průdušnice","Jícen","Žaludek","Nosní dutina"],
 ["Které plyny si organismus při dýchání vyměňuje s okolím?","Kyslík a oxid uhličitý","Kyslík a helium","Dusík a vodík","Chlor a dusík"]
 ]},
 {short:"Ledviny a močové cesty.",questions:[
 ["Jaké jsou hlavní funkce ledvin?","Filtrace, resorpce, exkrece a regulace vnitřního prostředí","Tvorba žluči a trávení tuků","Výměna plynů a tvorba hlasu","Tvorba kostí a svalů"],
 ["Kde jsou ledviny uloženy?","Retroperitoneálně po stranách bederní páteře","Uvnitř hrudníku","V dutině lebky","V dutině ústní"],
 ["Která struktura odvádí moč z ledviny do močového měchýře?","Močovod","Močová trubice","Žlučovod","Jícen"]
 ]},
 {short:"Vrstvy kůže a ochranné funkce.",questions:[
 ["Vyjmenuj vrstvy kůže a podkoží.","Pokožka, škára a podkoží","Sklovina, dentin a cement","Sliznice, svalovina a seróza","Kompakta, spongióza a dřeň"],
 ["Která z uvedených funkcí patří ke kůži?","Ochrana organismu a termoregulace","Tvorba moči","Pohánění krevního oběhu","Výměna plynů v alveolech"],
 ["Jak se nazývá povrchová vrstva kůže?","Pokožka","Škára","Podkoží","Okostice"]
 ]},
 {short:"Hormony a žlázy s vnitřní sekrecí.",questions:[
 ["Co je hormon?","Chemická informační látka přenášející signál","Druh kosti","Stavební jednotka svalu","Typ krevního elementu"],
 ["Jak spolupracují hypotalamus a hypofýza?","Hypotalamus řídí hypofýzu, ta ovlivňuje další žlázy","Hypofýza odvádí moč z hypotalamu","Obě tvoří část trávicí soustavy","Hypotalamus a hypofýza jsou svaly"],
 ["Která žláza vytváří hormony regulující hladinu glukózy v krvi, mimo jiné inzulin?","Slinivka břišní","Slinná žláza","Potní žláza","Mazová žláza"]
 ]},
 {short:"Mozek, mícha, nervy a přenos vzruchu.",questions:[
 ["Jaké dvě části tvoří nervovou soustavu?","Centrální a obvodová","Kosterní a hladká","Tepenná a žilní","Horní a dolní dýchací"],
 ["Co je neuron?","Nervová buňka přijímající a vedoucí vzruchy","Krevní destička","Kostní buňka","Tuková buňka"],
 ["Co tvoří centrální nervovou soustavu?","Mozek a mícha","Srdce a tepny","Páteř a žebra","Průdušnice a plíce"]
 ]},
 {short:"Zrak, sluch a vnímání podnětů.",questions:[
 ["Jak vzniká smyslový vjem?","Podnět → receptor → nervový vzruch → zpracování v CNS","Krevní oběh → trávení → vyloučení","Sval → kost → kloub → chrupavka","Žláza → hormon → ledvina → moč"],
 ["Jaký podnět zachycují exoreceptory?","Podnět z vnějšího prostředí","Výhradně z krevní plazmy","Výhradně vnitřní změny orgánů","Pouze hormonální signál"],
 ["Který smyslový orgán zachycuje světelné podněty?","Oko","Ucho","Jazyk","Nos"]
 ]}
]
];

gameDefs.push({id:'travici-mise',chapter:2,name:'Trávicí mise',type:'Anatomická hra',mode:'external',short:'Výprava trávicí soustavou.',description:'Čtyři části hry: mapa, pexeso, řazení a kvíz. Získej až 3 000 bodů.',accent:'#ffe0ac',dark:'#705038',items:[],url:'./hry/travici-mise/'});
function gameCover(g){return g.id==='directions'||g.id==='planes'?cover(0):g.id==='cell'?cover(1,1):g.id==='tissues'?cover(1,2):g.id==='bones'?cover(2,0):cover(2,1)}
const quizDefs=chapters.slice(0,3).flatMap((c,i)=>c.topics.map((name,k)=>{const index=i===0?k+1:i===1?[2,0,1][k]:k;const q=questionSets[i][index];return {id:key(i,k),chapter:i,k,name,short:q.short,questions:q.questions,accent:'#bce5d0',dark:colors[(i+k)%colors.length],art:cover(i,k)}}));
const qgroup=quizDefs.filter(g=>g.chapter===0);
let exercise=null,session=null,activeKind=null,exerciseFilter='all',memoryTimer=null,attemptSerial=0;
function resetActivity(){attemptSerial++;clearTimeout(memoryTimer);memoryTimer=null;exercise=session=null;activeKind=null;if($('a4-card-dialog')?.open)$('a4-card-dialog').close();stopCamera();}
function stat(kind,id){return read(kind==='games'?gameKey:quizKey,{})[id]||{plays:0,best:0,last:0,correct:0,total:0}}
function statsHtml(kind,g){const s=stat(kind,g.id),isQuiz=kind==='quiz',suffix=isQuiz?' %':' b.';const rows=[['★',isQuiz?'Nejlepší výsledek':'Nejvyšší skóre',s.plays?s.best+suffix:'—'],['▷',isQuiz?'Počet pokusů':'Počet her',String(s.plays)],['◎','Úspěšnost',s.total?Math.round(s.correct/s.total*100)+' %':'—'],['◷','Poslední výsledek',s.plays?s.last+suffix:'—']];return '<div class="a4-stats">'+rows.map(([icon,name,value])=>'<div class="a4-stat"><span>'+icon+'</span><strong>'+E(value)+'</strong><small>'+E(name)+'</small></div>').join('')+'</div><p class="a4-meta">Výsledky se ukládají v tomto prohlížeči.</p>'}
function exerciseTile(g,idx,kind){const artSrc=kind==='quiz'?g.art:gameCover(g);return '<button type="button" class="a4-small-tile a4-exercise-tile" data-a4-exercise="'+kind+'/'+g.chapter+'/'+idx+'" style="--tile-color:'+g.dark+';--accent:'+g.accent+'"><img class="a4-small-image" loading="lazy" src="'+artSrc+'" alt=""><div class="a4-small-copy"><span class="a4-meta">'+(kind==='quiz'?g.questions.length+' otázky':E(g.type))+'</span><h3>'+E(g.name)+'</h3><p>'+E(g.short)+'</p><span class="a4-small-cta">Zobrazit →</span></div></button>'}
const byChapter=(kind,i)=>(kind==='quiz'?quizDefs:gameDefs).filter(g=>g.chapter===i);
function exercises(kind,i=-1,k=-1){
 activeKind=kind;const root=$(kind==='games'?'atlasGames':'atlasQuiz');
 if(i>=0&&k>=0){exercise=byChapter(kind,i)[k];if(exercise){renderExercise(kind,exercise,i,k);return;}}
 exercise=null;session=null;
 root.innerHTML=header(kind==='games'?'Hry':'Kvízy',kind==='games'?'Procvičuj anatomii hrou.':'Ověř si znalosti anatomie.')+'<div class="a4-filter-row">'+['all','0','1','2'].map((f,n)=>button(['Všechny','Roviny a směry','Stavba těla','Orgánové soustavy'][n],'data-a4-filter="'+kind+'/'+f+'"',exerciseFilter===f?'selected':'')).join('')+'</div>'+chapters.slice(0,3).map((c,i)=>'<section class="a4-exercise-group" data-a4-exercise-group="'+i+'"'+(exerciseFilter!=='all'&&exerciseFilter!==String(i)?' hidden':'')+'><h2>'+E(c.title)+'</h2><div class="a4-tile-grid">'+byChapter(kind,i).map((g,j)=>exerciseTile(g,j,kind)).join('')+'</div></section>').join('');
}
function previewBoard(g,stage){
 if(g.mode==='external')return '<div class="a4-preview-board"><strong>'+E(['Mapa trávicí soustavy','Pexeso: orgán a funkce','Pořadí a znalostní otázky'][stage])+'</strong><img src="'+gameCover(g)+'" alt=""><p>Trávicí mise</p></div>';
 if(stage===2)return '<div class="a4-preview-board a4-preview-result"><span>★</span><strong>Hra dokončena</strong><b>'+g.items.length*100+' bodů</b></div>';
 if(g.mode==='memory')return '<div class="a4-preview-board"><strong>'+E(g.name)+'</strong><div class="a4-preview-memory">'+g.items.flatMap((p,j)=>p.map((x,n)=>'<span>'+((stage===1&&j===0)?E(x):'?')+'</span>')).join('')+'</div></div>';
 return '<div class="a4-preview-board"><strong>'+E(g.name)+'</strong><div class="a4-preview-pairs">'+g.items.map((p,j)=>'<span class="'+(stage===1&&j===0?'solved':'')+'">'+E(p[0])+'</span>').join('')+'</div></div>';
}
function renderExercise(kind,g,i,k){
 const root=$(kind==='games'?'atlasGames':'atlasQuiz'),isQuiz=kind==='quiz',source=kind==='quiz'?g.art:gameCover(g);
 selectedExercise={kind,i,k};
 root.innerHTML=back(isQuiz?'Přehled kvízů':'Přehled her','data-page="'+kind+'"')+'<div class="a4-exercise-hero" style="--tile-color:'+g.dark+';--accent:'+g.accent+'"><img src="'+source+'" alt=""><div class="a4-hero-shade"></div><div class="a4-hero-copy"><span class="a4-meta">'+E(chapters[g.chapter].title)+'</span><h1>'+E(g.name)+'</h1><p>'+E(isQuiz?g.questions.length+' otázky · jedna správná odpověď':g.type)+'</p></div></div><div class="a4-exercise-body">'+(g.mode==='external'?'<a class="a4-primary a4-wide a4-link-button" href="'+g.url+'">▶ Hrát</a>':button(isQuiz?'▶ Spustit kvíz':'▶ Hrát','data-a4-start','a4-primary a4-wide'))+'<p>'+E(isQuiz?g.short:g.description)+'</p>'+
 (!isQuiz?'<section class="a4-lesson-section"><div class="a4-section-head"><h2>Ukázka hry</h2><div class="a4-rail-controls"><button data-a4-rail="-1" aria-label="Předchozí ukázka">‹</button><button data-a4-rail="1" aria-label="Další ukázka">›</button></div></div><div class="a4-rail a4-preview-rail">'+[0,1,2].map(n=>'<article>'+previewBoard(g,n)+'<p class="a4-meta">'+E(g.mode==='external'?'Herní část '+(n+1):['Začátek hry','Průběh hry','Výsledek'][n])+'</p></article>').join('')+'</div></section>':'')+'<section class="a4-lesson-section"><h2>Moje statistiky</h2>'+statsHtml(kind,g)+'</section>'+
 (isQuiz&&studyQuizzes[g.id]?.length?'<section class="a4-lesson-section"><h2>Procvičování všech otázek</h2><p>'+studyQuizzes[g.id].length+' původních otázek z učiva bez výběru odpovědí.</p>'+button('Otevřít procvičování','data-a4-review','a4-secondary a4-wide')+'</section>':'')+'</div>';
}
let selectedExercise=null;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startExercise(review=false){if(!exercise||!selectedExercise)return;attemptSerial++;clearTimeout(memoryTimer);const g=exercise,kind=selectedExercise.kind;
 if(kind==='quiz'){const q=review?(studyQuizzes[g.id]||[]).map(([text,correct])=>({text,correct,options:[]})):shuffle(g.questions).map(q=>({text:q[0],correct:q[1],options:shuffle(q.slice(1))}));session={kind,review,index:0,questions:q,answers:[],correct:0,selected:null,finished:false};}
 else{const idx=g.items.map((_,j)=>j);session={kind,solved:[],left:shuffle(idx),right:shuffle(idx),deck:shuffle(idx.flatMap(i=>[{i,side:0},{i,side:1}])),flipped:[],selected:null,attempts:0,feedback:'',locked:false,finished:false};}
 renderPlayer();window.scrollTo(0,0);}
function score(){return Math.max(0,session.solved.length*100-(session.attempts-session.solved.length)*10)}
function renderPlayer(){
 const g=exercise,s=session,kind=s.kind,root=$(kind==='games'?'atlasGames':'atlasQuiz');
 let body='';
 if(kind==='quiz'){
  const q=s.questions[s.index],answered=s.selected!==null;
  body='<div class="a4-play-status"><span>Otázka '+(s.index+1)+' / '+s.questions.length+'</span><strong>'+(!s.review?s.correct+' správně':'')+'</strong></div>'+bar(Math.round(100*(s.index+(answered?1:0))/s.questions.length))+'<div class="a4-question-main"><p class="a4-meta">'+(s.review?'Odpověz si nahlas, potom odkryj odpověď':'Vyber jednu správnou odpověď')+'</p><h2>'+E(q.text)+'</h2></div>'+
  (s.review?(answered?'<div class="a4-panel"><h3>Správná odpověď</h3><p>'+E(q.correct)+'</p></div>':button('Odhalit odpověď','data-a4-answer="reveal"','a4-primary a4-wide')):'<div class="a4-answer-list">'+q.options.map((o,j)=>'<button type="button" data-a4-answer="'+j+'" '+(answered?'disabled':'')+' class="a4-answer '+(answered?(o===q.correct?'correct':o===s.selected?'wrong':''):'')+'"><span>'+String.fromCharCode(65+j)+'</span>'+E(o)+'</button>').join('')+'</div>')+
  (answered?'<p role="status">'+(!s.review?(s.selected===q.correct?'Správně!':'Správná odpověď: '+E(q.correct)):'')+'</p>'+button(s.index===s.questions.length-1?'Zobrazit výsledek →':'Další otázka →','data-a4-next','a4-primary a4-wide'):'');
 }else{
  const solved=s.solved,mode=g.mode;const piece=(txt,attr,cls='',disable=false)=>button(E(txt),attr+(disable?' disabled':''),'a4-piece '+cls);
  body='<div class="a4-play-status"><span>'+solved.length+' / '+g.items.length+'</span><strong>'+score()+' b.</strong></div>'+bar(Math.round(100*solved.length/g.items.length))+'<p class="a4-meta">'+(mode==='pairs'?'Vyber pojem a potom správný popis.':mode==='memory'?'Otoč dvě karty a hledej dvojici.':'Seřaď části trávicí trubice ve správném pořadí.')+'</p>';
  if(mode==='pairs')body+='<div class="a4-pair-board"><div>'+s.left.map(i=>piece(g.items[i][0],'data-a4-left="'+i+'"',solved.includes(i)?'solved':s.selected===i?'selected':'',solved.includes(i))).join('')+'</div><div>'+s.right.map(i=>piece(g.items[i][1],'data-a4-right="'+i+'"',solved.includes(i)?'solved':'',solved.includes(i))).join('')+'</div></div>';
  if(mode==='memory')body+='<div class="a4-memory-board">'+s.deck.map((d,i)=>{const show=solved.includes(d.i)||s.flipped.includes(i);return piece(show?g.items[d.i][d.side]:'?','data-a4-flip="'+i+'"',solved.includes(d.i)?'solved':show?'selected':'covered',s.locked||show)}).join('')+'</div>';
  if(mode==='order')body+='<div class="a4-order-slots">'+solved.map((i,j)=>'<span>'+(j+1)+'. '+E(g.items[i][0])+'</span>').join('')+'</div><div class="a4-order-board">'+s.right.filter(i=>!solved.includes(i)).map(i=>piece(g.items[i][0],'data-a4-order="'+i+'"')).join('')+'</div>';
  body+='<p role="status" class="a4-play-feedback">'+E(s.feedback)+'</p>';
 }
 root.innerHTML=back('Zpět na detail','data-a4-exercise-back')+'<div class="a4-player" style="--accent:'+g.accent+';--tile-color:'+g.dark+'"><h1>'+E(g.name)+'</h1>'+body+'</div>';
}
function finish(){
 const s=session,g=exercise;if(!s||s.finished)return;s.finished=true;const kind=s.kind,isQuiz=kind==='quiz',review=s.review,correct=isQuiz?s.correct:s.solved.length,total=isQuiz?s.questions.length:s.attempts,points=isQuiz?Math.round(100*correct/Math.max(1,total)):score();
 if(!review){const storage=kind==='games'?gameKey:quizKey,all=read(storage,{}),v=stat(kind,g.id);v.plays++;v.best=Math.max(v.best,points);v.last=points;v.correct+=correct;v.total+=total;all[g.id]=v;write(storage,all);}
 const root=$(kind==='games'?'atlasGames':'atlasQuiz');root.innerHTML=back('Zpět na detail','data-a4-exercise-back')+'<div class="a4-result"><div class="a4-result-star">★</div><h1>'+ (review?'Procvičování dokončeno':isQuiz?'Kvíz dokončen':'Hra dokončena')+'</h1>'+(!review?'<strong class="a4-score">'+points+(isQuiz?' %':' b.')+'</strong><p>'+correct+(isQuiz?' / '+total+' správných odpovědí':' správných úkolů')+'</p>':'<p>Prošel jsi '+total+' kontrolních otázek.</p>')+button('Zkusit znovu',review?'data-a4-review':'data-a4-start','a4-primary a4-wide')+button('Zpět na detail','data-a4-exercise-back','a4-secondary a4-wide')+(isQuiz&&!review?'<div class="a4-result-review"><h2>Přehled odpovědí</h2>'+s.answers.map((a,j)=>'<div class="a4-panel"><strong>'+E(a.q)+'</strong><p class="'+(a.ok?'a4-correct':'a4-wrong')+'">'+E(a.selected)+'</p>'+(!a.ok?'<p>Správně: '+E(a.correct)+'</p>':'')+'</div>').join('')+'</div>':'')+'</div>';window.scrollTo(0,0);
}
function exerciseInput(b){
 const s=session,g=exercise,d=b.dataset;
 if(d.a4Start!==undefined){startExercise();return true}
 if(d.a4Review!==undefined){startExercise(true);return true}
 if(d.a4ExerciseBack!==undefined){attemptSerial++;clearTimeout(memoryTimer);session=null;const {kind,i,k}=selectedExercise;renderExercise(kind,exercise,i,k);window.scrollTo(0,0);return true}
 if(!s||s.finished)return false;
 if(d.a4Answer!==undefined&&s.kind==='quiz'&&s.selected===null){const q=s.questions[s.index];if(s.review)s.selected='revealed';else{const selected=q.options[Number(d.a4Answer)];if(selected===undefined)return true;s.selected=selected;const ok=selected===q.correct;if(ok)s.correct++;s.answers.push({q:q.text,selected,correct:q.correct,ok});}renderPlayer();return true}
 if(d.a4Next!==undefined&&s.kind==='quiz'&&s.selected!==null){if(s.index+1===s.questions.length)finish();else{s.index++;s.selected=null;renderPlayer();}return true}
 if(s.kind!=='games')return false;
 if(d.a4Left!==undefined){const i=Number(d.a4Left);if(!s.solved.includes(i)){s.selected=i;s.feedback='Vyber odpovídající popis.';renderPlayer();}return true}
 function solved(i){s.solved.push(i);s.feedback='Správně! +100 bodů';s.selected=null;}
 if(d.a4Right!==undefined){const i=Number(d.a4Right);if(s.selected===null||s.solved.includes(i))return true;s.attempts++;if(s.selected===i)solved(i);else s.feedback='Zkus jiný popis. −10 bodů';}
 else if(d.a4Order!==undefined){const i=Number(d.a4Order);if(s.solved.includes(i))return true;s.attempts++;if(i===s.solved.length)solved(i);else s.feedback='Jiné pořadí. −10 bodů';}
 else if(d.a4Flip!==undefined){const i=Number(d.a4Flip);if(s.locked||s.flipped.includes(i)||s.solved.includes(s.deck[i].i))return true;s.flipped.push(i);if(s.flipped.length===2){s.attempts++;const [a,b]=s.flipped.map(j=>s.deck[j]);if(a.i===b.i&&a.side!==b.side){solved(a.i);s.flipped=[];}else{s.locked=true;s.feedback='To není dvojice. −10 bodů';const serial=attemptSerial;memoryTimer=setTimeout(()=>{if(serial===attemptSerial&&session===s){s.flipped=[];s.locked=false;renderPlayer();}},1000);}}}
 else return false;
 if(s.solved.length===g.items.length)finish();else renderPlayer();return true;
}
let cameraStream=null,cameraVideo=null,cameraStage=null,cameraRequest=0;
function stopCamera(){cameraRequest++;if(cameraStream)cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null;if(cameraVideo)cameraVideo.remove();cameraVideo=null;if(cameraStage){cameraStage.classList.remove('a4-camera-active');cameraStage.dispatchEvent(new CustomEvent('a4-camera',{detail:false}));cameraStage=null;}document.querySelectorAll('[data-a4-camera]').forEach(b=>{b.textContent='AR · kamera';b.setAttribute('aria-pressed','false')});const note=$('a4-camera-status');if(note)note.textContent='';}
async function toggleCamera(b){if(cameraStage||cameraStream){stopCamera();return;}const stage=ctx.currentChapter()===1?document.querySelector('.study3d-stage'):$('viewport'),note=$('a4-camera-status');if(!stage||!stage.querySelector('canvas')){if(note)note.textContent='Počkej na načtení 3D modelu.';return;}if(!navigator.mediaDevices?.getUserMedia){if(note)note.textContent='Kamera na tomto zařízení není dostupná.';return;}const stamp=++cameraRequest;cameraStage=stage;if(note)note.textContent='Povol přístup ke kameře. Model zůstává interaktivní.';try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(stamp!==cameraRequest||!stage.isConnected){stream.getTracks().forEach(t=>t.stop());return;}cameraStream=stream;const video=document.createElement('video');video.className='a4-camera-video';video.autoplay=true;video.muted=true;video.playsInline=true;video.srcObject=stream;cameraVideo=video;stage.prepend(video);stage.classList.add('a4-camera-active');stage.dispatchEvent(new CustomEvent('a4-camera',{detail:true}));b.textContent='Ukončit kameru';b.setAttribute('aria-pressed','true');if(note)note.textContent='Kamera + 3D: otáčení, přiblížení a popisky fungují. Model není prostorově ukotven.';await video.play().catch(()=>{});}catch(e){if(stamp===cameraRequest){stopCamera();if(note)note.textContent='Přístup ke kameře se nepodařil. Model je dostupný v běžném 3D režimu.';}}}
function modelToolbar(i,k){
 const links=(i===1?$('atlasStudyViewer'):$('atlasViewer'))?.querySelector('.v6-model-links');if(!links)return;
 links.querySelector('[data-a4-camera]')?.remove();$('a4-camera-status')?.remove();
 links.insertAdjacentHTML('beforeend',button('AR · kamera','data-a4-camera aria-pressed="false"','v6-secondary a4-camera-toggle')+'<span id="a4-camera-status" role="status"></span>');
}
function setProfileYear(){return profile().year||'all'}
function scrollState(){
 const b=document.body,short=$('a4-home-shortcuts'),homeMobile=ctx.currentPage()==='home'&&window.innerWidth<1050;
 const was=b.classList.contains('a4-shortcuts-visible'),hide=homeMobile&&(was?window.scrollY<64:window.scrollY<=28);
 b.classList.toggle('a4-shortcuts-visible',!!hide);
 if(short){short.inert=homeMobile&&!hide;short.setAttribute('aria-hidden',String(homeMobile&&!hide));}
 const hero=document.querySelector('#atlasTheory:not([hidden]) .a4-lesson-hero');if(hero){hero.style.setProperty('--shift',Math.min(44,Math.max(0,window.scrollY/7))+'px');}
}
window.addEventListener('scroll',scrollState,{passive:true});window.addEventListener('resize',()=>{scrollState();if(activeLesson&&window.innerWidth>=1050&&$('a4-desktop-card')&&!$('a4-desktop-card').children.length)desktopCard(activeLesson.i,activeLesson.k,selectedCard)});
function afterRoute(){activeLesson=ctx.currentPage()==='theory'?activeLesson:null;document.body.dataset.page=ctx.currentPage();scrollState();requestAnimationFrame(scrollState);syncHomeVideos();}
function currentImage(i,k,j,b){const surface=b.closest('.a4-modal-copy')?.parentElement||b.closest('.a4-desktop-card')||b.closest('.a4-desktop-detail')?.parentElement||$('a4-card-dialog');const img=surface?.querySelector('.a4-modal-image img.study-photo,.a4-modal-image img,.a4-desktop-visual img.study-photo,.a4-desktop-visual img');return img?.currentSrc||img?.src||'';}
document.addEventListener('submit',e=>{if(e.target.id!=='a4-local-profile')return;e.preventDefault();const f=new FormData(e.target),name=String(f.get('name')||'').trim().slice(0,40),year=String(f.get('year')||'all');write(profileKey,{name,year:['all','1','2','3','4'].includes(year)?year:'all'});ctx.setYear(year);route('profile');});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.a4HomeCh!==undefined){const expanded=b.getAttribute('aria-expanded')==='true';document.querySelectorAll('[data-a4-home-ch]').forEach(x=>{const open=x===b&&!expanded,article=x.closest('.a4-home-chapter'),panel=article?.querySelector('.a4-home-expanded-panel');article?.classList.toggle('is-open',open);x.setAttribute('aria-expanded',String(open));if(panel){panel.setAttribute('aria-hidden',String(!open));panel.inert=!open;}});syncHomeVideos();return;}
 if(d.a4HomeVideo!==undefined){const media=b.closest('[data-a4-home-media]'),v=media?.querySelector('video');if(v){if(v.paused){media.dataset.userPaused='false';setHomeVideo(media,true);}else{media.dataset.userPaused='true';v.pause();}}return;}
 if(d.a4Card!==undefined){const [i,k,j]=d.a4Card.split('/').map(Number);renderCardModal(i,k,j);return;}
 if(d.a4Fit!==undefined){const m=$('a4-card-dialog');if(m&&m.open){modalFit=!modalFit;m.classList.toggle('a4-fit-image',modalFit);b.setAttribute('aria-pressed',String(modalFit));b.textContent=modalFit?'Vyplnit':'Celý obrázek';b.setAttribute('aria-label',modalFit?'Vyplnit obrazovku obrázkem':'Zobrazit celý obrázek bez ořezu');}return;}
 if(d.a4ModalStep!==undefined){stepModal(Number(d.a4ModalStep));return;}
 if(d.a4Close!==undefined){$('a4-card-dialog')?.close();return;}
 if(d.a4Select!==undefined){const [i,k,j]=d.a4Select.split('/').map(Number);mark(i,k,j);desktopCard(i,k,j);return;}
 if(d.a4Fav!==undefined){const [i,k,j]=d.a4Fav.split('/').map(Number),x=data(i,k)[j],id=key(i,k)+'/'+(x.key||j),f=new Set(read(favKey,[]));if(f.has(id))f.delete(id);else f.add(id);write(favKey,[...f]);b.textContent=f.has(id)?'♥ Uloženo':'♡ Oblíbené';b.setAttribute('aria-pressed',String(f.has(id)));return;}
 if(d.a4Download!==undefined){const [i,k,j]=d.a4Download.split('/').map(Number),src=currentImage(i,k,j,b),status=b.closest('.a4-card-actions')?.nextElementSibling;if(!src){if(status)status.textContent='Obrázek není k dispozici.';return;}try{const res=await fetch(src);if(!res.ok)throw Error();const blob=await res.blob(),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;const ext=blob.type.includes('webp')?'webp':blob.type.includes('jpeg')?'jpg':'png';a.download=(data(i,k)[j].key||'anatomie')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);if(status)status.textContent='Obrázek připraven ke stažení.';}catch{if(status){status.textContent='Přímé stažení není dostupné. ';const a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';a.textContent='Otevřít obrázek';status.append(a);}}return;}
 if(d.a4Rail!==undefined){const rail=b.closest('.a4-lesson-section')?.querySelector('.a4-rail');if(rail){const w=rail.firstElementChild?.getBoundingClientRect().width||rail.clientWidth;rail.scrollBy({left:Number(d.a4Rail)*(w+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}return;}
 if(d.a4ModelFilter!==undefined){document.querySelectorAll('[data-a4-model-filter]').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('[data-model-group]').forEach(x=>x.hidden=d.a4ModelFilter!=='all'&&x.dataset.modelGroup!==d.a4ModelFilter);return;}
 if(d.a4Filter!==undefined){const [kind,f]=d.a4Filter.split('/');exerciseFilter=f;exercises(kind);return;}
 if(d.a4Exercise!==undefined){const [kind,i,k]=d.a4Exercise.split('/');route(kind,Number(i),Number(k));return;}
 if(d.a4Quiz!==undefined){const [i,k]=d.a4Quiz.split('/').map(Number),j=byChapter('quiz',i).findIndex(g=>g.k===k);if(j>=0)route('quiz',i,j);return;}
 if(d.a4ClearProfile!==undefined){write(profileKey,{name:'',year:'all'});ctx.setYear('all');route('profile');return;}
 if(d.a4Camera!==undefined){toggleCamera(b);return;}
 exerciseInput(b);
});
document.addEventListener('visibilitychange',syncHomeVideos);
window.addEventListener('pagehide',()=>{stopCamera();document.querySelectorAll('[data-a4-home-media]').forEach(media=>setHomeVideo(media,false));});
return {home,theory,models,renderProfile,exercises,resetActivity,afterRoute,modelToolbar,setProfileYear,percent,chapterPercent};
}
