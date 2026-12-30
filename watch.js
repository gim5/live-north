function watch(start,c=0){const initial=location.hash;
 const scenes=c?readings[c].map((v,i)=>({...v,title:labels[c][i]})):reel,last=scenes.length-1;
 const title=chapters[c][0];
 if(ambient){audio.suspend();ambient=false}
 document.title=title+' / Тэранатэ';
 const W=824,H=463.5,frames=[],a=new Audio(),low=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let frame=-1,ended=false,raf,old=0,sub=true,soundOn=true,env,bed,filter,vol,lastBeat=0,alive=true,wave=null,tag='',showUntil=0,now=0,hold=0;
 main.innerHTML='<section class="movie"><div class="filmhead"><a href="#book">'+ic('back')+'Тэранатэ</a><a class="trailFilm" href="#explore/film/0/0">'+ic('compass')+'Исследовать</a><details class="opts"><summary aria-label="Настройки">•••</summary><div><a href="#journal/0/book">Дневник</a><a id="readHere">'+ic('book')+'Читать</a></div></details></div><div class="screen"><canvas width="1920" height="1080" aria-label="Иллюстрация"></canvas><div class="subtitle"></div><button class="cue"></button><div class="gate"></div></div><div class="rail">'+scenes.map((v,i)=>'<button aria-label="'+(i+1)+'. '+v.title+'" title="'+v.title+'"></button>').join('')+'</div><div class="transport"><div class="travel"><button id="older" aria-label="Предыдущий кадр">'+ic('back')+'</button><button class="prime" id="run">Смотреть</button><button id="later" aria-label="Следующий кадр">'+ic('next')+'</button></div><span class="clock"></span><div class="movetools"><button id="voiceBtn">Голос</button><button id="fxBtn">Звуки</button><button id="cc">Текст</button><button id="fs">На весь экран</button></div></div></section>';
 const canvas=$('.screen canvas'),ctx=canvas.getContext('2d'),gate=$('.gate'),line=$('.subtitle'),cue=$('.cue'),run=$('#run'),rail=all('.rail button'),readerLink=$('#readHere');
 const root=$('.movie'),opts=$('.opts');
 const trip=$('.trailFilm');
 const logLink=opts.querySelector('a');
 logLink.onclick=()=>{const h=bookmark()||location.hash.slice(1);logLink.href='#journal/'+(c?c+7:0)+'/'+h};
 function bookmark(){if(!alive||frame<0||ended)return;let h=(c?'story/'+c:'watch')+'/'+frame+'/'+Math.round(a.currentTime*1000);save('film',h);return h}
let second=-1;a.ontimeupdate=()=>{if(!a.paused&&Math.floor(a.currentTime)!==second){second=Math.floor(a.currentTime);bookmark()}};
addEventListener('pagehide',bookmark);
if(c){trip.onclick=()=>{const h=bookmark()||'story/'+c+'/'+frame+'/0';history.replaceState(null,'','#'+h);trip.href='#look/'+c+'/'+frame+'/film/'+h.split('/').pop()};trip.innerHTML=ic('compass')+'Исследовать';trip.href='#look/'+c+'/'+start}
 else trip.onclick=()=>{
 const stamp=Math.round(a.currentTime*1000);
 trip.href='#explore/film/'+frame+'/'+stamp;
 history.replaceState(null,'','#watch/'+frame+'/'+stamp)
 };
 opts.lastChild.append($('.movetools'));
 ctx.scale(canvas.width/W,canvas.height/H);ctx.imageSmoothingQuality='high';
 function show(){root.classList.remove('quiet');clearTimeout(hold);if(!a.paused&&!opts.open)hold=setTimeout(()=>root.classList.add('quiet'),2900)}
 opts.ontoggle=show;root.onfocusin=show;root.onpointermove=show;root.onpointerdown=ev=>{if(!opts.contains(ev.target))opts.open=false;show()};root.onkeydown=show;
 const tips=c?{}:{1:'Коснись компаса'};
 function atmosphere(){
 if(env||!window.AudioContext)return;
 env=new AudioContext;let b=env.createBuffer(1,env.sampleRate*4,env.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 bed=env.createBufferSource();bed.buffer=b;bed.loop=true;filter=env.createBiquadFilter();filter.type='bandpass';filter.Q.value=.75;vol=env.createGain();vol.gain.value=0;bed.connect(filter).connect(vol).connect(env.destination);bed.start()
 }
 function noise(t){
 if(!env||env.state!='running')return;
 let brook=c?c===1&&[1,5,7].includes(frame):[2,3,4,5,11].includes(frame),v=soundOn&&!a.paused&&!(c===2&&frame>3);
 filter.frequency.value=brook?1250+130*Math.sin(t*7):350+110*Math.sin(t*1.1);vol.gain.setTargetAtTime(v?(brook?.013:.017)*(.82+.28*Math.sin(t*1.55)):0,env.currentTime,.075);
 if(!c&&v&&(frame===9||frame===10)&&t-lastBeat>.19){lastBeat=t;const osc=env.createOscillator(),gain=env.createGain(),p=env.currentTime;osc.frequency.setValueAtTime(142,p);osc.frequency.exponentialRampToValueAtTime(57,p+.08);gain.gain.setValueAtTime(.085,p);gain.gain.exponentialRampToValueAtTime(.0001,p+.1);osc.connect(gain).connect(env.destination);osc.start();osc.stop(p+.11)}
 }
 function play(){
 if(ended){load(0,false)}gate.innerHTML='';atmosphere();env?.resume();a.play().catch(e=>{if(alive&&e.name!=='AbortError')gate.innerHTML='<button class="prime">Продолжить</button>'})
 }
 function toggle(){a.paused?play():a.pause()}
 function load(i,autoplay){
 if(i<0||i>last)return;if(!c&&i===8)fieldbook.find(4);frame=i;ended=false;root.classList.remove('finished');
 for(let j=i;j<=Math.min(last,i+1);j++)if(!frames[j]){let im=frames[j]=new Image;im.src=photo(c?gallery[c][j]:'frame'+j)}
 if(c===2){
 const extra=({1:'te5',5:'te8',7:'te14',9:'cabin'})[i];
 if(extra&&!frames[extra]){frames[extra]=new Image;frames[extra].src=photo(extra)}
 }
 lastBeat=-1;wave=null;tag='';showUntil=0;gate.innerHTML='';a.pause();if(c){readerLink.href='#read/'+c+'/'+i;trip.href='#look/'+c+'/'+i;history.replaceState(null,'','#story/'+c+'/'+i)}
 let f='narration/'+(c?'c'+c+'_':'')+i+'.mp3';a.src=typeof resources==='undefined'?f:resources[f];a.playbackRate=1;line.textContent='';$('#older').disabled=!i;$('#later').disabled=i===last;$('.clock').textContent=(i+1)+' / '+scenes.length+'　'+scenes[i].title;
 canvas.setAttribute('aria-label',scenes[i].title);canvas.style.cursor=tips[i]?'pointer':'default';rail.forEach((b,k)=>{b.setAttribute('aria-current',i===k);b.style.setProperty('--done',k<i?'100%':'0%')});if(autoplay)play();else run.textContent='Смотреть'
 }
 function compass(){
 if(c||frame!==1)return;
 fieldbook.find(3);tag='Каднярк — так саамы называли Кольский полуостров в сказке';showUntil=now+5800;wave=[710,83,now]
 }
 canvas.onclick=e=>{let b=canvas.getBoundingClientRect();if(e.clientX>b.left+b.width*.66&&e.clientY<b.top+b.height*.48)compass()};
 cue.onclick=compass;
 function shine(x,y,r,alpha){let gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,251,181,'+alpha+')');gr.addColorStop(1,'#ffb73700');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,2*r,2*r)}
 function draw(ms){
 if(!alive)return;raf=requestAnimationFrame(draw);if(ms-old<32)return;old=now=ms;
 let im=frames[frame],t=a.currentTime,d=a.duration||1,v=scenes[frame],k=Math.max(0,v.times.findLastIndex(x=>x<=t)),f=Math.min(1,t/d);
 noise(t);rail[frame].style.setProperty('--done',100*f+'%');
 let para=[0,0,k? k>=2?2:1:1,2,3,3,4,4,k?6:5,k?7:6,8,k?10:9][frame];
 readerLink.href='#read/'+c+'/'+(c?frame:para);
 let str=gate.innerHTML?'':v.lines[k];if(line.textContent!==str)line.textContent=str;
 let tip=gate.innerHTML?'':ms<showUntil&&tag?tag:(tips[frame]||"");if(cue.textContent!==tip)cue.textContent=tip;
 let painting=c?gallery[c][frame]:'frame'+frame;if(c===2){let extra=({1:k>=1?'te5':null,5:k<1?'te8':null,7:k>=3?'te14':null,9:k>=1?'cabin':null})[frame];if(extra){if(!frames[extra]){frames[extra]=new Image;frames[extra].src=photo(extra)}if(frames[extra].naturalWidth){im=frames[extra];painting=extra}}}if(!im.naturalWidth){ctx.clearRect(0,0,W,H);return;}const ratio=Math.max(W/im.naturalWidth,H/im.naturalHeight),iw=im.naturalWidth*ratio,ih=im.naturalHeight*ratio;
 ctx.drawImage(im,(W-iw)/2,(H-ih)/2,iw,ih);if(canvas.dataset.f!==im.src.slice(-40)){canvas.dataset.f=im.src.slice(-40);$('.screen').style.setProperty('--pic','url("'+im.src+'")');if(!low&&frame>0)canvas.animate([{opacity:.55},{opacity:1}],{duration:500})}
 if(!low){const id=painting;if(lanterns[id])firelight(ctx,id,t,W,H);if(rivers[id])ctx.drawImage(waterLayer(im,id,t),(W-iw)/2,(H-ih)/2,iw,ih)}
 if(!c&&frame===1&&ms>=showUntil){let s=['Терский берег','Лапландский','Биармия','Лаппония','Каднярк','Кольский полуостров'][[0,3.35,7.26,9.05,12.15,15.92].filter(x=>x<=t).length-1];ctx.fillStyle='#ffedc9d9';ctx.fillRect(162,177,500,66);ctx.textAlign='center';ctx.font='34px Georgia';ctx.fillStyle='#503523';ctx.fillText(s,412,222)}
 if(wave){let [x,y,t0]=wave,u=(ms-t0)/1450;if(u>1)wave=null;else{shine(x,y,54,.9*(1-u));ctx.strokeStyle='rgba(255,245,188,'+(1-u)+')';ctx.lineWidth=2;for(let j=0;j<3;j++){let r=Math.max(0,u*166-j*24);ctx.beginPath();ctx.ellipse(x,y,r,r*.44,0,0,7);ctx.stroke()}}}
 }
 a.onerror=()=>{if(alive)gate.innerHTML='<h2>Не удалось включить звук</h2><a class="prime" href="'+readerLink.href+'">Читать</a>'};
 a.onplay=()=>{run.textContent='Пауза';show()};a.onpause=()=>{if(a.currentTime&&!a.ended)bookmark();show();run.textContent='Продолжить';noise(0)};
 a.onended=()=>{
 if(frame<last){load(frame+1,true);return}
 ended=true;save('film','');show();opts.open=false;
 const explore=c?'#look/'+c+'/'+frame+'/film/end':'#explore/film/11/end';
 root.classList.add('finished');
 gate.innerHTML='<div class="outro"><h2>'+safe(title)+'</h2><a class="prime" href="'+explore+'">'+ic('compass')+'Исследовать '+['долину','берег','избушку'][c]+'</a>'+((c===1?coastComplete():c||valleyProgress().every(Boolean))?nextChapter(c+1,true):'')+'<button class="replay">Смотреть ещё раз</button></div>';
 run.textContent='Сначала'
 };
 gate.onclick=e=>{if(e.target.closest('button'))play()};run.onclick=toggle;
 function seek(i){if(i>=0&&i<=last)load(i,!a.paused)}
 rail.forEach((b,k)=>b.onclick=()=>seek(k));$('#older').onclick=()=>seek(frame-1);$('#later').onclick=()=>seek(frame+1);
 for(let id of ['voiceBtn','fxBtn','cc'])$('#'+id).setAttribute('aria-pressed','true');
 $('#voiceBtn').onclick=e=>{a.muted=!a.muted;e.currentTarget.setAttribute('aria-pressed',!a.muted)};$('#cc').onclick=e=>{sub=!sub;line.classList.toggle('captionoff',!sub);e.currentTarget.setAttribute('aria-pressed',sub)};$('#fxBtn').onclick=e=>{soundOn=!soundOn;e.currentTarget.setAttribute('aria-pressed',soundOn)};
 function fullscreenText(){$('#fs').textContent=document.fullscreenElement?'Свернуть':'На весь экран'}
 document.addEventListener('fullscreenchange',fullscreenText);
 $('#fs').hidden=!document.fullscreenEnabled;$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('.movie').requestFullscreen();
 function keys(e){if(e.key==='Escape')opts.open=false;if(e.key==='ArrowRight')seek(frame+1);if(e.key==='ArrowLeft')seek(frame-1);if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}}
 document.addEventListener('keydown',keys);stop=()=>{if(!a.paused||a.currentTime)bookmark();removeEventListener('pagehide',bookmark);document.removeEventListener('fullscreenchange',fullscreenText);alive=false;clearTimeout(hold);cancelAnimationFrame(raf);a.onended=null;a.onpause=null;a.pause();env?.close();document.removeEventListener('keydown',keys)};
 load(start||0,false);
 const stamp=Number(initial.split('/')[c?3:2]);
 if(stamp>0){history.replaceState(null,"",initial);a.currentTime=stamp/1000;gate.innerHTML='<button class="prime">'+ic('play')+'Продолжить</button>'}else gate.innerHTML='<h2>'+title+'</h2><button class="prime">'+ic('play')+(start?'Продолжить':'Начать')+'</button>';draw(performance.now())
}
