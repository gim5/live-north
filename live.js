const photo=k=>{const path='art/'+k+'.webp';return typeof resources==='undefined'?path:resources[path]}
const gallery={1:['te0','frame4','frame14','frame13','te1','te2','te3',12],2:['night','te4','te6','te7','te8',8,'te9','te10','te11','te12','cabin']};
const labels={
 1:['Воспоминания у моря','Избушка между сопками','Ветер в тундре','Среди берёз','Цветы на скале','Сила ручья','Дыхание Земли','За горизонтом'],
 2:['Полярная ночь','У окна','Ягель','Тэ и Антэ','Корзина с нитками','Мотки ниток','Земляные гномы','Солнечный сундучок','Секрет Тэ','В избушке','Тёплый подарок']
};
function filmList(){
 modal('<h2>Смотреть сказку</h2>'+resumeLink()+[0,1,2].map(c=>'<a class="row" href="'+(c?'#story/'+c+'/0':'#watch')+'"><img alt="" src="'+photo(['frame9',12,'night'][c])+'"><span><small>Глава '+(c+1)+'</small>'+chapters[c][0]+'</span>'+ic('play')+'</a>').join(''))
}
const caption=['Новый дом','У моря','Встреча с Антэ'];
function pageArt(j){return 'frame'+[0,2,3,4,6,8,9,9,10,11,11][j]}
function desk(){
 const m=get('mark'),resume=m?Number(m.split('/')[0]):-1;
 stage('library','<section class="desk"><div class="binding"><div class="painting"><img src="'+photo('frame9')+'" alt="Тэранатэ и Антэ летят над тундрой"><button class="toValley" onclick="listUnits()">'+ic('compass')+'Исследовать</button></div><article><small>Татьяна Березюк</small><h1>Тэранатэ</h1><p>Сказка в 34 главах</p><div class="ribbon"></div><div class="choices"><a class="openbook" href="#read/'+(resume>=0?m:0)+'">'+ic('book')+(resume>=0?'Продолжить чтение':'Читать')+'</a><button class="filmLink" onclick="filmList()">'+ic('play')+(get('film')?'Продолжить просмотр':'Смотреть')+'</button></div><button class="toc" onclick="contents()">'+ic('menu')+'Оглавление</button></article></div><a class="return" href="#library">'+ic('back')+'К полке</a></section>'.replace(' · ',' / '))}
