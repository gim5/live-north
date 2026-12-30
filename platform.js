const libraryBooks=new Map();
function registerBook(book){
 if(!/^[a-z][a-z0-9-]*$/.test(book.id)||libraryBooks.has(book.id)||!book.title||!book.chapters?.length)throw Error('Проверь код и название книги');
 book.chapters.forEach(([title,ps],i)=>{
 if(!title||!Array.isArray(ps)||!ps.length||!ps.every(p=>typeof p==='string'))throw Error('Ошибка главы '+i);
 const task=book.tasks?.[i];
 if(task&&(!task.question||![...task.refs,...(task.places||[])].every(k=>ps[k])))throw Error('Ошибка ссылок '+i)
 });
 libraryBooks.set(book.id,book)
}
function route(id,i,view='read',p=0){
 return '#books/'+id+'/'+i+'/'+view+'/'+p
}
function bookRoute(){
 const [,id,num,view,at]=location.hash.split('/');
 const b=libraryBooks.get(id),i=Number(num),p=Number(at||0);
 if(!b||!Number.isInteger(i)||!b.chapters[i]||!Number.isInteger(p)||p<0||!b.chapters[i][1][p])return go('library');
 const [title,ps]=b.chapters[i],task=b.tasks?.[i];
 if(id==='teranate'&&view!=='finish'){
 const dest={read:'read/'+i+'/'+p,explore:i?'look/'+i+'/'+p:'explore/'+p,watch:i?'story/'+i+'/'+p:'watch/'+[0,2,2,4,6,8,8,9,10,11,11][p]};
 if(!Object.hasOwn(dest,view)||(view!=='read'&&!task?.places))return go('library');
 history.replaceState(null,'','#'+dest[view]);return render()
 }
 soundOff();document.title=title+' | '+b.title;
 const chapter=(n)=>route(id,n),key='answer.'+id+'.'+i;
 const next=id==='teranate'&&!chapterExplored(i)?'<a href="#'+(i?'look/'+i+'/':'explore/')+p+'">Исследовать '+['долину','берег','избушку'][i]+' →</a>':b.chapters[i+1]?'<a href="'+chapter(i+1)+'">Дальше →</a>':'';
 if(view==='finish'&&task){
 main.innerHTML='<section class="studyPage"><article><a href="'+route(id,i,'read',p)+'">← К тексту</a><h1>'+safe(title)+'</h1><h2>'+safe(task.question)+'</h2><details><summary>Найти подсказку в сказке</summary>'+task.refs.map(k=>'<blockquote>§ '+(k+1)+'. '+safe(ps[k])+'</blockquote>').join('')+'</details><label>Мой ответ<textarea maxlength="1400" rows="5"></textarea></label><p role="status"></p><details><summary>Проверить себя</summary><p>'+safe(task.check)+'</p></details><footer><a href="#atelier">Мой дневник</a>'+next+'</footer></article></section>';
 const t=$('.studyPage textarea');t.value=get(key)||'';t.oninput=()=>$('.studyPage [role=status]').textContent=save(key,t.value)?'Сохранено в дневнике':'Не удалось сохранить. Скопируй ответ.';return
 }
 if(view!=='read')return go('library');
 main.innerHTML='<section class="studyPage"><article><a href="#library">← Библиотека</a><h1>'+safe(title)+'</h1>'+ps.map((s,k)=>'<p id="part'+k+'">'+safe(s)+'</p>').join('')+'<footer>'+(i?'<a href="'+chapter(i-1)+'">Назад</a>':'')+(task?'<a href="'+route(id,i,'finish',p)+'">Подвести итог</a>':'')+next+'</footer></article></section>';
 const box=$('.studyPage');$('#part'+p).scrollIntoView();const remember=()=>save('page.'+id,i+'/'+Math.max(0,ps.findLastIndex((_,k)=>$('#part'+k).getBoundingClientRect().top<innerHeight*.4)));box.onscroll=remember;save('page.'+id,i+'/'+p)
}
function studyLinks(){
 const list=document.createElement('section');list.className='responses';
 list.innerHTML='<h2>После чтения</h2>';
 for(const b of libraryBooks.values())b.tasks?.forEach((task,i)=>{
 if(!task)return;
 const a=document.createElement('a');a.href=route(b.id,i,'finish',b.chapters[i][1].length-1);a.textContent=b.chapters[i][0]+' · '+(get('answer.'+b.id+'.'+i)||'Ответить');list.append(a)
 });
 $('.album .controls').after(list)
}
function transfer(){
 const keys=['mark','size','film','works','path1','path2','return1','return2',...Array.from({length:10},(_,i)=>'journal.teranate.1.'+i)];
 for(const b of libraryBooks.values()){keys.push('page.'+b.id);b.chapters.forEach((_,i)=>keys.push('answer.'+b.id+'.'+i))}
 const btn=$('#exportLog');btn.textContent='Скачать прогресс';
 btn.onclick=()=>{
 const values=Object.fromEntries(keys.filter(k=>get(k)!=null).map(k=>[k,get(k)]));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'north',version:2,values})],{type:'application/json'}));a.download='Sever-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 btn.insertAdjacentHTML('afterend','<button class="soft" id="restore">Восстановить прогресс</button>');
 $('#restore').onclick=()=>{
 modal('<h2>Восстановить прогресс</h2><p>Создадим отдельный дневник. Запомни его новый код.</p><form id="restoreForm"><input required type="file" accept=".json"><input required placeholder="Новый код читателя" maxlength="24"><button class="jade">Открыть копию</button><p role="status"></p></form>');
 $('#restoreForm').onsubmit=async ev=>{
 ev.preventDefault();const f=ev.target,[file,name,submit]=f.elements,code=name.value.trim().toLowerCase(),prefix='sever.child.'+code+'.',written=[];
 const fail=()=>{throw Error('Проверь файл прогресса и версию книги.')};
 submit.disabled=true;
 try{
 if(!/^[а-яёa-z0-9_-]{2,24}$/.test(code)||code===profile||Object.keys(localStorage).some(k=>k.startsWith(prefix)))throw Error('Выбери новый код из 2–24 букв или цифр.');
 if(file.files[0].size>8000000)fail();
 const doc=JSON.parse(await file.files[0].text());
 if(doc.version===1&&doc.entries?.length===10){
 doc.values={works:JSON.stringify(doc.works)};doc.entries.forEach((e,i)=>doc.values['journal.teranate.1.'+i]=JSON.stringify(e));doc.chapters?.forEach((e,i)=>doc.values['path'+(i+1)]=JSON.stringify(e))
 }else if(doc.format!=='north'||doc.version!==2)fail();
 const entries=Object.entries(doc.values);if(!entries.length)fail();
 function validate(o,depth=0){
 if(depth>12)fail();
 if(o&&typeof o==='object')for(const [k,v] of Object.entries(o)){
 if(['__proto__','constructor','prototype'].includes(k)||!/^[-\w]+$/.test(k))fail();
 if(typeof v==='string'&&k!=='trace'&&v.length>15000)fail();
 if(['note','result','wish','toWhom','thought','date'].includes(k)&&typeof v!=='string')fail();
 if(k==='words'&&(!Array.isArray(v)||v.some(s=>s!=null&&typeof s!=='string')))fail();
 if(k==='trace'&&!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v))fail();
 if(['color','pattern','current','choice'].includes(k)&&!Number.isInteger(v))fail();
 validate(v,depth+1)
 }}
 for(const [k,v] of entries){
 if(!keys.includes(k)||typeof v!=='string')fail();
 if(k.startsWith('answer.'))continue;
 if(k==='size'){if(!/^(1[7-9]|2\d|3[0-4])$/.test(v))fail();continue}
 if(k==='mark'||k.startsWith('page.')){const [i,j]=v.split('/');if(!/^\d+\/\d+$/.test(v)||!(k==='mark'?chapters:libraryBooks.get(k.slice(5)).chapters)[i]?.[1]?.[j])fail();continue}
 if(k==='film'||k.startsWith('return')){if(v&&!/^(watch|story\/[12]|look\/[12])\/\d+(\/film)?(\/(?:end|\d+))?(\/place\/\d+)?$/.test(v))fail();continue}
 const o=JSON.parse(v);if(!o||typeof o!=='object')fail();validate(o);
 if(k.startsWith('journal.')&&(Array.isArray(o)||o.discoveries&&typeof o.discoveries!=='object'))fail();
 if(k==='works'&&(!Array.isArray(o)||o.some(w=>![1,2].includes(w.i)||!w.e||!/^[\d./ -]+$/.test(w.date))))fail();
 if(k.startsWith('journal.')&&(!Array.isArray(o.lines)||o.lines.some(l=>!Array.isArray(l)||!l.every(Number.isFinite))||o.words&&!Array.isArray(o.words)))fail()
 }
 if(Object.keys(localStorage).some(k=>k.startsWith(prefix)))fail();
 for(const [k,v] of entries){localStorage.setItem(prefix+k,v);written.push(prefix+k)}
 sessionStorage.northReader=code;location.replace('#atelier');location.reload()
 }catch(err){written.forEach(k=>localStorage.removeItem(k));submit.disabled=false;f.querySelector('p').textContent=err.name==='Error'?err.message:'Не удалось открыть файл. Проверь формат и свободное место.'}
 }
 }
}

