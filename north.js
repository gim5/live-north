const profile=(()=>{try{return sessionStorage.northReader||''}catch{return ''}})(),scope='sever.'+(profile?'child.'+profile+'.':'');
const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function data(k,f={}){try{return JSON.parse(get(k))??f}catch{return f}}
function profiles(){
 modal('<h2>Чей дневник?</h2><p>Сейчас открыт '+(profile?'дневник «'+safe(profile)+'»':'общий дневник')+'. На школьном компьютере выбери свой код без фамилии. Запомни его и выйди после занятия. Записи хранятся в этом браузере без пароля.</p><form id="readerForm"><input required placeholder="Например, Сова17" maxlength="24" aria-label="Код читателя"><button class="jade">Открыть</button></form><button id="leave">Выйти в общий дневник</button><p role="status"></p>');
 function change(v){try{sessionStorage.northReader=v;location.replace(location.href.split('#')[0]+'#book');location.reload()}catch{$('dialog [role=status]').textContent='Хранилище недоступно'}}
 $('#readerForm').onsubmit=e=>{e.preventDefault();let v=e.target.elements[0].value.trim().toLowerCase();if(/^[а-яёa-z0-9_-]{2,24}$/i.test(v))change(v);else $('dialog [role=status]').textContent='Введи от 2 до 24 букв или цифр без пробелов.'};
 $('#leave').onclick=()=>change('')
}
function resumeLink(){let h=get('film');return h&&/^(watch|story\/[12])\/\d+\/\d+$/.test(h)?'<a class="jade" href="#'+h+'">Продолжить просмотр главы '+(h.startsWith('watch')?1:1+Number(h.split('/')[1]))+'</a>':''}
function returnLook(i){let h=get('return'+i);return /^look\/[12]\/\d+(\/film\/\d+)?(\/place\/\d+)?$/.test(h)?h:'look/'+i+'/0'}
function sayText(s){if(!window.speechSynthesis)return modal('<h2>Голос недоступен</h2><p>'+safe(s)+'</p>');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='ru-RU';chooseReader(u);u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))modal('<h2>Не удалось включить голос</h2><p>'+safe(s)+'</p>')};speechSynthesis.speak(u)}
function soundOff(){if(ambient){audio.suspend();ambient=false}}