function about(){modal('<h2>Тэранатэ</h2><p>Татьяна Березюк. Сказка. Мурманск, «Добрый Великан», 2022. Художник печатного издания — К. Воронова.</p><p>Новые цифровые иллюстрации для прототипа созданы с помощью генеративной модели. В первых трёх главах доступны иллюстрированные сцены с синтезированной озвучкой. Для остальных глав используется системное чтение вслух. Вопросы и подсказки добавлены к первым трём главам отдельно от авторского текста.</p>')}
function contents(){halt();modal('<h2>Оглавление</h2><div class="other"><button onclick="listUnits()">Живые главы</button><button onclick="about()">Об издании</button></div>'+chapters.map((_,i)=>row(i)).join(''))}
function toolbar(title,extra=''){return '<div class="bar"><a href="#book" aria-label="К книге">'+ic('back')+'Тэранатэ</a>'+extra+'<button onclick="contents()" aria-label="Оглавление">'+ic('book')+title+'</button></div>'}
function nextChapter(next,film){
 const movie=film&&!!gallery[next];
 const label=(movie?'Смотреть':'Читать')+' главу '+(next+1);
 return '<a class="advanceChapter" '+(movie?'data-screening ':'')+'href="'+(movie?'#story/'+next+'/0':'#read/'+next)+'" aria-label="'+label+'. '+safe(chapters[next][0])+'">'+label+' '+ic('next')+'</a>'
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-screening]');
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 history.pushState(null,'',a.hash);
 display();
 document.querySelector('.gate button')?.click()
});
function skyBar(back,label,log,next){
 const film=location.hash.includes('/film/');
 const repeat=film&&location.hash.split('/').includes('end')&&label==='К фильму';
 return '<div class="sky"><a '+(repeat?'data-screening ':'')+'href="'+back+'">'+ic('back')+(repeat?'Сначала':label)+'</a><a id="openLog" href="'+log+'">'+ic('book')+'Дневник</a>'+nextChapter(next,film)+'</div>'
}
function valleyProgress(){
 // Older releases stored visits only. Preserve an already checked panorama once.
 const first=fieldbook.entry(0);
 if(!first.trailVersion){
  if([0,1,2].every(i=>fieldbook.entry(i).visited)){
   for(let i=0;i<3;i++){fieldbook.entry(i).legacyDone=true;fieldbook.keep(i)}
  }
  first.trailVersion=1;fieldbook.keep(0)
 }
 return [0,1,2].map(i=>!!(fieldbook.entry(i).legacyDone||fieldbook.entry(i+5).visited))
}
function explore(j){
 const [,from,shot,ms]=location.hash.split('/');
 const isMap=mode==='map'||from==='map';const backUrl=isMap?'#valley':from==='nature'?'#nature':from==='book'?'#book':from==='film'&&ms==='end'?'#watch/0':from==='film'?'#watch/'+(+shot||0)+'/'+(+ms||0):'#read/0/'+j;
 const backText=isMap?'Назад':from==='nature'?'К природе':from==='book'?'К книге':from==='film'?'К фильму':'К тексту';
 const routes=libraryBooks.get('teranate').routes;
 const src=i=>photo('frame'+i);
 main.innerHTML='<section class="grove"><div class="vista"><img class="view" alt="Долина с ручьём, избушкой и озером"><div class="paths"></div><canvas class="paint"></canvas></div>'+skyBar(backUrl,backText,'#journal/0/book',1)+'<div class="poem"></div></section>';
 const stage=$('.grove'),vista=$('.vista'),view=$('.view'),paths=$('.paths'),poem=$('.poem'),paint=$('.paint'),g=paint.getContext('2d'),audio=new Audio();
 let active=null,other=false,drag=false,fade,gen=0;
 paint.width=1600;paint.height=900;
 let unroll; function change(i){
 unroll?.();view.src=src(i);unroll=currentOn(view,'frame'+i);stage.style.setProperty('--forest','url("'+view.src+'")');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)view.animate([{opacity:.55,transform:'scale(1)'},{opacity:1,transform:'scale(1)'}],{duration:570,easing:'ease-out'})
 }
 const rootHash=mode==='map'?'explore/map':location.hash.slice(1).replace(/\/place\/\d+$/,'');
 function journalLink(i){$('#openLog').href='#journal/'+i+'/'+location.hash.slice(1)}
 function home(){
 const done=valleyProgress(),count=done.filter(Boolean).length;
 journalLink(Math.max(0,done.lastIndexOf(true))+5);
 if(!isMap){
 stage.classList.add('valleyTrip');
 if(!count)$('#openLog').hidden=true;
 const button=$('.sky a:last-child');
 button.remove();
 const film=from==='film'||from==='book'||from==='nature';
 const status=document.createElement('span');status.className='tripCount';status.textContent='Открыто '+count+' из 3';
 $('.sky').append(status);
 if(count===3)poem.dataset.ready=film?'movie':'read';
 }
 
 gen++;audio.pause();active=null;clearInterval(fade);stage.classList.remove('brook','near');change(4);view.alt='Избушка у валуна, ручей и озеро между сопками';
 paths.innerHTML=routes.map((r,i)=>'<button style="left:'+r.x+'%;top:'+r.y+'%" data-at="'+i+'">'+(done[i]?'✓ ':'')+r.title+(i===2?'<small>Следы Антэ</small>':'')+'</button>').join('');
 poem.innerHTML='<h2>Куда пойдём?</h2>';$('.sky a').href=backUrl;$('.sky a').innerHTML=ic('back')+(ms==='end'?'Сначала':backText);
 if(isMap){const a=$('.sky a:last-child');a.href='#map';a.innerHTML=ic('book')+'Читать';a.onclick=e=>{e.preventDefault();mapBooks(3)};$('.poem h2').textContent='Карта сказки'}
 if(!isMap){
 poem.innerHTML=count===3?'<h2>Все три места исследованы!</h2>'+nextChapter(1,poem.dataset.ready==='movie'):'<h2>'+(count?'Куда пойдём теперь?':'Куда пойдём?')+'</h2>';
 paths.querySelectorAll('button').forEach((el,i)=>el.classList.toggle('completed',done[i]));
 }
 paths.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>visit(i));
 }
 paths.onclick=e=>{
 if(active||e.target!==paths)return;
 let b=paths.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 if(y>.32&&y<.8&&x<.43)visit(0);
 else if(y>=.49&&x>.32&&x<.88)visit(1);
 else if(x>.48&&y>.21&&y<.55)visit(2)
 };
 function visit(i){
 if(!location.hash.endsWith('/place/'+i)&&!(from==='book'&&routes[shot])){location.hash=rootHash+'/place/'+i;return}
 if(isMap)$('.sky a:last-child').onclick=e=>{e.preventDefault();mapBooks(i)};
 
 fieldbook.find(i);journalLink(i);
 if(!isMap){$('.tripCount')?.remove();$('#openLog').hidden=true}
 const r=routes[i];active=r;other=false;stage.classList.add('near');paths.innerHTML='';change(r.pic);view.alt=['Избушка с травяной крышей, валуном и трубой','Ручей среди камней','Тэ на олене смотрит на дом у озера'][i];
 const back=$('.sky a');back.removeAttribute('data-screening');back.href=isMap?'#map':'#'+rootHash;back.innerHTML=ic('back')+(isMap?'К карте':'В долину');
 poem.innerHTML='<h2>'+r.question+'</h2><p>'+r.detail+'</p><div><button id="sayLine">'+ic('listen')+'Из сказки</button>'+(i===1?'<button id="again">Стереть след</button>':'<button id="pair">Вид издалека</button>')+'</div>';
 const launch=document.createElement('a');launch.className='newWalk primaryWalk';launch.href='#wild/'+i+'/'+rootHash;launch.innerHTML=ic('compass')+walks[i].name;poem.querySelector('div').prepend(launch);
 save('valleyReturn',location.hash.slice(1));
 const line=libraryBooks.get('teranate').tasks[0].places[i];
 poem.querySelector('div').insertAdjacentHTML('beforeend','<a class="newWalk" href="#read/0/'+line+'/place">В тексте</a>');
 const say=$('#sayLine'),para=poem.querySelector('p');
 para.setAttribute('aria-live','polite');
 const log=$('#openLog'),saved=fieldbook.entry(i);
 function noticed(ok=true){
  audio.pause();
  say.innerHTML=ic('listen')+'Из сказки';
  log.classList.add('noted');stage.classList.toggle('compareNext',i===0);
  para.textContent=ok?['Метка в дневнике. Отойди подальше. Узнаешь дом по этой примете?','Твой путь в дневнике. Отправляйся за каплей и сравни две дороги вокруг камня.','Метка в дневнике. Как ты объяснишь Антэ, почему выбрал это место?'][i]:'Открой дневник до закрытия страницы. Браузер не смог сохранить запись.';
 }
 if(saved.spot||saved.trace)log.classList.add('noted');
 function mark(x,y){
  if(other)return;
  paths.cursor=[x,y];saved.spot=[Math.min(98,Math.max(2,x)),Math.min(98,Math.max(2,y))];
  fieldbook.drawMark(paths,saved.spot);noticed(fieldbook.keep(i))
 }
 if(i!==1){
  paths.classList.add('markable');paths.tabIndex=0;
  paths.setAttribute('role','button');paths.setAttribute('aria-label',r.detail+' Стрелками выбери место и нажми Enter.');
  if(saved.spot)fieldbook.drawMark(paths,saved.spot);
  paths.onclick=e=>{let b=paths.getBoundingClientRect();mark(100*(e.clientX-b.left)/b.width,100*(e.clientY-b.top)/b.height)};
  paths.onkeydown=e=>{
   let [x,y]=paths.cursor||saved.spot||[50,50];
   if(e.key==='Enter'||e.key===' '){e.preventDefault();mark(x,y);return}
   if(!e.key.startsWith('Arrow'))return;e.preventDefault();
   x+=({'ArrowRight':3,'ArrowLeft':-3}[e.key]||0);y+=({'ArrowDown':3,'ArrowUp':-3}[e.key]||0);
   paths.cursor=[Math.min(98,Math.max(2,x)),Math.min(98,Math.max(2,y))];fieldbook.drawMark(paths,paths.cursor)
  };
 }
 function reset(){say.innerHTML=ic('listen')+'Из сказки';para.textContent=r.detail}
 say.onclick=()=>{
 if(!audio.paused||say.dataset.failed){delete say.dataset.failed;audio.pause();reset();return}
 let file='narration/'+r.clip+'.mp3';audio.src=typeof resources==='undefined'?file:resources[file];audio.currentTime=reel[r.clip].times[r.line];para.textContent='«'+reel[r.clip].lines.slice(r.line).join(' ')+'»';say.textContent='Вернуться';audio.onended=reset;audio.play().catch(()=>{say.dataset.failed='1';say.textContent='К заданию'})
 };
 if(i!==1){
 const pair=$('#pair');pair.textContent=i===2?'Оглядеться':'Отойти подальше';
 pair.onclick=()=>{other=!other;stage.classList.toggle('compareNext',other);paths.hidden=other;
 audio.pause();reset();if(!other&&saved.spot)para.textContent=i===0?'Удалось узнать дом? Загляни в дневник и расскажи, что тебе помогло.':'Почему ты хочешь остановиться именно здесь? Запиши или нарисуй в дневнике.';if(other)para.textContent=i===0?'Посмотри на крышу и камень. Что легче заметить издалека?':'Рассмотри долину с другой стороны. Как найти выбранное место без метки?';
 change(other?4:r.pic);view.alt=other?'Общий вид долины':r.title;pair.textContent=other?(i===2?'Глазами Тэ':'Подойти ближе'):(i===2?'Оглядеться':'Отойти подальше')}
 }else{
 stage.classList.add('brook');g.clearRect(0,0,1600,900);fieldbook.river(paint,false);
 const clear=$('#again');clear.disabled=!saved.trace;
 clear.onclick=()=>{g.clearRect(0,0,1600,900);delete saved.trace;fieldbook.keep(1);clear.disabled=true;log.classList.remove('noted');audio.pause();reset()};
 paint.commit=()=>{clear.disabled=false;noticed(fieldbook.river(paint,true))}
 }
 poem.querySelector('h2').tabIndex=-1;poem.querySelector('h2').focus({preventScroll:true})
 }
 function point(e){let b=paint.getBoundingClientRect();return [(e.clientX-b.left)*1600/b.width,(e.clientY-b.top)*900/b.height]}
 paint.onpointerdown=e=>{if(!e.isPrimary)return;drag=true;paint.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...point(e));g.lineCap='round';g.lineJoin='round';g.strokeStyle='#fff9ce';g.shadowColor='#ffc460';g.shadowBlur=15;g.lineWidth=7};
 paint.onpointermove=e=>{if(drag&&e.isPrimary){paint.moved=true;g.lineTo(...point(e));g.stroke()}};
 paint.onlostpointercapture=paint.onpointerup=()=>{if(drag){drag=false;if(paint.moved){paint.moved=false;paint.commit()}}};
 home();const loc=location.hash.match(/place\/([012])$/);if(loc)visit(+loc[1]);else if(from==='book'&&routes[shot])visit(+shot);stop=()=>{unroll?.();audio.pause();audio.onended=null;clearInterval(fade)}
}
function updateArt(j){if(current<3){
 const path=route('teranate',current,'explore',j);
 all('.trailRead,.endExplore,.openbook').forEach(a=>a.href=path);
 if($('.jumpfilm'))$('.jumpfilm').href=route('teranate',current,'watch',j)
 }
 if(units[current]&&$('.live-image a')){
 const pic=$('.picture'),id=gallery[current][j];
 if(pic&&id!==undefined&&pic.dataset.scene!==String(j)){
 pic.dataset.scene=j;pic.finish?.();pic.src=photo(id);pic.finish=currentOn(pic,id);pic.alt=labels[current][j];pic.parentElement.style.setProperty('--back','url("'+pic.src+'")')
 }return}let im=$('.picture');if(!im||current!==0)return;let k=pageArt(j);if(im.dataset.pic!=k){im.parentNode.style.setProperty('--back','url('+photo(k)+')');im.finish?.();im.src=photo(k);im.finish=currentOn(im,k);im.dataset.pic=k;im.alt=reel[Number(k.slice(5))].title}}
