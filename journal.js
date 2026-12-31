const walks=[
 {title:'Выше леса',name:'Подняться на сопку',link:'К избушке',pic:14,clip:4,line:0,ask:'Как меняется лес?',note:'Нарисуй склон. Где у деревьев ветки соприкасаются, а где между ними видно озеро?',steps:[
 [12,'У подножия','В сказке дом Тэ стоит на границе тайги и тундры. Посмотри, как тесно растут деревья в тайге. Что станет видно, если подняться выше?','Подняться выше'],
 [13,'Лесотундра','Между деревьями теперь больше места. Сквозь редкие берёзки видно озеро. Запомни его очертания.','На вершину'],
 [14,'Горная тундра','Посмотри под ноги. Среди камней стелются низкие растения. Сравни вершину с подножием. Что стало с высокими деревьями?','Спуститься']]},
 {title:'Путь капли',name:'За каплей',link:'К ручью',pic:16,clip:2,line:4,ask:'Куда течёт вода?',note:'Нарисуй камень и две дорожки воды вокруг него. Где они встретятся?',steps:[
 [14,'Высоко на сопке','Весной солнце пригревает снег. Представь, что Тэ стала каплей талой воды. Куда её потянет сила тяжести?','Отпустить каплю'],
 [16,'Между камнями','Вода бежит вниз по склону. Маленькие струйки соединяются в ручей. Выбери, с какой стороны капля обогнёт камень.','Слева'],
 [11,'У озера','В нашей долине ручей впадает в озеро. Взгляни на сопку за водой. Какой путь проделала капля от снега до озера?','Ещё раз']]},
 {title:'Ягель',name:'По следам Антэ',link:'К озеру',pic:15,clip:10,line:1,ask:'Что под снегом?',note:'Нарисуй веточку ягеля. Как Антэ доберётся до неё после снегопада?',steps:[
 [10,'Что летит из-под копыт?','В сказке Антэ мчится по тундре, и из-под копыт разлетается светлый ягель. Как олень найдёт его зимой?','Посмотреть зимой'],
 [15,'Под снежным одеялом','Проведи пальцем или мышкой по снегу. Так северный олень разгребает его копытами в поисках еды.','Разгрести снег'],
 [15,'Нашёлся ягель!','Видишь светлые веточки? Их называют оленьим мхом, хотя это лишайники. Зимой они служат северному оленю кормом.','Ещё раз']]}
];
function natureWalk(id){
 const w=walks[id],from=location.hash.split('/').slice(2).join('/');
 const originPath=from.replace(/\/step\/[012]$/,'');
 const origin=/^(winter|nature|library|explore(\/(map|nature|book|film|end|\d+)){0,4})$/.test(originPath)?originPath:'explore/book';
 const valley=origin.startsWith('explore/')&&!origin.startsWith('explore/map');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let tried=new Set(),step=0,timer,locked=false,visited=new Set();
 document.title=w.title+' | Живой Север';
 main.innerHTML='<section class="nature"><div class="over"><a href="#'+origin+'/place/'+id+'">'+ic('back')+w.link+'</a><a href="#journal/'+(5+id)+'/'+origin+'">'+ic('book')+'Дневник</a></div><div class="field"><img alt=""><canvas width="960" height="540" hidden></canvas><svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 960 540" aria-hidden="true"></svg></div><section class="narr"><div aria-live="polite" aria-atomic="true"><h1></h1><p></p></div><div class="nactions"><button class="advance"></button><button class="rightway" hidden>Справа</button><a class="record" hidden>Открыть запись</a></div><small role="status"></small></section></section>';
 const root=$('.nature'),im=$('.field img'),canvas=$('.field canvas'),ctx=canvas.getContext('2d'),svg=$('.field svg'),go=$('.advance'),right=$('.rightway'),record=$('.record');
 const prev=$('.over a');
 if(valley){
 prev.href='#'+origin;prev.innerHTML=ic('back')+'В долину';
 $('.over a:last-child').hidden=true;
 root.classList.add('valleyWalk')
 }
 if(originPath==='winter'){prev.href='#'+returnLook(2);prev.textContent='К Тэ'}else if(['nature','library'].includes(origin)){prev.href='#'+origin;prev.innerHTML=ic('back')+(origin==='nature'?'К природе':'К поиску')}
 record.href='#journal/'+(id+5)+'/'+origin;
 let unroll; function show(k){
 step=k;locked=false;$('.compareHill')?.remove();$('.finishDrop')?.remove();
 if(k===0)tried.clear();
 go.hidden=false;
 const here='wild/'+id+'/'+origin+'/step/'+k;
 history.replaceState(null,'','#'+here);
 record.href=$('.over a:last-child').href='#journal/'+(5+id)+'/'+here;
 let [pic,title,copy,button]=w.steps[k];unroll?.();im.src=photo('frame'+pic);unroll=currentOn(im,'frame'+pic);im.alt=title;root.style.setProperty('--forest','url("'+im.src+'")');
 if(!reduced)im.animate([{opacity:.55},{opacity:1}],{duration:350});
 $('.narr h1').textContent=title;$('.narr p').textContent=copy;go.textContent=button;
 right.hidden=!(id===1&&k===1);record.hidden=k!==2;canvas.hidden=!(id===2&&k===1);svg.replaceChildren();
 if(!canvas.hidden)snow();
 if(valley){
 record.textContent='В дневник';
 if(k===2){go.hidden=true;record.classList.add('finalRecord')}
 else record.classList.remove('finalRecord')
 }
 if(id===1&&k===0){
 $('.narr p').textContent='Высоко на сопке тает снег. Посмотри, как капля спускается по склону. Где она встретится с другими каплями?';
 go.textContent='Проследить за каплей'
 }
 if(id===0&&k>0){
  const compare=document.createElement('button');compare.className='compareHill';compare.textContent='У подножия';go.after(compare);
  let low=false;compare.onclick=()=>{
   low=!low;unroll?.();im.src=photo('frame'+(low?12:pic));unroll=currentOn(im,'frame'+(low?12:pic));im.alt=low?'Лес у подножия':title;
   $('.narr h1').textContent=low?'У подножия':title;
   $('.narr p').textContent=low?'Посмотри, сколько неба видно между деревьями. Что изменилось выше по склону?':copy;
   compare.textContent=low?'Вернуться выше':'У подножия';
   go.hidden=low||(valley&&k===2);record.hidden=low||k!==2
  }
 }
 if(id===1&&k===1){
  const finish=document.createElement('button');finish.className='finishDrop';finish.hidden=true;finish.textContent='К озеру';right.after(finish);finish.onclick=()=>show(2)
 }
 if(id===1&&k===2&&tried.size===2)$('.narr p').textContent='Капли обогнули камень с разных сторон и встретились в ручье. Нарисуй в дневнике, где их пути сошлись.';
 
 $('.narr small').textContent=k===2?(fieldbook.find(5+id)?'Открытие в дневнике':'Запись доступна до закрытия страницы'):'';
 if(k===2&&id===1)go.focus({preventScroll:true});
 }
 function snow(){
 visited.clear();ctx.globalCompositeOperation='source-over';const grad=ctx.createLinearGradient(0,0,180,540);grad.addColorStop(0,'#a8c9df');grad.addColorStop(.46,'#fffdf4');grad.addColorStop(1,'#b1d0e7');ctx.fillStyle=grad;ctx.fillRect(0,0,960,540);
 for(let i=0;i<19000;i++){ctx.fillStyle=i%2?'#ffffff7d':'#39638218';ctx.fillRect(Math.random()*960,Math.random()*540,2,2)}
 ctx.globalCompositeOperation='destination-out'
 }
 function uncover(e){
 if(canvas.hidden||!canvas.hasPointerCapture(e.pointerId))return;
 let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*540/r.height;
 if(x<0||y<0||x>960||y>540)return;
 ctx.beginPath();ctx.arc(x,y,85,0,Math.PI*2);ctx.fill();
 visited.add(Math.floor(x/85)+12*Math.floor(y/85));if(visited.size>=6){
 $('.narr p').textContent='Рассмотри веточки в проталине. На что они похожи? Можешь расчистить ещё немного снега.';
 go.textContent='Что это?'
 }
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);uncover(e)};canvas.onpointermove=uncover;
 function next(side){
 if(locked)return;
 if(id===1&&step===0&&!svg.childElementCount){
 locked=true;go.disabled=true;
 svg.innerHTML='<path d="M715 66 Q680 88 655 98 T599 135 Q568 149 544 144 T497 156 L463 169" fill="none" stroke="#154961" stroke-width="10" stroke-linecap="round"/><path fill="none" stroke="#99faff" stroke-width="5"/><circle r="13" fill="#ecffff" stroke="#165875" stroke-width="5"/>';
 const path=svg.firstChild,dot=svg.lastChild,len=path.getTotalLength(),start=performance.now();
 svg.children[1].setAttribute('d',path.getAttribute('d'));
 function move(now){
 const f=reduced?1:Math.min(1,(now-start)/2800),p=path.getPointAtLength(f*len);
 for(const l of [path,svg.children[1]])l.style.strokeDasharray=(f*len)+' '+(len+2);
 dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);
 if(f<1){raf=requestAnimationFrame(move);return}
 locked=false;go.disabled=false;go.textContent='К камню в ручье';
 $('.narr p').textContent='Капля скатилась вниз. Здесь талая вода собирается в ручей. Что случится, если на пути окажется камень?'
 }
 move(start);return
 }
 if(id===1&&step===1){
 locked=true;tried.add(side);go.disabled=right.disabled=true;$('.finishDrop').hidden=true;
 const d='M 480 5 Q 495 36 478 78 '+(side?'C 735 106 700 284 519 336':'C 239 100 252 277 445 336')+' Q 477 354 485 386';
 if(tried.size===2){
 const first=svg.firstChild?.getAttribute('d');
 if(first&&!svg.querySelector('.past'))svg.dataset.first=first;
 }
 svg.innerHTML='<path d="'+d+'" stroke="#123f55" stroke-width="12" fill="none"/><path d="'+d+'" stroke="#a0f4fc" stroke-width="6" fill="none"/><circle r="15" fill="#edfff8" stroke="#1b6171" stroke-width="5"/>';
 const path=svg.firstChild,dot=svg.lastChild;
 if(tried.size===2){
 const ghost=path.cloneNode();ghost.setAttribute('d',svg.dataset.first);ghost.setAttribute('class','past');ghost.setAttribute('stroke','#fff3bf');ghost.setAttribute('stroke-width','7');ghost.setAttribute('stroke-dasharray','13 8');svg.prepend(ghost)
 }
 let t=performance.now();function roll(now){let f=reduced?1:Math.min(1,(now-t)/1650),p=path.getPointAtLength(f*path.getTotalLength());dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);if(f<1)raf=requestAnimationFrame(roll);else {
 locked=false;go.disabled=right.disabled=false;
 go.hidden=tried.has(false);right.hidden=tried.has(true);$('.finishDrop').hidden=false;
 $('.narr p').textContent=tried.size===2?'Проследи обе дорожки. Где они снова становятся одной?':'Как думаешь, куда попадёт капля с другой стороны? Попробуй и сравни.';
 (go.hidden?(right.hidden?$('.finishDrop'):right):go).focus({preventScroll:true})
 }}roll(t)
 }else show((step+1)%3)
 }
 let raf;go.onclick=()=>next(false);right.onclick=()=>next(true);
 stop=()=>{unroll?.();clearTimeout(timer);cancelAnimationFrame(raf)};show(Number(from.match(/step\/([012])$/)?.[1])||0);$('.narr h1').tabIndex=-1;$('.narr h1').focus({preventScroll:true})
}
const fieldbook=(()=>{
 const leaves=[
 ['Избушка Тэ',5,'Где прячется домик?','По какой примете ты узнаешь дом издалека? Нарисуй её или расскажи о ней.',4,1],
 ['Дорога ручья',2,'Если бы я был водой…','Как Тэ обогнула камень? Нарисуй другой путь воды.',2,4],
 ['Между сопками',11,'Мой первый взгляд на долину','Где ты остановишься с Антэ? Расскажи, что видно и слышно в этом месте.',11,1],
 ['Каднярк',1,'Одно место, разные имена','Как саамы называли полуостров в сказке? Подпиши свою карту.',1,2],
 ['Олень Антэ',8,'Первая встреча','Как ты думаешь, почему Тэ доверилась Антэ? Попробуй нарисовать его глаза.',8,0]
 ];
 leaves.push(...walks.map(w=>[w.title,w.pic,w.ask,w.note,w.clip,w.line]));
 leaves.push(['Моя тундра',12,'Голос тундры','Что тебе рассказали скалы, ручей или солнце?'],['Варежка в подарок',8,'Мой подарок','Что согревает в полярную ночь?']);
 const records={},key='journal.teranate.1.';
 let last=0;
 function entry(i){
 if(!records[i]){try{records[i]=JSON.parse(get(key+i))}catch{}records[i]||={note:'',lines:[],visited:false}}
 return records[i]
 }
 function keep(i){
 let ok=false;try{localStorage.setItem(scope+key+i,JSON.stringify(entry(i)));ok=true}catch{}
 const msg=$('#savedNote');if(msg)msg.textContent=ok?'Записи сохраняются в этом браузере':'Только до закрытия страницы';
 return ok
 }
 function find(i){last=i;entry(i).visited=true;return keep(i)}
 function river(c,saveIt){
 if(saveIt){entry(1).trace=c.toDataURL();return keep(1)}
 const src=entry(1).trace;if(!src)return;const im=new Image;im.onload=()=>{if(c.isConnected&&entry(1).trace===src)c.getContext('2d').drawImage(im,0,0,c.width,c.height)};im.src=src
 }
 function open(i){
 if(!leaves[i])i=last;
 if(ambient){audio.suspend();ambient=false}const from=location.hash.slice(1).split('/').slice(2).join('/')||'book';
 const back=/^diary\/(home|valley|library|nature|language|map|book)\/[0-3]\/\d+$/.test(from)?from:/^(story|watch|atelier|look|try|wild|explore|book|home|library|valley|language|nature|map)(\/(map|nature|winter|book|film|end|step|library|explore|place|\d+)){0,10}$/.test(from)?from:'book';
 document.title='Дневник исследователя';
 main.innerHTML='<section class="logbook">'+journalHeader(back)+'<div class="folio"></div></section>';
 const folio=$('.folio'),player=new Audio();
 const trip=back.match(/^(?:wild\/[012]\/)?(explore\/(?:film\/\d+\/(?:end|\d+)|book|nature|\d+))(?:\/step\/[012]|\/place\/[012])?$/);
 const scene=back.match(/^(look\/([12])\/\d+(?:\/film\/(?:end|\d+))?)(?:\/place\/\d+)?$/);
 const panorama=trip||scene;
 if(panorama||back.startsWith('diary/'))$('.logbook').classList.add('tripNote');
 $('#indexNote').onclick=()=>{modal('<h2>Мои страницы</h2>'+leaves.map((l,n)=>'<button class="row" data-leaf="'+n+'"><img alt="" src="'+photo(n>=8?l[1]:'frame'+l[1])+'"><span>'+l[0]+'<small>'+(entry(n).lines.length||entry(n).note||entry(n).words?.some(x=>x?.trim())||entry(n).color!=null||entry(n).pattern!=null||entry(n).toWhom||entry(n).wish||entry(n).spot||entry(n).trace?'Есть моя запись':entry(n).visited?(n>=5?'Открытие':'Здесь я был'):'Заглянуть')+'</small></span></button>').join(''));all('[data-leaf]').forEach(b=>b.onclick=()=>{dlg.close();page(+b.dataset.leaf)})};
 function page(n){
 i=last=n;history.replaceState(null,'','#journal/'+n+'/'+back);$('.albumGo').href='#atelier/'+location.hash.slice(1);player.pause();player.onended=null;
 const [name,pic,sub,q,clip,line]=leaves[i],e=entry(i);
 const colors=['#234442','#3d699e','#b6492d','#c38819','#714569'];
 folio.innerHTML='<section class="leaf leftleaf"><small>Тэранатэ &nbsp; / &nbsp; '+(i>=8?'Глава '+(i-6):i>=5?'Природа Севера':'Новый дом')+'</small><h1>'+name+'</h1><figure><img alt="'+name+'" src="'+photo(i>=8?pic:'frame'+pic)+'">'+(i===1&&e.trace?'<img class="trace" alt="Мой путь" src="'+e.trace+'">':'')+'</figure><h2>'+sub+'</h2><p>'+q+'</p><div class="listenrow"><button id="listenNote">'+ic('listen')+'Из сказки</button><a href="#explore/book/'+(i<3?i:'')+'">'+ic('compass')+'К месту</a></div></section><section class="leaf rightleaf"><h2>Моя зарисовка</h2><canvas width="840" height="420" aria-label="Поле для рисунка"></canvas><div class="pens">'+colors.map((v,k)=>'<button aria-label="'+['Зелёный','Синий','Красный','Охра','Фиолетовый'][k]+'" style="--ink:'+v+'" aria-pressed="'+(k===0)+'"></button>').join('')+'<button id="undoNote" aria-label="Отменить штрих">↶</button></div><textarea maxlength="180" aria-label="Мои заметки" placeholder="Я заметил…"></textarea><small id="savedNote" role="status"></small></section><footer><button id="prevNote">'+ic('back')+'Назад</button><span>'+(i+1)+' / '+leaves.length+'</span><button id="nextNote">Дальше'+ic('next')+'</button></footer>';
 if(back.startsWith('diary/')){
  const a=document.createElement('a');
  a.href='#'+back;a.className='toPanorama';a.textContent='К моим записям';
  $('.rightleaf').append(a)
 }
 if(panorama){
  const a=document.createElement('a');
  a.className='toPanorama';
  a.href='#'+panorama[1];
  a.innerHTML=ic('back')+['Вернуться в долину','Вернуться на берег','Вернуться в избушку'][scene?+scene[2]:0];
  $('.rightleaf').append(a)
 }
 if(e.spot)drawMark(folio.querySelector('figure'),e.spot);
 const place=$('.listenrow a');
 if(i>=8)journalCreation(i,e);else if(i>=5){place.href='#wild/'+(i-5)+'/'+(back.startsWith('explore')?back.replace(/\/place\/\d+$/,''):'explore/book');place.innerHTML=ic('compass')+'Исследовать'}else if(i>=3){place.href='#watch/'+pic;place.innerHTML=ic('play')+'К эпизоду'}
 else place.innerHTML=ic('compass')+['К избушке','К ручью','К озеру'][i];
 if(i<3)place.href='#explore/book/place/'+i;
 $('#prevNote').disabled=!n;$('#nextNote').disabled=n===leaves.length-1;
 $('#prevNote').onclick=()=>page(i-1);$('#nextNote').onclick=()=>page(i+1);
 const area=$('.folio textarea');area.placeholder=['Я узнаю дом по…','Моя капля обогнула…','Здесь я слышу…','У полуострова два имени…','Я думаю, Тэ…','Чем выше, тем…','Оба пути…','Ягель похож на…','Я представляю…','Я выбрал этот узор, потому что…'][n];area.value=e.note;area.oninput=()=>{e.note=area.value;keep(n)};
 keep(n);
 const c=$('.folio canvas'),g=c.getContext('2d');let ink=0,stroke;
 function draw(s){g.lineJoin=g.lineCap='round';g.lineWidth=7;g.strokeStyle=colors[s[0]];g.beginPath();g.moveTo(s[1],s[2]);g.lineTo(s[1]+.1,s[2]);for(let k=3;k<s.length;k+=2)g.lineTo(s[k],s[k+1]);g.stroke()}
 function redraw(){g.clearRect(0,0,c.width,c.height);e.lines.forEach(draw);$('#undoNote').disabled=!e.lines.length}
 redraw();
 all('.pens button[aria-pressed]').forEach((b,k)=>b.onclick=()=>{$('.pens [aria-pressed=true]').setAttribute('aria-pressed','false');ink=k;b.setAttribute('aria-pressed','true')});
 function point(ev){let r=c.getBoundingClientRect();return [Math.round((ev.clientX-r.left)*840/r.width),Math.round((ev.clientY-r.top)*420/r.height)]}
 c.onpointerdown=ev=>{if(!ev.isPrimary)return;c.setPointerCapture(ev.pointerId);stroke=[ink,...point(ev)];e.lines.push(stroke);draw(stroke)};
 c.onpointermove=ev=>{if(stroke&&ev.isPrimary){stroke.push(...point(ev));draw([ink,...stroke.slice(-4)])}};
 c.onlostpointercapture=c.onpointerup=c.onpointercancel=()=>{if(stroke){stroke=null;keep(n);redraw()}};
 $('#undoNote').onclick=()=>{e.lines.pop();redraw();keep(n)};
 if(n>=8){window.scrollTo(0,0);return}
 const listen=$('#listenNote'),copy=$('.folio p');
 function reset(){listen.innerHTML=ic('listen')+'Из сказки';copy.textContent=q}
 listen.onclick=()=>{if(!player.paused||listen.dataset.read){delete listen.dataset.read;player.pause();reset();return}
 const file='narration/'+clip+'.mp3';player.src=typeof resources==='undefined'?file:resources[file];player.currentTime=reel[clip].times[line];copy.textContent='«'+reel[clip].lines.slice(line).join(' ')+'»';listen.textContent='К вопросу';player.onended=reset;player.play().catch(()=>listen.dataset.read='1')};
 window.scrollTo(0,0)
 }
 page(i);stop=()=>{player.pause();player.onended=null}
 }
 function drawMark(parent,point){
 let dot=parent.querySelector('.myMark')||document.createElement('span');
 dot.className='myMark';dot.setAttribute('aria-hidden','true');
 dot.style.left=point[0]+'%';dot.style.top=point[1]+'%';parent.append(dot)
 }
 return {find,river,open,entry,keep,drawMark,leaves}
})();

