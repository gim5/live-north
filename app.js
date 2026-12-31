const embeddedIcons={"audio":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0zIDlIN0wxMyA0VjIwTDcgMTVIM1pNMTcgOFEyMSAxMiAxNyAxNk0yMCA1UTI2IDEyIDIwIDE5IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==","back":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0yMSAxMkgzTTEwIDVMMyAxMkwxMCAxOSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=","book":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0xMiA2UTcgMyAyIDVWMjBRNyAxOCAxMiAyMVExNyAxOCAyMiAyMFY1UTE3IDMgMTIgNlYyMSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=","bookmark":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik02IDNIMThWMjJMMTIgMTdMNiAyMloiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","chat":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik01IDE4TDIgMjJMMTAgMjBDMjQgMjIgMjcgMyAxMiAzQzMgMyAwIDEyIDUgMThaTTggMTJoLjJNMTIgMTJoLjJNMTYgMTJoLjIiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","close":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik01IDVMMTkgMTlNMTkgNUw1IDE5IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==","compass":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0yMSAxM0E5IDkgMCAxIDEgMyAxM0E5IDkgMCAxIDEgMjEgMTNNMTIgNFYyTTggMTdMMTEgMTJMMTYgOUwxMyAxNFoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","home":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0yIDExTDEyIDNMMjIgMTFNNSA5VjIxSDEwVjE0SDE0VjIxSDE5VjkiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","leaf":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik01IDE5QzAgMTAgMTAgNCAyMiAyQzIxIDE0IDE2IDIyIDUgMTlaTTIgMjJMMTcgN00xMCAxNEgxNk0xMSAxM1Y5IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==","listen":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0zIDE1VjEyQTkgOSAwIDAgMSAyMSAxMlYxNU0zIDE0SDdWMjFIM1pNMjEgMTRIMTdWMjFIMjFaIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==","menu":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0zIDVIMjFNMyAxMkgyMU0zIDE5SDIxIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxLjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==","mute":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0zIDlIN0wxMyA0VjIwTDcgMTVIM1pNMTcgMTBMMjIgMTVNMjIgMTBMMTcgMTUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","next":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0zIDEySDIxTTE0IDVMMjEgMTJMMTQgMTkiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","pause":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik04IDRWMjBNMTYgNFYyMCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMS43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=","play":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik02IDNMMjEgMTJMNiAyMVoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+","search":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgY29sb3I9IiNmZmYyZGEiPjxwYXRoIGQ9Ik0xNyAxMEE3IDcgMCAxIDEgMyAxMEE3IDcgMCAxIDEgMTcgMTBNMTUgMTVMMjIgMjIiIHN0cm9rZT0iY3VycmVudENvbG9yIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+"};
const main=document.querySelector('main'),dlg=document.querySelector('dialog'),$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ic=n=>'<i aria-hidden="true" style="--i:url('+embeddedIcons[n]+')"></i>';
const names=['Библиотека','Природа Севера','Саамский язык','Карта'],paths=['library','nature','language','map'],icons=['book','leaf','chat','compass'],art=['frame4',12,8,...Array.from({length:31},(_,i)=>'cover'+(i+4))];
const portrait=matchMedia('(max-aspect-ratio:3/4)');portrait.onchange=()=>{if(document.querySelector('.stage'))render()};let stop=()=>{},query='',audio,ambient=false,voice=0,current=0,pos=0,mode='',size=+get('size')||21,after,token=0;
function get(k){try{return localStorage.getItem(scope+k)}catch{}}
function save(k,v){try{localStorage.setItem(scope+k,v);return true}catch{return false}}
function go(path){location.hash=path}
function modal(html){dlg.innerHTML='<button aria-label="Закрыть" onclick="dlg.close()">'+ic('close')+'</button>'+html;dlg.setAttribute('aria-label',dlg.querySelector('h2')?.textContent||'Подсказка');dlg.showModal();dlg.scrollTop=0;if(mode==='read'){let selected=dlg.querySelector('.row[href="#read/'+current+'"]');if(selected){selected.setAttribute('aria-current','true');if(current>4)selected.scrollIntoView({block:'center'})}}}
function link(path,text){return '<a class="pill" href="#'+path+'">'+text+'</a>'}
function sound(){if(!audio){audio=new AudioContext();let b=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;let src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();filter.frequency.value=480;gain.gain.value=.07;src.buffer=b;src.loop=true;src.connect(filter).connect(gain).connect(audio.destination);src.start()}ambient=!ambient;audio[ambient?'resume':'suspend']();$('#audio').innerHTML=ic(ambient?'audio':'mute');$('#audio').setAttribute('aria-pressed',ambient)}
function toggleSections(state){
 const nav=$('header nav'),button=$('header .toggle');if(!nav||!button)return;
 let open=state??!nav.classList.contains('open');nav.classList.toggle('open',open);button.setAttribute('aria-expanded',open);
 if(open)nav.querySelector('a')?.focus({preventScroll:true})
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))toggleSections(false);if(!e.target.closest('details'))all('details[open]:not(#compare)').forEach(x=>x.open=false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('header nav.open'))$('header .toggle')?.focus();toggleSections(false);all('details[open]').forEach(x=>x.open=false)}},true);
function header(){return '<header><a href="#home" aria-label="Главная"><img src="ui/deer.svg" alt=""></a><nav id="sections" aria-label="Разделы">'+names.map((n,i)=>'<a href="#'+paths[i]+'" '+(mode===paths[i]?'aria-current="page"':'')+'>'+ic(icons[i])+n+'</a>').join('')+'<a href="#diary/'+mode+'">'+ic('book')+'Дневник</a></nav><button class="toggle"  aria-expanded="false" aria-controls="sections" aria-label="Меню" onclick="toggleSections()">'+ic('menu')+'</button><button class="person" onclick="profiles()" aria-label="Сменить читателя">'+'<svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none"><circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 7 0 0 1 16 0v3"/></svg><span>Читатель</span></button><button id="audio"  aria-label="Шум ветра" aria-pressed="'+ambient+'" onclick="sound()">'+ic(ambient?'audio':'mute')+'</button></header>'}
function stage(bg,body){main.innerHTML='<div class="stage '+bg+'"><div class="bg"><img id="land" src="'+photo(bg+(portrait.matches?'-m':''))+'" alt=""><canvas></canvas><img class="glow" src="fx/'+bg+'-light.svg" alt=""></div>'+header()+body+'</div>';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)stop=scene($('.bg canvas'),bg);if(bg==='valley'){lenses();$('#land').decode().then(lenses)}}
function lenses(){if(!$('.glass'))return;let img=$('#land'),r=img.getBoundingClientRect(),mobile=matchMedia('(max-aspect-ratio:3/4)').matches;
all('.glass').forEach((a,i)=>{a.style.left=(mobile?[24.5,24.5,75.5,75.5]:[41,41,77,77])[i]+'%';a.style.top=(mobile?[77,25,25,77]:[53,24,24,53])[i]+'%';
if(!img.naturalWidth)return;let c=a.querySelector('canvas'),box=a.getBoundingClientRect(),w=c.width=Math.round(box.width*2),h=c.height=Math.round(box.height*2),g=c.getContext('2d');g.filter='blur(7px)';g.drawImage(img,2*(r.x-box.x),2*(r.y-box.y),r.width*2,r.height*2);
try{let src=g.getImageData(0,0,w,h),dst=g.createImageData(w,h),rad=h/2;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let dx=x-Math.max(rad,Math.min(x,w-rad)),dy=y-rad,k=Math.hypot(dx,dy),f=Math.max(0,1-(rad-k)/15)**2*.38,j=(Math.round(y-dy*f)*w+Math.round(x-dx*f))*4,o=(y*w+x)*4;for(let t=0;t<4;t++)dst.data[o+t]=src.data[j+t]}g.putImageData(dst,0,0)}catch{}c.style.opacity=.78})}
window.addEventListener('resize',lenses);
function valley(){return names.map((n,i)=>{let [x,y,w,h]=[[1,48,28,30],[9,27,13,16],[61,32,28,10],[80,69,16,13]][i];return '<a class="spot" tabindex="-1" aria-hidden="true" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" href="#'+paths[i]+'"></a><a class="glass" href="#'+paths[i]+'"><canvas></canvas>'+ic(icons[i])+n+ic('next')+'</a>'}).join('')}
const trips=[
 ['Что растёт на сопке?',13,'От леса до вершины'],
 ['Куда бежит вода?',16,'За каплей по ручью'],
 ['Что ест олень зимой?',8,'По следам Антэ']
];
function northern(){
 stage('home','<section class="atlas"><h1>Природа Севера</h1><div class="tracks">'+[2,1,0].map(i=>'<a href="#wild/'+i+'/nature"><img alt="" src="'+photo('frame'+trips[i][1])+'"><div><small>'+trips[i][2]+'</small><strong>'+trips[i][0]+'</strong></div>'+ic('next')+'</a>').join('')+'</div><div class="alternatives"><a href="#explore/nature">'+ic('compass')+'В долину</a><button onclick="relatedBooks()">'+ic('book')+'Читать о природе</button></div><a class="toHub" href="#valley">'+ic('back')+'К путешествию</a></section>');
 $('.stage').classList.add('outdoors')
}
function relatedBooks(){
 modal('<h2>Природа в сказке</h2>'+[0,2,9,10,17,26].map((n,i)=>row(n,['Тэ и Антэ','Полярная ночь','Медведица','Белка','Птицы','Листопад'][i]).replace('#read/'+n+'"','#read/'+n+'/0/nature"')).join(''))
}
function mapBooks(id){
 let indices=[[0,2,9,23],[0,1,6,25],[0,1,15,16,18],[0,1,2,6,9,15,16,18,23,25]][id];
 modal('<h2>'+['Дом и сопки','Ручей','Озеро и море','Места в книге'][id]+'</h2>'+indices.map(n=>row(n,n===9?'Валун':n===16?'Птенец':n===18?'У озера':n===25?'Лист в ручье':n===1?'Берег и ручей':n===2?'Зимняя избушка':['Долина Тэ','','','','','','Ручей'][n]|| (n===15?'Море':'Гора Улукханга')).replace('#read/'+n+'"','#read/'+n+'/0/map'+(id===3?'':'/'+id)+'"')).join(''))
}
function shelf(){
 let q=query.toLowerCase().trim().replaceAll('ё','е'),area=$('.books');
 area.classList.toggle('results',!!q);$('#resetFind').hidden=!q;
 if(q){let y=$('.find').getBoundingClientRect().bottom+10;Object.assign(area.style,{position:'absolute',top:y+'px',left:'50%',transform:'translateX(-50%)',maxHeight:'calc(100% - '+(y+18)+'px)'})}else area.removeAttribute('style');
 const more=[...libraryBooks.values()].filter(b=>b.id!=='teranate');
 const item=b=>{const [i,j]=(get('page.'+b.id)||'0/0').split('/');return '<a href="'+route(b.id,i,'read',j)+'">'+safe(b.title)+' · '+safe(b.author)+'</a>'};
 if(!q&&more.length){area.classList.add('results');area.innerHTML='<div class="matches"><a href="#book">Тэранатэ · Татьяна Березюк</a>'+more.map(item).join('')+'</div>';return}
 if(!q){area.innerHTML='<a class="cover" href="#book"><span>Тэранатэ</span><small>Татьяна Березюк</small></a>';return}
 let hit=t=>t.toLowerCase().replaceAll('ё','е').includes(q);
 const found=chapters.map(([t,ps],i)=>({i,t,j:ps.findIndex(hit),title:hit(t)})).filter(a=>a.title||a.j>=0).sort((a,b)=>Number(b.title)-Number(a.title));
 let book=hit('Тэранатэ Татьяна Березюк')||hit('Теранате Татьяна Березюк')||hit('Березюк Татьяна');
 let deer=['антэ','анте','олень','оленя','ягель'].includes(q);
 let markup=(book?'<a href="#book">'+ic('book')+'Тэранатэ. Татьяна Березюк</a>':'')+(deer?'<a href="#wild/2/library">'+ic('leaf')+'Что ест олень зимой?</a>':'');
 for(let {i,t,j,title} of found){
 if(!title&&found.some(a=>a.title))continue;
 markup+='<a href="#read/'+i+'/'+(title?0:j)+'/library"><small>'+(i+1)+'</small><span>'+t+'</span>'+ic('next')+'</a>'
 }
 markup+=more.filter(b=>hit(b.title+' '+b.author)).map(item).join('');
 area.innerHTML='<div class="matches">'+(markup||'<p>Ничего не нашлось. Попробуй имя героя или название главы.</p>')+'</div>';
 area.scrollTop=0
}
function row(i,s=''){return '<a class="row" href="#read/'+i+'">'+(s?'<img src="'+photo(art[i])+'" alt="">':'')+'<span><small>'+(s||'Глава '+(i+1)+(i<3?' / Читать, смотреть, исследовать':' / Читать'))+'</small>'+chapters[i][0]+'</span>'+ic('next')+'</a>'}
function regionMap(){
 document.title='Карта Севера | Живой Север';
 main.innerHTML='<section class="kolaMap"><div class="mapViewport" tabindex="0" aria-label="Карта Севера. Перемещайтесь по карте стрелками или перетаскиванием"><div class="kolaArt"><img draggable="false" src="'+photo('kola')+'" alt="Зимний Кольский полуостров между Баренцевым и Белым морями"><a class="storyHouse" href="#book" aria-label="Открыть сказку Тэранатэ"><span>Тэранатэ</span></a></div></div><a class="mapReturn" href="#valley">'+ic('back')+'Назад</a><h1>Кольский полуостров</h1></section>';
 const view=$('.mapViewport'),house=$('.storyHouse');
 function frame(){
  view.scrollLeft=house.offsetLeft-view.clientWidth/2;
  view.scrollTop=Math.min((view.scrollHeight-view.clientHeight)/2,Math.max(0,house.offsetTop-view.clientHeight*.34))
 }
 frame();
 const observer=new ResizeObserver(frame);
 observer.observe(view);
 const stopNight=kolaNight($('.kolaArt'));
 stop=()=>{observer.disconnect();stopNight()};
 let start=null;
 view.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('a'))return;
  view.setPointerCapture(e.pointerId);
  start=[e.clientX+view.scrollLeft,e.clientY+view.scrollTop]
 };
 view.onpointermove=e=>{
  if(start&&view.hasPointerCapture(e.pointerId))view.scrollTo(start[0]-e.clientX,start[1]-e.clientY)
 };
 view.onlostpointercapture=()=>{start=null};
}
function halt(){if($('.soundText'))$('.soundText').textContent='Слушать';voice++;window.speechSynthesis?.cancel();if($('#talk'))$('#talk').innerHTML=ic('listen');all('.active').forEach(e=>e.classList.remove('active'))}
function talk(){if(!window.speechSynthesis)return modal('<h2>Озвучка недоступна</h2>');if(speechSynthesis.speaking){halt();return}let v=++voice;function say(){if(v!==voice)return;save('mark',current+'/'+pos);updateArt(pos);let p=$('#p'+pos);if(!p){pos=0;halt();return}all('.active').forEach(e=>e.classList.remove('active'));p.classList.add('active');p.scrollIntoView({block:'center'});let u=new SpeechSynthesisUtterance(p.innerText);u.lang='ru-RU';chooseReader(u);u.onend=()=>{if(v===voice){if(pos+1>=chapters[current][1].length){halt();return}pos++;say()}};u.onerror=()=>{if(v===voice){halt();modal('<h2>Нет доступного голоса</h2>Для озвучки нужен русский голос в браузере.')}};speechSynthesis.speak(u);$('#talk').innerHTML=ic('pause');if($('.soundText'))$('.soundText').textContent='Стоп'}say()}
function font(delta){size=Math.max(17,Math.min(34,size+delta));document.body.style.setProperty('--size',size+'px');save('size',size)}
function reader(i,j){let [title,ps]=chapters[i];current=i;pos=Math.max(0,Math.min(j,ps.length-1));font(0);main.innerHTML='<div class="page"><div class="bar"><a href="#library" aria-label="Библиотека">'+ic('back')+'<span>Библиотека</span></a><button aria-label="Оглавление" onclick="contents()">'+ic('book')+'Главы</button><button aria-label="Уменьшить" onclick="font(-2)">А−</button><button aria-label="Увеличить" onclick="font(2)">А+</button><button title="Системная озвучка" aria-label="Озвучить или остановить" id="talk" onclick="talk()">'+ic('listen')+'</button></div><div class="spread"><img class="picture" alt="Иллюстрация к сказке" src="'+photo(art[i])+'"><article class="copy"><div class="chapterName">Глава '+(i+1)+' из '+chapters.length+'</div><h1>'+title+'</h1>'+ps.map((t,k)=>'<p id="p'+k+'">'+t.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p>').join('')+'<div class="actions">'+(i?link('read/'+(i-1),ic('back')+'Назад'):'')+(i<chapters.length-1?link('read/'+(i+1),'Дальше'+ic('next')):link('library','К полке'))+'</div></article></div></div>';save('mark',i+'/'+pos);if(j){let t=++token;document.fonts.ready.then(()=>{if(mode==='read'&&current===i&&t===token)$('#p'+j)?.scrollIntoView()})}}
let anchor=null;
function release(){if(anchor!==null){anchor=null;$('.aim')?.classList.remove('aim')}}
for(const type of ['wheel','touchmove'])addEventListener(type,release,{passive:true});
addEventListener('keydown',e=>{if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key))release()});
addEventListener('pointerdown',e=>{if(e.clientX>=document.documentElement.clientWidth)release()});
window.onscroll=()=>{if(anchor!==null||mode!=='read'||window.speechSynthesis?.speaking||dlg.open)return;let k=all('.copy p').findIndex(p=>p.getBoundingClientRect().bottom>innerHeight*.32);if(scrollY+innerHeight>=document.documentElement.scrollHeight-3&&scrollY>0)k=chapters[current][1].length-1;if(k>=0){pos=k;updateArt(k);save('mark',current+'/'+pos);let parts=location.hash.split('/');parts[2]=pos;history.replaceState(null,'',parts.join('/'))}};
function render(){anchor=null;stop();stop=()=>{};halt();dlg.close();let [n,i,j]=location.hash.slice(1).split('/');mode=n;document.title=(n==='read'?chapters[+i]?.[0]:names[paths.indexOf(n)]||({valley:'Путешествие',book:'Тэранатэ',explore:'Долина Тэ',home:'Начало'}[n]||'Сказка'))+' | Живой Север';window.scrollTo(0,0);
if(n==='books')return bookRoute();
if(n==='diary'||n==='atelier')return explorerDiary(n==='diary',i,j);
if(n==='card')return card(+i);
if(n==='words'){document.title='Словарик воды | Живой Север';return lexicon()}
if(n==='read'&&chapters[+i]){if(ambient){audio.suspend();ambient=false}reader(+i,Math.max(0,Math.min(parseInt(j)||0,chapters[i][1].length-1)));enhance();anchor=pos;
if(j!=null)$('#p'+pos).classList.add('aim');
 const [, , ,source,where]=location.hash.split('/');
 if(source==='look'&&units[i]){const a=$('.bar a');a.href='#'+returnLook(+i);a.innerHTML=ic('back')+'К рисунку';a.ariaLabel='К рисунку'}
if(source==='craft'&&units[+i]&&/^[0-3]$/.test(where)){
 const a=$('.bar a');a.href='#try/'+i+'/'+where;a.innerHTML=ic('back')+'<span>'+(+i===1?'Мои строки':'К варежке')+'</span>';a.ariaLabel=a.textContent
 }
 if(['map','library','nature'].includes(source)){
 let ret=$('.bar a');ret.href='#'+(source==='map'&&/^[012]$/.test(where)?'explore/map/place/'+where:source);
 ret.innerHTML=ic('back')+'<span>'+({map:'Карта',library:'К поиску',nature:'К природе'})[source]+'</span>';ret.ariaLabel=ret.textContent
 }if(units[+i])attachUnit(+i,+j||0);
 if(libraryBooks.get('teranate').tasks[i]){
 $('.copy .actions').insertAdjacentHTML('beforebegin','<a class="conclude" href="'+route('teranate',+i,'finish',chapters[i][1].length-1)+'">Подвести итог</a>');
 if(source==='place'&&+i===0){const a=$('.bar a');a.href='#'+(get('valleyReturn')||'explore/0');a.innerHTML=ic('back')+'К рисунку'}
 }return}
if(n==='wild'&&/^[012]$/.test(i))return natureWalk(+i);if(n==='journal')return fieldbook.open(+i);if(n==='story'&&gallery[i])return watch(Math.max(0,Math.min(+j||0,gallery[i].length-1)),+i);if(n==='watch'){watch(Math.min(11,Math.max(0,parseInt(i)||0)));return}if(n==='order')return explore(0);if(n==='look'&&units[+i])return look(+i,+j||0);if(n==='try'&&units[+i])return exercise(+i);if(n==='book')return desk();if(n==='explore')return explore(+i||0);if(n==='quiz')return explore(0);
if(n==='nature')return northern();if(n==='map')return regionMap();if(n==='language')return lexicon();
if(n==='valley'){stage(n,valley());const menu=$('header nav');menu.classList.add('shortnav');menu.replaceChildren(menu.lastElementChild);}else if(n==='library'){stage(n,'<img class="shelf" src="ui/shelf.svg" alt="Библиотека"><label class="find">'+ic('search')+'<input id="searchBox" type="search" aria-label="Поиск" placeholder="Книга, герой или глава"><button id="resetFind" type="button" aria-label="Очистить поиск">'+ic('close')+'</button></label><div class="books"></div>');$('#searchBox').value=query;$('#resetFind').onclick=e=>{e.preventDefault();query=$('#searchBox').value='';shelf();$('#searchBox').focus()};$('#searchBox').onkeydown=e=>{if(e.key==='Enter')$('.books a')?.click()};$('#searchBox').oninput=e=>{query=e.target.value;shelf()};shelf()}
else stage('home','<img class="brand" alt="Живой Север" src="ui/title.svg"><a class="begin" href="#valley">Начать путешествие '+ic('next')+'</a>')}
function display(){render();let h=main.querySelector('h1:not(.nature h1)');if(h&&!['read','wild'].includes(mode)){h.tabIndex=-1;h.focus({preventScroll:true})}}
window.onhashchange=display;window.onpagehide=halt;history.scrollRestoration='manual';if(!location.hash)history.replaceState(null,'','#home');render()
dlg.onclick=e=>{if(e.target.closest('a'))dlg.close()};document.addEventListener('keydown',e=>{if(e.key==='Escape')$('nav')?.classList.remove('open')});