function enhance(){
 if(current===1&&!coastComplete())$('.copy .actions a[href="#read/2"]')?.remove();
 if(current===0&&!valleyProgress().every(Boolean))$('.copy .actions a[href="#read/1"]')?.remove();
 const im=$('.picture'),wrap=document.createElement('div');wrap.className='live-image';if(current>2){im.alt=chapters[current][0];wrap.classList.add('engraving')}im.replaceWith(wrap);wrap.append(im);wrap.style.setProperty('--back','url('+im.src+')');
 if(current<3){$('.bar').insertAdjacentHTML('beforeend','<a class="trailRead" aria-label="Исследовать" href="#explore/0">'+ic('compass')+'<span>Исследовать</span></a><a class="jumpfilm" href="#watch/0">'+ic('play')+'Смотреть</a>');wrap.insertAdjacentHTML('beforeend','<a class="openbook" href="#explore/0">'+ic('compass')+'Исследовать</a>');
 $('.copy .actions').insertAdjacentHTML('afterbegin','<a class="pill endExplore">Исследовать</a>');updateArt(pos);}
 $('.bar a').href='#book';$('.bar a').innerHTML=ic('back')+'<span>Тэранатэ</span>';$('.bar a').ariaLabel='К книге';let bar=$('.page .bar'),more=document.createElement('details');more.innerHTML='<summary aria-label="Настроить чтение">Аа</summary><div></div>';more.lastChild.append(...bar.querySelectorAll('button[onclick^="font"]'));bar.append(more);if(current<3){$('#talk').remove();$('.jumpfilm').innerHTML=ic('play')+'Смотреть'}
}