function explorerDiary(cover,from,section){
 soundOff();
 document.title='Дневник исследователя | Живой Север';
 const origin=['home','valley','library','nature','language','map','book'].includes(from)?from:'valley';
 const root='#diary/'+origin;
 const source=location.hash.slice('#atelier/'.length);
 const exit=!cover&&/^journal\/\d+\/[a-z0-9/]+$/.test(source)?source:origin;
 const tools='<details class="diaryTools"><summary>Меню</summary><button onclick="profiles()">Сменить читателя</button><button id="printDiary">Печать / PDF</button><button id="exportLog"></button></details>';
 main.innerHTML='<section class="fieldDiary"><div class="diaryTop"><a href="#'+exit+'">'+ic('back')+'Назад</a>'+tools+'</div><div class="diaryBody"></div></section>';
 transfer();
 $('#printDiary').onclick=()=>{
  album();
  all('.album .entry').forEach((a,i)=>{if(!hasWork(fieldbook.entry(i)))a.remove()});
  all('.responses a').forEach(a=>{if(a.textContent.endsWith('· Ответить'))a.remove()});
  window.addEventListener('afterprint',()=>render(),{once:true});
  window.print()
 };
 const body=$('.diaryBody');
 function hasWork(e){return e.lines?.length||e.note?.trim()||e.spot||e.trace||e.wish||e.thought||e.words?.some(w=>w?.trim())}
 if(cover&&section==null){
  body.innerHTML='<a class="diaryCover" href="'+root+'/0"><img alt="Дневник исследователя" src="'+photo('diary')+'"><span>Открыть дневник '+ic('next')+'</span></a>';
  return
 }
 const tabs=['Мои книги','Мои открытия','Мои работы','Мои путешествия'];
 const pages=tabs.map(()=>[]);
 const add=(tab,title,img,text,url,action,drawing)=>pages[tab].push({title,img,text,url,action,drawing});
 for(const b of libraryBooks.values()){
  const mark=get('page.'+b.id)||(b.id==='teranate'&&get('mark'));
  if(mark||b.id==='teranate'&&get('film'))add(0,b.title,'frame9',b.author||'',b.id==='teranate'?'#book':route(b.id,0),'Открыть книгу');
  b.chapters.forEach(([title,ps],i)=>{
   const answer=get('answer.'+b.id+'.'+i);
   if(answer?.trim())add(0,title,'frame9',answer,route(b.id,i,'finish',ps.length-1),'К ответу')
  })
 }
 const seen=[false,false,false];
 fieldbook.leaves.forEach(([title,pic,sub,q],n)=>{
  const e=fieldbook.entry(n),written=hasWork(e);
  if(!written&&!e.visited)return;
  const chapter=n<8?0:n-7;
  seen[chapter]=true;
  const img=n>=8?pic:'frame'+pic;
  const text=[e.note,poem(e),e.wish].filter(Boolean).join('\n')||q;
  add(1,title,img,text,'#journal/'+n+'/' +root.slice(1)+'/1/'+pages[1].length,written?'К записи':'Добавить запись');
  if(e.lines?.length)add(2,title,img,e.note||'Моя зарисовка','#journal/'+n+'/'+root.slice(1)+'/2/'+pages[2].length,'К рисунку',e.lines)
 });
 data('works',[]).forEach(({i,e,date},n)=>add(2,i===1?'Моя тундра':'Варежка в подарок',i===1?12:'te15',poem(e)||e.wish||date,'#card/'+n,'Открыть работу'));
 seen.forEach((v,i)=>{if(v)add(3,['Долина','Берег моря','Избушка'][i],['frame4',12,8][i],'Тэранатэ · '+chapters[i][0],i?'#look/'+i+'/0':'#explore/book','Вернуться к месту')});
 const tab=cover&&/^[0-3]$/.test(section)?+section:Math.max(0,pages.findIndex(list=>list.length));
 const list=pages[tab],idx=Math.min(list.length-1,Math.max(0,parseInt(location.hash.split('/')[3])||0));
 const empty=[
  ['С чего начнём?', 'Выбери книгу в библиотеке. Здесь ты найдёшь её и свои ответы после чтения.','library','В библиотеку','library'],
  ['Что ты заметил?', 'Загляни в лес или проследи за каплей воды. Здесь останутся твои наблюдения.','nature','К природе Севера','frame2'],
  ['Рисунки и истории','Нарисуй то, что запомнилось в путешествии. Здесь соберутся твои рисунки и готовые работы.','nature','Выбрать прогулку','frame4'],
  ['Куда отправимся?', 'Найди домик на карте и начни исследование. Здесь появятся места, где ты побываешь.','map','На карту','kola']
 ][tab];
 const [title,text,path,action,img]=empty;
 const item=list[idx]||{title,text,img,url:'#'+path,action};
 const href=(t,i=0)=>root+'/'+t+'/'+i;
 const icons=['book','leaf','brush','compass'];
 const brush='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 14C12 9 19 2 21 3S16 14 12 16ZM9 14C4 13 7 19 2 20Q12 23 12 16Z"/></svg>';
 const bookmarks=tabs.map((name,t)=>'<a href="'+href(t)+'" title="'+name+'" aria-label="'+name+'" '+(tab===t?'aria-current="page"':'')+'>'+(t===2?brush:ic(icons[t]))+'</a>').join('');
 const index=list.map((it,i)=>'<a href="'+href(tab,i)+'" '+(idx===i?'aria-current="page"':'')+'>'+safe(it.title)+'</a>').join('');
 body.innerHTML='<div class="diarySpread"><aside><small>'+safe(profile||'Дневник исследователя')+'</small><h1>'+(list.length?tabs[tab]:'Мой дневник')+'</h1><div class="diaryIndex">'+(index||tabs.map((name,t)=>'<a href="'+href(t)+'" '+(tab===t?'aria-current="page"':'')+'>'+name+'</a>').join(''))+'</div><a class="closeDiary" href="'+root+'">К обложке</a></aside><article><h2>'+safe(item.title)+'</h2><img alt="" src="'+photo(item.img)+'"><p>'+safe(item.text)+'</p><a class="diaryGo" href="'+item.url+'">'+item.action+ic('next')+'</a></article><nav class="diaryTabs" aria-label="Закладки">'+bookmarks+'</nav></div>';
 if(item.drawing){
  const canvas=document.createElement('canvas');
  canvas.width=840;canvas.height=420;canvas.setAttribute('aria-label','Моя зарисовка');
  $('.diarySpread article img').replaceWith(canvas);
  const g=canvas.getContext('2d');g.lineCap=g.lineJoin='round';g.lineWidth=7;
  for(const stroke of item.drawing){
   g.strokeStyle=['#234442','#3d699e','#b6492d','#c38819','#714569'][stroke[0]];
   g.beginPath();g.moveTo(stroke[1],stroke[2]);g.lineTo(stroke[1]+.1,stroke[2]);
   for(let j=3;j<stroke.length;j+=2)g.lineTo(stroke[j],stroke[j+1]);
   g.stroke()
  }
 }
 const chosen=$('.diaryIndex [aria-current]');
 if(chosen)chosen.parentNode.scrollTop=chosen.offsetTop-chosen.parentNode.offsetTop;
}