function poem(e){return (e.words||[]).filter(s=>s?.trim()).join('\n')}
function journalCreation(n,e){
 let sea=n===8,leaf=$('.leftleaf');leaf.classList.add('created');let link=$('.listenrow a');link.href='#try/'+(n-7);link.textContent=sea?'К строкам':'К варежке';
 discoveries(n-7,e);let content=sea?poem(e):e.wish;
 if(!sea){leaf.querySelector('figure').insertAdjacentHTML('beforeend',gift(e));leaf.querySelector('h2').textContent=e.toWhom||'Мой подарок'}
 if(content){leaf.querySelector('p').textContent=content;leaf.querySelector('p').style.whiteSpace='pre-line';$('#listenNote').textContent='Послушать';$('#listenNote').onclick=()=>sayText(content)}else $('#listenNote').remove();
}
function sheet(i,e){
 let sea=i===1;
 return '<div class="paper '+(sea?'poetry':'winterCard')+'"><div class="vignette"><img alt="" src="'+photo(sea?12:'te15')+'">'+(sea?'':gift(e))+'</div><div class="letter"><small>'+(sea?'Дышать вместе с Землёй':'Тепло в подарок')+'</small><h2>'+safe(sea?'Моя тундра':e.toWhom||'Для тебя')+'</h2><p>'+safe((sea?poem(e):e.wish)||(sea?'Здесь появятся твои строки…':'Напиши своё пожелание…'))+'</p></div></div>'
}
function exercise(i){
 soundOff();let sea=i===1,id=7+i,e=fieldbook.entry(id),v=location.hash.split('/')[2],k=sea?Number(v??e.current??0):0;
 if(!voices[k])k=0;e.words??=[];e.knit??=0;e.color??=0;e.pattern??=0;e.choice??=0;
 document.title=units[i].task+' | Живой Север';
 main.innerHTML='<section class="north">'+toolbar('Главы','<a href="#atelier">Мой дневник</a>')+'<div class="atelier"><div id="preview"></div><article><small>Глава '+(i+1)+'</small><h1>'+units[i].task+'</h1><div id="work"></div><div class="controls"><button id="ready" class="jade">'+(sea?'Сохранить миниатюру':'Вручить подарок')+'</button><button id="speak" class="soft">Послушать</button></div><div id="saved" role="status"></div><div class="footNav"><a href="#'+returnLook(i)+'">К рисунку</a><a href="#journal/'+id+'/try/'+i+'">К записи →</a></div></article></div></section>';
 const work=$('#work'),msg=$('#saved');
 function refresh(){ $('#preview').innerHTML=sheet(i,e);if(!sea)$('#preview .gift').style.clipPath='inset('+Math.max(0,64-e.knit*16)+'% 0 0)';$('#speak').disabled=!(sea?poem(e):e.wish?.trim())}
 function persist(){msg.textContent=fieldbook.keep(id)?'Черновик сохранён':'Не хватает места. Распечатай работу.';refresh()}
 if(sea){
 work.innerHTML='<p>Дай голос каждому из четырёх образов. Напиши целую строку своими словами или возьми начало из подсказки.</p><div class="controls">'+voices.map((a,n)=>'<button class="soft object" data-n="'+n+'">'+a[0]+'</button>').join('')+'</div><p id="quote"></p><label for="phrase"></label><textarea rows="3" maxlength="96" id="phrase"></textarea><div class="footNav"><button id="startLine">Взять начало</button><button id="advance">Следующая строка →</button></div>';
 let input=$('#phrase');
 function select(n){k=e.current=n;history.replaceState(null,'','#try/1/'+n);all('.object').forEach((a,j)=>{a.setAttribute('aria-pressed',j===n);a.textContent=voices[j][0]+(e.words[j]?.trim()?' ✓':'')});$('#quote').innerHTML=voices[n][1]+' <a href="#read/1/'+episodes[1][n][6]+'/craft/'+n+'">В сказке</a>';$('#work label').textContent=voices[n][2];input.value=e.words[n]||'';input.placeholder=voices[n][3];$('#startLine').disabled=!!input.value;fieldbook.keep(id)}
 all('.object').forEach((a,n)=>a.onclick=()=>select(n));select(k);
 input.oninput=()=>{e.words[k]=input.value;$('#startLine').disabled=!!input.value;all('.object')[k].textContent=voices[k][0]+(input.value.trim()?' ✓':'');persist()};
 $('#startLine').onclick=()=>{input.value=voices[k][3].slice(0,-1)+' ';input.oninput();input.focus()};
 $('#advance').onclick=()=>{select((k+1)%4);input.focus()}
 }else{
 const buttons=(arr,cls)=>'<div class="controls">'+arr.map((t,n)=>'<button class="soft '+cls+'" aria-label="'+t+'" '+(cls==='ball'?'style="--yarn:'+threadColors[n]+'"':'')+'>'+t+'</button>').join('')+'</div>';
 work.innerHTML='<label for="toWhom">Кому ты подаришь тепло?</label><input id="toWhom" maxlength="32" placeholder="Например, бабушке"><details id="compare"><summary>Как объясняют тепло гномы и Тэ?</summary>'+buttons(['Гномы','Тэ'],'version')+'<p id="idea"></p><label for="thought">Чем отличаются их объяснения?</label><textarea rows="2" maxlength="180" id="thought"></textarea></details><label>Выбери клубок и узор</label>'+buttons(['Рябина','Хвоя','Море','Вереск'],'ball')+buttons(['Волны','Снежинка','Сердце'],'motif')+'<label id="count"></label><div class="loops">'+Array.from({length:4},(_,j)=>'<button aria-label="Петля '+(j+1)+'"></button>').join('')+'</div><label for="wish">Что ты хочешь пожелать?</label><textarea rows="2" maxlength="96" id="wish" placeholder="Пусть тебе…"></textarea>';
 for(const name of ['wish','toWhom','thought']){let el=$('#'+name);el.value=e[name]||'';el.oninput=()=>{e[name]=el.value;persist()}}
 $('#compare').open=v!==undefined||!e.thought;
 function sync(){
 $('#idea').innerHTML=(e.choice?'Тэ думает о том, кто наденет варежки.':'Гномы представляют, будто в пряже спрятаны лучи солнца.')+' <a href="#read/2/'+(7+e.choice)+'/craft/'+(1+e.choice)+'">В сказке</a>';
 for(const [cls,key] of [['version','choice'],['ball','color'],['motif','pattern']])all('.'+cls).forEach((a,n)=>{a.setAttribute('aria-pressed',e[key]===n);a.onclick=()=>{e[key]=n;sync();persist()}});
 $('#count').textContent=e.knit===4?'Варежка готова!':'Проведи нить по петлям слева направо или нажимай по очереди';
 all('.loops button').forEach((a,n)=>{a.classList.toggle('stitched',n<e.knit);a.setAttribute('aria-pressed',n<e.knit);a.textContent=n<e.knit?'✓':n+1;a.onclick=()=>{if(n===e.knit){e.knit++;sync();persist()}else if(n>e.knit)msg.textContent='Сначала петля '+(e.knit+1)}})
 }
 const loops=$('.loops');loops.onpointerdown=a=>{loops.setPointerCapture(a.pointerId);a.target.closest('button')?.click()};loops.onpointermove=a=>{if(loops.hasPointerCapture(a.pointerId))document.elementFromPoint(a.clientX,a.clientY)?.closest('.loops button')?.click()};sync()
 }
 refresh();$('#speak').onclick=()=>sayText(sea?poem(e):e.wish);
 $('#ready').onclick=()=>{
 if(sea){let n=voices.findIndex((a,n)=>!e.words[n]?.trim()||e.words[n].trim()===a[3].slice(0,-1));if(n>=0){all('.object')[n].click();msg.textContent='Дополни строку «'+voices[n][0]+'».';$('#phrase').focus();return}}
 else if(!e.toWhom?.trim()||!e.wish?.trim()||e.knit!==4){msg.textContent='Укажи адресата, свяжи четыре петли и добавь пожелание.';return}
 const works=data('works',[]),item={i,date:new Date().toLocaleDateString('ru-RU'),e:{words:e.words,wish:e.wish,toWhom:e.toWhom,color:e.color,pattern:e.pattern,thought:e.thought,choice:e.choice,knit:e.knit}};
 works.push(item);if(!save('works',JSON.stringify(works))){msg.textContent='Не удалось сохранить. Освободи место в браузере.';return}location.hash='card/'+(works.length-1)
 }
}
function card(index){
 const item=data('works',[])[index];if(!item)return album();const {i,e}=item;
 document.title=i===1?'Моя тундра':'Тепло в подарок';
 main.innerHTML='<section class="north">'+toolbar('Главы','<a href="#atelier">Мой дневник</a>')+'<div class="single">'+journalCinema()+'<h1>'+(i===1?'Твоя миниатюра':'Подарок готов!')+'</h1>'+sheet(i,e)+'<div class="controls"><button id="speak" class="soft">Послушать</button><button class="jade" onclick="window.print()">Печать / PDF</button><button id="edit" class="soft">Изменить копию</button><button id="another" class="soft">'+(i===1?'Новая миниатюра':'Ещё подарок')+'</button><a class="soft" href="#journal/'+(i+7)+'/book">В дневник</a></div></div></section>';
 $('#speak').onclick=()=>sayText(i===1?poem(e):e.wish);
 function start(empty){let a=fieldbook.entry(i+7);Object.assign(a,empty?{words:[],wish:'',toWhom:'',color:0,pattern:0,thought:'',choice:0,knit:0,current:0}:e);fieldbook.keep(i+7);location.hash='try/'+i}
 for(let key of ['edit','another'])$('#'+key).onclick=()=>{modal('<h2>Заменить черновик?</h2><p>Все готовые работы останутся в галерее. Текущий черновик в мастерской будет заменён.</p><button class="jade" id="confirmDraft">Продолжить</button>');$('#confirmDraft').onclick=()=>start(key==='another')}
}
function album(){
 soundOff();let works=data('works',[]),entries=Array.from({length:10},(_,i)=>fieldbook.entry(i)),names=['Избушка Тэ','Дорога ручья','Между сопками','Каднярк','Олень Антэ','Выше леса','Путь капли','Ягель','Моя тундра','Варежка в подарок'];
 document.title='Мой дневник | Живой Север';
 main.innerHTML='<section class="north">'+toolbar('Главы','<a href="#journal/0/book">Дневник</a>')+'<div class="single album">'+journalCinema()+'<div class="lineTitle"><h1>Мой дневник</h1><button class="soft" onclick="profiles()">'+safe(profile||'Сменить читателя')+'</button></div><div class="controls"><button class="jade" onclick="window.print()">Печать / PDF</button><button class="soft" id="exportLog">Скачать записи</button><a class="soft" href="#try/1">Моя тундра</a><a class="soft" href="#try/2">Варежка</a></div><h2>Мои работы</h2><div class="gridPages">'+works.map(({i,e,date},n)=>'<a href="#card/'+n+'">'+sheet(i,e)+'<small>'+date+'</small></a>').reverse().join('')+'</div><h2>Листы дневника</h2><div class="gridPages">'+entries.map((e,n)=>'<a class="entry" href="#journal/'+n+'/atelier"><h3>'+names[n]+'</h3>'+(e.spot||e.trace?'<div class="mapShot"><img alt="" src="'+photo(['frame5','frame2','frame11'][n])+'">'+(e.trace?'<img class="trace" alt="Мой путь" src="'+e.trace+'">':'')+'</div>':'')+(e.lines?.length?'<canvas width="840" height="420" data-page="'+n+'"></canvas>':'')+'<p>'+safe([e.note,poem(e),e.toWhom,e.wish,e.thought].filter(Boolean).join('\n')||(e.visited?'Открыто':'Добавить запись'))+'</p></a>').join('')+'</div></div></section>';
 const source=location.hash.slice('#atelier/'.length);
 if(/^journal\/\d+\/[a-z0-9/]+$/.test(source)){
 const a=$('.north .bar a');a.href='#'+source;a.innerHTML=ic('back')+'К записи';a.ariaLabel='К записи'
 }
 all('.mapShot').forEach(el=>{let e=entries[all('.entry').indexOf(el.parentElement)];if(e.spot)fieldbook.drawMark(el,e.spot)});
 all('[data-page]').forEach(c=>{let g=c.getContext('2d');g.lineWidth=7;g.lineCap='round';for(let s of entries[c.dataset.page].lines){g.strokeStyle=['#234442','#3d699e','#b6492d','#c38819','#714569'][s[0]];g.beginPath();g.moveTo(s[1],s[2]);g.lineTo(s[1]+.1,s[2]);for(let k=3;k<s.length;k+=2)g.lineTo(s[k],s[k+1]);g.stroke()}});
 $('#exportLog').onclick=()=>{let a=document.createElement('a');a.download='Sever-diary.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,works,entries,chapters:[data('path1'),data('path2')]},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
}
function lexicon(){
 const list=[['чāдь','вода','frame2','Какой ты представляешь воду из ручья?'],['мэрр','море','te0','Какое море увидела Тэ, когда очнулась?'],['яввр','озеро','frame4','Куда Антэ привёз Тэ?'],['вузий','ручей','te2','С чем Тэ сравнивает ручьи в тундре?']];
 main.innerHTML='<section class="north">'+toolbar('Главы','<a href="#language">К языку</a>')+'<div class="single"><h1>Словарик воды</h1><p>На Кольском полуострове звучат разные саамские языки. Здесь собраны слова кильдинского саамского языка. Выбери рисунок, чтобы услышать русскую подсказку.</p><div class="gridPages">'+list.map(([s,t,p,q])=>'<button class="entry"><img src="'+photo(p)+'" alt="'+t+'"><b>'+s+'</b><span>'+t+'</span><small>'+q+'</small></button>').join('')+'</div><p>В начале сказки у одного полуострова несколько имён. Найди название Каднярк. Как называет полуостров рассказчик сегодня?</p><div class="controls"><a class="jade" href="#read/0/0">Открыть начало</a><a class="soft" href="#language">Послушать саамскую речь</a><a class="soft" target="_blank" rel="noopener" href="https://sciphilology.ru/d/philology_no_6_6_november.pdf#page=72">Источник слов</a></div></div></section>';
 all('.entry').forEach((b,n)=>b.onclick=()=>sayText(list[n][1]+'. '+list[n][3]))
}

function journalCinema(){
 const saved=get('film');
 const resume=/^(?:watch|story\/[12])\/\d+\/\d+$/.test(saved||'');
 const chapter=resume?(saved.startsWith('watch')?1:1+Number(saved.split('/')[1])):0;
 const link=resume?'<a class="filmResume" href="#'+saved+'">'+ic('play')+'Продолжить главу '+chapter+'</a>':'';
 return '<nav class="cinemaLinks" aria-label="Просмотр сказки">'+link+'<button type="button" class="filmChoose" onclick="filmList()">'+ic(resume?'menu':'play')+'Смотреть главы</button></nav>'
}
function journalHeader(back){
 const origin=/^(watch|story)/.test(back)?'К фильму':back==='atelier'?'Мой дневник':back.startsWith('look')?'К рисунку':back.startsWith('wild')?'К открытию':back.startsWith('try')?'В мастерскую':back.startsWith('explore')?'В долину':back==='book'?'К книге':back==='valley'?'К путешествию':back==='home'?'На главную':back==='library'?'К полке':back==='nature'?'К природе':'Назад';
 return '<div class="loghead"><a href="#'+back+'">'+ic('back')+origin+'</a>'+journalCinema()+'<a class="albumGo" href="#atelier">Мой дневник</a><button id="indexNote" aria-label="Страницы дневника">'+ic('menu')+'<span>Страницы</span></button></div>'
}
const rivers={
frame6:'M406 160L720 158V341L452 322L432 307L415 260ZM144 170L234 166L224 199L183 191ZM85 209L238 203L230 258L162 240L63 245ZM455 334L576 344L543 361L436 355Z',
frame11:'M302 166L490 167L517 234L414 231L380 225L368 206L306 198ZM373 263L414 249L399 276L314 293L341 306L266 344L193 337L284 325L312 307L300 290L391 271Z',
frame7:'M1 1H719V189L405 343L57 284L0 308Z',
frame8:'M649 167L715 168V241L597 201L696 193Z',
frame0:'M645 65L720 65V311L605 291L669 271L696 244L565 207L455 205L668 173L521 163L646 143L538 116L654 95Z',
te3:'M514 133L716 128V149L580 164L542 162ZM587 193L710 186V225L615 216Z',
te1:'M63 101L216 91L180 103L76 109Z',
frame14:'M508 132L678 130L635 157L540 157Z',
frame13:'M452 138L682 142L662 178L532 172Z',
 frame2:'M430 40L501 28L460 53L576 72L560 94L373 75ZM305 115L665 103L609 133Q533 75 405 146L312 138ZM313 143Q422 144 582 156L551 211L250 188L371 178ZM168 219L280 185L692 237L720 267V331Q621 241 463 304L430 358L242 348L210 300L362 287L401 260Q240 195 173 250Z M243 360L720 342V405H212Z M368 303L473 316L409 326Z',
 12:'M153 90L658 88L470 115L270 136L213 131ZM278 141L475 141L385 157ZM374 192L398 194L328 220L423 246L376 283L314 318L349 322L271 328L180 349L211 318L272 308L294 293L278 285L355 276L390 247L285 218L381 201ZM264 340L296 347L349 341L325 357L383 356L341 377L350 405H233L245 387L318 374L267 367Z',
 frame4:'M442 165L715 168V195L601 201L514 191L441 176ZM591 215L541 222L583 234L553 249L451 264L545 292L422 312L393 340L568 367L522 395L443 375L434 348L351 327L473 293L415 260L560 236L525 222Z',
 frame16:'M101 0H636L645 151L623 405H58L84 141ZM250 163C251 78 450 79 458 162C463 264 252 245 250 163Z',
 te0:'M323 173H714V185L651 197L720 208V310L678 263L594 276L551 253L516 252L470 229L437 230L404 212L330 211ZM665 318L720 333V347L637 346Z',
 te2:'M485 94L585 74L695 34L617 89L547 110L479 123ZM486 122L632 131L720 133V206L607 175L526 163L489 149ZM546 177L612 199L718 203V227L657 236L576 239ZM505 239L587 222L556 265L715 247V268L534 294ZM409 319L491 300L508 338L539 335L521 307L542 306L558 337L551 289L689 281L653 330L720 353V405H593Q518 341 431 395L355 393L405 364L470 356L459 330L406 327Z'
};
let riverBrush;
function makeRiver(){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
 shader(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0.,1.);}');
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;uniform sampler2D art,region;uniform float clock,rock,stillSea;
 void main(){
 float wet=texture2D(region,uv).a;if(wet<.005)discard;
 vec2 p=uv*vec2(720.,405.);
 vec2 r=p-vec2(356.,165.);
 float around=rock*exp(-abs(length(r*vec2(.8,1.))-78.)*.019);
 float sea=max(stillSea,step(p.y,154.)*step(.5,stillSea*3.));
 float t=clock*(1.-.6*sea);
 float depth=.5+.65*uv.y;
 float s=p.y+around*35.*sin(atan(r.x,r.y)*2.)+.07*p.x;
 float u=p.x+around*r.y*sign(r.x)*.5;
 float a=s*.29+1.6*sin(.049*u+.032*s-.83*t)-4.5*t;
 float b=s*.55-.087*u+.6*sin(.071*u+.07*s-1.6*t)-5.8*t;
 float c=.87*s+.19*u-7.6*t+1.4*cos(.103*u-.04*s+t);
 vec2 grad=vec2(.32*sin(a)+.21*cos(c)-.27*cos(b),.66*cos(a)+.38*cos(b)+.21*cos(c));
 vec3 normal=normalize(vec3(grad*.57,1.));
 vec3 light=normalize(vec3(-.25,.44,1.));
 float glint=pow(max(0.,dot(normal,light)),21.);
 vec2 bend=grad*vec2(2.4,1.85)*depth*wet*(1.-.41*sea);
 vec3 col=texture2D(art,uv+bend/vec2(720.,405.)).rgb;
 col*=1.+.117*grad.y;col+=vec3(1.,.94,.76)*(.08+.17*col.r)*glint;
 gl_FragColor=vec4(col*wet,wet);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const loc=n=>gl.getUniformLocation(program,n),clock=loc('clock');
 const textures=['art','region'].map((name,i)=>{gl.uniform1i(loc(name),i);return gl.createTexture()});
 function send(index,img){gl.activeTexture(gl.TEXTURE0+index);gl.bindTexture(gl.TEXTURE_2D,textures[index]);
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}
 let last;
 return function(im,id,t){
 if(id!==last){canvas.width=Math.min(im.naturalWidth,1600);canvas.height=Math.round(canvas.width*9/16);gl.viewport(0,0,canvas.width,canvas.height);
 const m=document.createElement('canvas');m.width=720;m.height=405;let g=m.getContext('2d');g.filter='blur(2px)';g.fill(new Path2D(rivers[id]),'evenodd');
 send(0,im);send(1,m);gl.uniform1f(loc('rock'),+(id==='frame16'));gl.uniform1f(loc('stillSea'),['te0','te1','te3','frame0','frame6','frame7','frame8','frame11','frame13','frame14'].includes(id)?1:id==12?.2:0);last=id}
 gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(clock,t);gl.drawArrays(gl.TRIANGLES,0,3);return canvas
 }
}
// Local files can deny WebGL texture access. Double-buffer the current on those browsers.
function waterLayer(im,id,t){
 if(!rivers[id])return;
 if(riverBrush===undefined){try{riverBrush=makeRiver()}catch{riverBrush=null}}
 if(riverBrush){try{return riverBrush(im,id,t)}catch{riverBrush=null}}
 const layer=waterLayer.buffer??=document.createElement('canvas');
 if(layer.width!==1440){layer.width=1440;layer.height=810}
 const g=layer.getContext('2d');g.clearRect(0,0,1440,810);g.save();g.scale(2,2);g.clip(new Path2D(rivers[id]),'evenodd');
 for(let y=0;y<405;y+=1){const s=Math.sin(.21*y-3*t),v=Math.sin(.46*y-5*t);
 g.drawImage(im,0,Math.max(0,y-s*.95-v*.41)*im.naturalHeight/405,im.naturalWidth,im.naturalHeight/405,s*.82,y,720,1)}
 g.restore();return layer
}
function currentOn(im,id){
 if((!rivers[id]&&!lanterns[id])||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=document.createElement('canvas');layer.width=1440;layer.height=810;layer.className='currentSurface';layer.ariaHidden='true';im.after(layer);
 const g=layer.getContext('2d');let raf,last=0;
 function align(){const s=getComputedStyle(im);Object.assign(layer.style,{position:'absolute',inset:'auto',left:im.offsetLeft+'px',top:im.offsetTop+'px',width:im.offsetWidth+'px',height:im.offsetHeight+'px',pointerEvents:'none',objectFit:s.objectFit,objectPosition:s.objectPosition,transform:s.transform})}
 const ro=new ResizeObserver(align);ro.observe(im);align();
 function tick(t){if(!im.isConnected){finish();return}raf=requestAnimationFrame(tick);if(t-last<41||!im.complete||!im.naturalWidth)return;last=t;g.clearRect(0,0,1440,810);if(rivers[id])g.drawImage(waterLayer(im,id,t/1000),0,0,1440,810);else firelight(g,id,t/1000,1440,810)}
 function finish(){cancelAnimationFrame(raf);ro.disconnect();layer.remove()}
 raf=requestAnimationFrame(tick);return finish
}

const lanterns={
 '8':[371,222,1],te4:[38,182,.95],te5:[465,143,.62],te8:[545,227,.95],te11:[526,201,1.3],te12:[43,154,.74],te13:[79,232,1.35],te15:[329,280,.9],cabin:[98,185,1.5],te14:[225,302,1],te10:[400,243,1]
};
function firelight(g,id,t,w,h){
 const lamp=lanterns[id];if(!lamp)return;
 g.save();g.scale(w/720,h/405);g.translate(lamp[0],lamp[1]);g.scale(lamp[2],lamp[2]);g.globalCompositeOperation='screen';
 const a=.5+.2*Math.sin(3*t)+.18*Math.sin(t*5.7)+.12*Math.cos(9*t);
 let grad=g.createRadialGradient(0,0,1,0,0,74+a*26);grad.addColorStop(0,'#ffecaf');grad.addColorStop(.28,'#ffb239ad');grad.addColorStop(1,'#ff8b1000');g.globalAlpha=.16+a*.29;g.fillStyle=grad;g.fillRect(-102,-102,204,204);
 if(id==8){g.globalAlpha=.59;g.fillStyle='#ffebb3';g.beginPath();g.moveTo(-2,8);g.quadraticCurveTo(-6,3,Math.sin(t*6)*2,-7-a*7);g.quadraticCurveTo(7,7,-2,8);g.fill()}
 g.restore()
}

function chooseReader(u){const voices=speechSynthesis.getVoices().filter(v=>/^ru\b/i.test(v.lang));const choice=voices.find(v=>/natural|neural|premium|enhanced/i.test(v.name)&&v.localService)||voices.find(v=>v.default)||voices.find(v=>v.localService);if(choice)u.voice=choice;u.rate=.94}
