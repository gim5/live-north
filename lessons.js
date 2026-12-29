const units={
1:{title:'Как дышит тундра?',img:12,alt:'Тэ смотрит на море у ручья, между камнями цветут травы',spots:[
[15,36,'Скалы',4,'На холодном камне растут мягкие травы. Какое неожиданное качество скал замечает Тэ?'],
[43,68,'Ручей',5,'Проследи путь воды к морю. С чем сравниваются ручьи в теле тундры?'],
[58,22,'Горизонт',7,'На рисунке море встречается с небом. А где Тэ чувствует ещё одну такую линию?'],
[41,13,'Солнце',0,'Что Тэ пытается вспомнить, глядя на закат?']],
task:'Оживи тундру'},
2:{title:'Секрет тёплых варежек',img:8,alt:'Тэ вяжет у фонаря. У окна ждут гномы',spots:[
[28,85,'Нитки',5,'Когда Тэ заготовила мотки? Что она делает, когда дни становятся короткими?'],
[75,44,'Гномы',7,'Посмотри, с каким интересом гномы заглядывают в окно. Что, по их мнению, Тэ прячет в сундучке?'],
[39,66,'Варежка',8,'Как объяснила бы Тэ, почему греет каждая петелька?'],
[85,13,'Ночное небо',1,'Почему Тэ грустно? Вспомни, что в эту пору происходит с солнцем.']],
task:'Варежка в подарок'}
};
function attachUnit(i,j){
 let u=units[i],wrap=$('.live-image');wrap.querySelector('img').alt=u.alt;
 wrap.insertAdjacentHTML('beforeend','<a class="openbook" href="#look/'+i+'/'+j+'">'+ic('compass')+'Исследовать</a>');$('#talk')?.remove();
 $('.bar').insertAdjacentHTML('beforeend','<a class="jumpfilm" href="#story/'+i+'/0">'+ic('play')+'Смотреть</a>');
 $('.bar').insertAdjacentHTML('beforeend','<a class="toArt" aria-label="Исследовать" href="#look/'+i+'/'+pos+'">'+ic('compass')+'</a>');
 updateArt(pos);
 $('.copy .actions').insertAdjacentHTML('afterbegin','<a class="pill" href="#look/'+i+'/0">Исследовать главу'+''+'</a>')
}
const threadColors=['#ab412c','#165953','#375480','#7c3e60'];
function gift(e){
 const color=threadColors[e.color]||threadColors[0];
 const motifs=['M77 88l14-13 14 13 14-13 14 13 14-13 14 13 13-13 M78 138l14 13 14-13 14 13 14-13 14 13 14-13',
 'M125 49v70 M95 66l60 36 M95 102l60-36 M116 57l9 9 9-9 M116 111l9-9 9 9 M98 78l13-3-3-13 M152 90l-13 3 3 13 M98 90l13 3-3 13 M152 78l-13-3 3-13',
 'M125 123L93 91Q78 65 104 62Q116 61 125 76Q134 61 146 62Q172 65 157 91Z'];
 return '<svg class="gift" viewBox="0 0 220 234" role="img" aria-label="Варежка. '+(['Волны','Снежинка','Сердце'][e.pattern]||'Выбери узор')+'"><defs><pattern id="loops" width="9" height="10" patternUnits="userSpaceOnUse"><path d="M1 1L4.5 8 8 1" stroke="#fff9df" opacity=".17" stroke-width="2.5" fill="none"/></pattern></defs><g transform="rotate(10 110 117)"><path id="glove" d="M75 186Q70 165 51 149L25 117C8 93 29 74 47 91L69 112V74C69 3 178 1 178 74V151L174 186Z" fill="'+color+'" stroke="#33241b66" stroke-width="3"/><use href="#glove" fill="url(#loops)" style="opacity:0"/><path d="M75 186Q70 165 51 149L25 117C8 93 29 74 47 91L69 112V74C69 3 178 1 178 74V151L174 186Z" fill="url(#loops)"/><rect x="69" y="172" width="112" height="39" rx="9" fill="'+color+'" stroke="#38231f55" stroke-width="3"/><g stroke="#ffedc8" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="4"><path d="M77 183h96 M77 200h96 M79 192h92" stroke-dasharray="4 5"/><path d="'+(motifs[e.pattern]||'')+'"/></g></g></svg>'
}
const voices=[
 ['Скалы','Тэ чувствует «нежность древних скал».','Что скалы делают для маленьких трав?','Скалы укрывают…'],
 ['Ручей','Тэ ощущает «силу неглубоких ручьёв».','Что ручей мог бы сказать морю?','Ручей зовёт…'],
 ['Горизонт','Внутри у Тэ тоже есть линия, за которой «скрывается тайна».','Что горизонт прячет от Тэ?','Горизонт прячет…'],
 ['Солнце','Тэ ищет ответ «в отблеске закатного солнца».','Как солнце могло бы помочь Тэ вспомнить прошлое?','Солнце шепчет…']
];
function listUnits(){
 modal('<h2>Живые главы</h2><p>Выбери иллюстрацию для исследования.</p><div class="unitpick">'+[0,1,2].map(i=>'<a class="row" href="#'+(i?'look/'+i+'/0':'explore/0')+'"><img alt="" src="'+photo(['frame4',12,8][i])+'"><span><small>Глава '+(i+1)+'</small>'+chapters[i][0]+'</span>'+ic('next')+'</a>').join('')+'</div>')
}
