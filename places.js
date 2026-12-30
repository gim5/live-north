const episodes=libraryBooks.get('teranate').episodes;
function discoveries(i,e){
 const base=returnLook(i).split('/place/')[0];
 const rows=episodes[i].map(([name],k)=>{
 const d=e.discoveries?.[k];
 if(!d?.result&&!d?.note?.trim())return '';
 return '<div class="finding"><a href="#'+base+'/place/'+k+'">'+name+' '+ic('next')+'</a><small>'+safe(d.result)+'</small>'+(d.note?'<p>'+safe(d.note)+'</p>':'')+'</div>'
 }).filter(Boolean);
 $('.listenrow').insertAdjacentHTML('afterend','<button id="findings">Мои открытия · '+rows.length+'</button>');
 $('#findings').onclick=()=>{modal('<h2>Мои открытия</h2>'+(rows.join('')||'<p>Выбери место на рисунке и запиши, что заметил.</p>')+'<a class="jade" href="#'+base+'">К общему виду</a>');dlg.querySelectorAll('a').forEach(a=>a.onclick=()=>dlg.close())}
}
function coastDone(book,n){
 const d=book[n];
 return !!d?.result&&(![0,3].includes(n)||d.got?.length===2)
}
function coastComplete(){
 const book=fieldbook.entry(8).discoveries||{};
 return episodes[1].every((_,n)=>coastDone(book,n))
}
function chapterExplored(i){
 if(i===0)return valleyProgress().every(Boolean);
 if(i===1)return coastComplete();
 if(i!==2)return true;
 const book=fieldbook.entry(9).discoveries;
 return episodes[2].every((_,n)=>!!book?.[n]?.result)
}
function look(i,j){
 soundOff();
 const winter=i===2,id=i+7,e=fieldbook.entry(id),list=episodes[i],wide=winter?8:12,area=winter?'В избушку':'На берег',parts=location.hash.split('/');
 const film=parts[3]==='film'&&parts[4]==='end'?'end':parts[3]==='film'?Math.max(0,parseInt(parts[4])||0):null;
 j=Math.max(0,Math.min(j,chapters[i][1].length-1));
 const base='look/'+i+'/'+j+(film===null?'':'/film/'+film),k=parts.at(-2)==='place'?Number(parts.at(-1)):-1,r=list[k],here=base+(r?'/place/'+k:'');
 save('return'+i,here);
 const back=film==='end'?'story/'+i+'/0':film===null?'read/'+i+'/'+j:'story/'+i+'/'+j+'/'+film;
 const book=e.discoveries??={};
 document.title=(r?r[4]:chapters[i][0])+' | Живой Север';
 const bar=skyBar('#'+(r?base:back),r?area:film===null?'К тексту':'К фильму','#journal/'+id+'/'+here,i+1);
 main.innerHTML='<section class="grove '+(winter?'hearth ':'')+(r?'near':'far')+'"><div class="vista'+(r?' land':'')+'"><img class="view"><div class="'+(r?'spots':'paths')+'"></div></div>'+bar+
   (r?'<article class="poem roam detail"></article>':'<div class="poem"><h2>Куда пойдём?</h2></div>')+'</section>';
 $('.sky .advanceChapter').remove();
 if(!winter)$('.grove').classList.add('valleyTrip','coast');
 const count=list.filter((_,n)=>finished(n)).length;
 if(!winter&&r||!r&&!count)$('#openLog').remove();
 if(!r){
  $('.grove').classList.add('valleyTrip');
  $('.sky').insertAdjacentHTML('beforeend','<span class="tripCount">Открыто '+count+' из '+list.length+'</span>');
  if(count===list.length)$('.poem').innerHTML='<h2>Все места исследованы!</h2>'+nextChapter(i+1,film!==null);
 }
 function finished(n){
 const d=book[n];
 return winter?!!d?.result:coastDone(book,n)
 }
 const land=$('.vista'),im=$('.view'),spots=$('.spots, .paths'),panel=$('.poem'),voice=new Audio();
 im.alt=r?r[0]:winter?'Тэ вяжет в избушке':'Тэ на берегу Баренцева моря';
 let end;
 function picture(x){end?.();im.src=photo(x);end=currentOn(im,x)}
 stop=()=>{end?.();voice.pause()};
 picture(r?r[3]:wide);
 $('.grove').style.setProperty('--forest','url("'+im.src+'")');
 function marker(target,name,x,y,fn,cls=''){
 const a=document.createElement('button');a.type='button';a.className=(r?'roamPin ':'')+cls;a.style.left=x+'%';a.style.top=y+'%';a.textContent=name;a.onclick=fn;target.append(a);return a
 }
 if(!r){
 list.forEach(([name,x,y],n)=>marker(spots,(finished(n)?'✓ ':'')+name,x,y,()=>location.hash=base+'/place/'+n,finished(n)?(winter?'found':'completed'):''));
 spots.onclick=ev=>{if(ev.target!==spots)return;const [x,y]=xy(ev);let best=24,to;list.forEach(([,a,b],n)=>{let dist=Math.hypot((a-x)*1.6,b-y);if(dist<best){best=dist;to=n}});if(to!=null)location.hash=base+'/place/'+to};
 return
 }
 const d=book[k]??={},clip=libraryBooks.get("teranate").tasks[i].places[k];
 panel.innerHTML='<h2>'+r[4]+'</h2><p id="guide">'+r[5]+'</p><div id="actions"></div><p role="status" id="answer"></p><div class="extract"><button id="hear">'+ic('listen')+'Из сказки</button><a href="#read/'+i+'/'+clip+'/look">В тексте '+ic('next')+'</a></div><label for="thought">'+r[7]+'</label><textarea rows="2" maxlength="400" id="thought" placeholder="Моя запись в дневнике…">'+safe(d.note)+'</textarea><small id="savedNote"></small>';
 const actions=$('#actions'),ans=$('#answer'),hear=$('#hear');
 function keep(){e.visited=true;fieldbook.keep(id)}
 function result(s){ans.textContent=d.result=s;if(!winter)showLine();keep();let log=data('path'+i,{});log.seen=list.flatMap((_,n)=>finished(n)?[n]:[]);log.k=k;if(winter){log.rays=book[4]?.rays||0;log.tastes=book[3]?.got||[]}save('path'+i,JSON.stringify(log))}
 ans.textContent=d.result||'';
 function showLine(){
 const box=$('.coastLine');
 box.hidden=!finished(k);
 if(!box.hidden){$('#guide').hidden=true;$('#actions').hidden=true;$('.sky').hidden=true}
 }
 if(!winter){
 e.words??=[];
 panel.querySelector('.extract').remove();
 panel.querySelector('label').remove();
 $('#thought').remove();
 panel.insertAdjacentHTML('beforeend','<div class="coastLine"><label for="phrase"></label><textarea rows="1" maxlength="400" id="phrase"></textarea><a class="advanceChapter" href="#'+base+'">Вернуться на берег '+ic('next')+'</a></div>');
 const input=$('#phrase');
 panel.querySelector('label').textContent=voices[k][2];
 input.placeholder=voices[k][3];
 input.value=e.words[k]??d.note??'';
 input.oninput=()=>{
 e.words[k]=input.value;e.current=k;e.visited=true;
 $('#savedNote').textContent=fieldbook.keep(id)?'В дневнике':'Не удалось сохранить';
 };
 input.onchange=()=>{
 if(!voices.every((v,n)=>e.words[n]?.trim()))return;
 const works=data('works',[]);
 if(!works.some(w=>w.i===1&&JSON.stringify(w.e.words)===JSON.stringify(e.words))){
 works.push({i,date:new Date().toLocaleDateString('ru-RU'),e:{words:e.words}});
 save('works',JSON.stringify(works))
 }
 };
 showLine()
 }else panel.insertAdjacentHTML('beforeend','<a class="newWalk" href="#try/2">Создать варежку</a>');
 if(winter)$('#thought').oninput=ev=>{d.note=ev.target.value;keep()};
 function listen(n){
 voice.pause();let f='narration/c'+i+'_'+n+'.mp3';voice.src=typeof resources==='undefined'?f:resources[f];
 if(hear)hear.textContent='Остановить';voice.play().catch(err=>{if(err.name!=='AbortError'&&im.isConnected){voice.onended();modal('<h2>Из сказки</h2><p>'+safe(chapters[i][1][n])+'</p>')}})
 }
 voice.onended=()=>{if(hear)hear.innerHTML=ic('listen')+'Послушать'};if(hear)hear.onclick=()=>{if(voice.paused)listen(clip);else{voice.pause();voice.onended()}};
 function action(name,fn){const b=document.createElement('button');b.textContent=name;b.onclick=fn;actions.append(b);return b}
 function xy(ev){const b=spots.getBoundingClientRect();return [[ev.clientX,b.left,b.width],[ev.clientY,b.top,b.height]].map(([v,a,w])=>Math.min(100,Math.max(0,Math.round(1000*(v-a)/w)/10)))}
 function drag(move,up){
 spots.style.touchAction='none';spots.onpointerdown=ev=>{if(ev.target.closest("button")||!ev.isPrimary||ev.button!==0)return;spots.setPointerCapture(ev.pointerId);move(...xy(ev),true)};
 spots.onpointermove=ev=>{if(spots.hasPointerCapture(ev.pointerId))move(...xy(ev),false)};
 spots.onpointerup=ev=>{if(spots.hasPointerCapture(ev.pointerId))up(...xy(ev))}
 }
 function collect(n){d.got??=[];if(!d.got.includes(n))d.got.push(n);keep();return d.got.length}
 function trace(paths){spots.innerHTML='<svg viewBox="0 0 800 450" width="100%" height="100%" aria-hidden="true">'+paths+'</svg>'}
 if(!winter&&k===0){
 const lens=document.createElement('div');lens.className='lens';spots.append(lens);
 lens.style.backgroundImage='url("'+im.src+'")';
 function focus(x,y){
 lens.style.left=x+'%';lens.style.top=y+'%';lens.style.backgroundSize=spots.clientWidth*2+'px auto';lens.style.backgroundPosition='center';lens.style.backgroundPosition='calc(50% + '+(50-x)*.02*spots.clientWidth+'px) calc(50% + '+(50-y)*.02*spots.clientHeight+'px)';
 }
 function notice(x,y){focus(x,y);let n=Math.hypot((x-30)*1.5,y-68)<14?0:Math.hypot((x-17)*1.5,y-88)<14?1:-1;
 if(n<0){ans.textContent='Под ладонью Тэ спрятались розовые цветы. Что растёт чуть ниже?';return}
 d.focus=[x,y];result(collect(n)===2?'На твёрдой скале выросли и цветы, и мягкие кустики.':n?'Светлые веточки стелются по камню.':'Между камнями распустились крошечные цветы.')}
 action('Под ладонью',()=>notice(30,68));action('У края скалы',()=>notice(17,88));drag(focus,notice);focus(...(d.focus||[46,50]));
 }else if(!winter&&k===1){
 let path=d.path||[];
 function draw(){trace('<polyline points="'+path.map(([x,y])=>x*8+','+y*4.5).join(' ')+'" stroke="#96ffff" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'+path.map(([x,y],n)=>n===path.length-1?'<circle cx="'+x*8+'" cy="'+y*4.5+'" r="9" fill="#ecffff" stroke="#146378" stroke-width="3"/>':'').join(''))}
 function add(x,y){let [a,b]=path.at(-1)||[x,y],steps=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/3));for(let l=1;l<=steps&&path.length<1200;l++)path.push([a+(x-a)*l/steps,b+(y-b)*l/steps])}
 function check(){const good=[0,20,40,60,80,95].every((y,n)=>path.some(([x,v])=>Math.abs(y-v)<12&&Math.abs(x-[65,64,61,64,66,59][n])<19));
 if(good&&path[0][1]<23&&path.at(-1)[1]>82){d.path=path.slice();result('Вода огибает камни и бежит к морю. В сказке ручьи похожи на артерии.')}else ans.textContent='Начни вверху, где ручей совсем узкий. Веди каплю вниз по светлой воде.'}
 drag((x,y,start)=>{if(start)path=[];add(x,y);draw()},check);
 action('По камешкам',()=>{path=[];const steps=[[65,10],[61,30],[54,48],[70,65],[59,94]];function step(n){draw();if(n===steps.length)return check();marker(spots,'Капля '+(n+1),...steps[n],()=>{add(...steps[n]);step(n+1);spots.querySelector('button')?.focus()})}step(0)});
 action('Стереть',()=>{path=[];delete d.path;delete d.result;ans.textContent='';keep();draw()});draw()
 }else if(!winter&&k===2){
 const line=document.createElement('input');line.type='range';line.min=0;line.max=100;line.ariaLabel='Высота линии горизонта';actions.append(line);
 function mark(x,y){line.value=y;trace('<path d="M0 '+y*4.5+' h800" stroke="#062839" stroke-width="6"/><path d="M0 '+y*4.5+' h800" stroke="#ffe8aa" stroke-width="3" stroke-dasharray="14 5"/>')}
 function test(x,y){mark(x,y);if(Math.abs(y-22)<3){d.horizon=y;result('Море и небо будто соприкасаются. Тэ видит такую линию и внутри себя.')}else ans.textContent=y<22?'Пока линия в небе. Опусти её чуть ниже.':'Линия ниже горизонта. Подними её.'}
 line.oninput=()=>test(0,+line.value);drag(mark,test);mark(0,d.horizon??50)
 }else if(!winter){
 function sun(n){collect(n);if(d.got.length===2)listen(0);result(d.got.length===2?'В отблеске заката Тэ ищет ответ. Что было до того, как она очнулась на берегу?':n?'Дорожка на воде тянется к солнцу. Найди его.':'Солнце над морем. Где на воде повторяется его цвет?');all('.sunspot').forEach((a,m)=>a.classList.toggle('found',d.got.includes(m)))}
 ;[35,59].forEach((y,n)=>marker(spots,n?'На воде':'В небе',62,y,()=>sun(n),'sunspot '+(d.got?.includes(n)?'found':'')));
 spots.onclick=ev=>{if(ev.target!==spots)return;let [x,y]=xy(ev);if(Math.abs(x-62)<16&&y>20&&y<75)sun(y<43?0:1)};let wind=false;action('Прислушаться к ветру',function(){wind=!wind;spots.hidden=wind;picture(wind?'te3':'te0');this.textContent=wind?'К закату':'Прислушаться к ветру';if(wind)listen(6);else{voice.pause();voice.onended()}})
 }
 else if(k===0){
 const colors=['Рябина','Хвоя','Море','Вереск'],preview=document.createElement('div');preview.className='sample';spots.append(preview);
 function yarn(n){preview.innerHTML=gift({...e,color:n,pattern:e.pattern||0});all('.skein').forEach((a,m)=>a.setAttribute('aria-pressed',m===n))}
 ;[[60,49],[51,79],[41,71],[68,70]].forEach(([x,y],n)=>{
 let b=marker(spots,colors[n],x,y,()=>{d.color=n;yarn(n);result('Цвет «'+colors[n]+'». Чтобы связать такую варежку, перенеси цвет в мастерскую.')},'skein');b.style.setProperty('--tone',threadColors[n])});
 if(d.color!=null)yarn(d.color);
 action('Взять моток',()=>{if(d.color==null){ans.textContent='Сначала коснись мотка в корзине.';return}e.color=d.color;result('Для варежки выбран цвет «'+colors[d.color]+'».');location.hash='try/2'})
 }else if(k===1){
 const door=marker(spots,'',74,47,()=>{d.open=!d.open;shut();if(d.open){result('За стеклом шепчутся земляные гномы. Они мечтают о тёплой обновке.');listen(6)}else{voice.pause();voice.onended();keep()}},'shutter');
 door.innerHTML='<span></span><span></span>';function shut(){door.classList.toggle('open',!!d.open);door.ariaLabel=d.open?'Закрыть ставни':'Открыть ставни';door.setAttribute('aria-expanded',!!d.open);$('#guide').textContent=d.open?'Коснись окна, чтобы закрыть ставни.':r[5]}
 shut();action('Что придумали гномы?',()=>location.hash=base+'/place/4')
 }else if(k===2){
 function visit(n){picture(n?'te13':'te12');let total=collect(n);result(total===2?'Тэ оставляет свитера и рейтузы в обеих избушках. «Чтоб не замёрзли!»':n?'У рыбака тоже будет тёплая одежда. А как же охотник?':'Охотник найдёт подарок, когда вернётся. Кому ещё холодно?');listen(9)}
 action('К охотнику',()=>visit(0));action('К рыбаку',()=>visit(1));action('Обнять варежки',()=>{picture('te11');listen(8)})
 }else if(k===3){
 function table(){
 picture('te5');spots.replaceChildren();
 ;[['Морошка',44,70],['Варенье',85,60]].forEach(([name,x,y],n)=>marker(spots,name,x,y,()=>taste(n),d.got?.includes(n)?'found':''))
 }
 function taste(n){
 collect(n);if(n===2){picture('te6');spots.replaceChildren();marker(spots,'К столу',23,82,table)}else{table();im.style.transformOrigin=n?'85% 60%':'44% 70%';im.getAnimations().forEach(a=>a.cancel());if(!matchMedia('(prefers-reduced-motion: reduce)').matches)im.animate([{transform:'scale(1)'},{transform:'scale(1.45)',offset:.45},{transform:'scale(1)'}],1800)}
 result(['Морошка в собственном соку. Даже от сладкой ягоды Тэ всё ещё грустно.','Брусничное варенье не прогоняет грусть полярной ночи.','От ягеля Тэ развеселилась всего на пять минут.'][n]+(d.got.length===3?' Что же помогло ей надолго?':''));listen(n===2?2:1)
 }
 table();action('К оленю за ягелем',()=>taste(2));action('Что такое ягель?',()=>location.hash='wild/2/winter');action('К корзине',()=>location.hash=base+'/place/0')
 }else{
 function weave(){
 picture('te14');let n=d.rays||0;
 $('#guide').textContent=n===3?'Теперь послушай, как свой секрет объясняет сама Тэ.':'Коснись солнца, затем клубка. Вплети три луча. Готово '+n+' из 3.';
 let paths=Array.from({length:n},(_,m)=>'<path d="M160 85 C320 '+(125+m*100)+' 360 '+(95+m*90)+' 505 312 q45 18 23 -16" stroke="#fff4ad" stroke-width="5" fill="none" class="sunthread"/>').join('');
 trace(paths);
 if(n===3){marker(spots,'Секрет Тэ',65,72,()=>location.hash=base+'/place/2');return}
 let start=marker(spots,'Луч '+(n+1),21,21,()=>{start.classList.add('found');start.textContent='К клубку ↓';let ball=marker(spots,'Вплести',64,73,()=>{d.rays=++n;result(n===3?'Гномы верят, что в варежках спрятан солнечный свет.':'В клубке солнечных нитей: '+n+' из 3.');weave();spots.querySelector('button').focus()},'found');ball.focus();start.disabled=true})
 }
 function chest(){picture('new');spots.replaceChildren();$('#guide').textContent=r[5];marker(spots,'Достать лучи',40,60,()=>{d.open=true;keep();weave();listen(7)},'gold')}
 if(d.open)weave();else chest();
 action('К сундучку',()=>{d.open=false;keep();chest()});action('Распустить нити',()=>{d.rays=0;d.open=true;delete d.result;ans.textContent='';keep();weave()})
 }
 if(!winter)return;
 const far=action('Общий вид',()=>{if(far.dataset.on){far.removeAttribute('data-on');far.textContent='Общий вид';overview.remove();spots.inert=false;land.classList.remove('compare');return}
 spots.inert=true;far.dataset.on='1';far.textContent='Снова вблизи';land.classList.add('compare');land.append(overview)});
 actions.addEventListener('click',ev=>{if(far.dataset.on&&ev.target!==far&&ev.target!==actions)far.click()},true);
 const overview=document.createElement('div');overview.className='overview';overview.innerHTML='<img alt="Общий вид" src="'+photo(wide)+'">';marker(overview,r[0],r[1],r[2],()=>far.click(),'found')
}
