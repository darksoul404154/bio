'use strict';
const $=q=>document.querySelector(q);
const opened=()=>document.querySelector('dialog[open]');
const show=id=>{
  opened()?.close();
  const panel=document.getElementById(id);
  panel.showModal();
  panel.scrollTop=0;
  if(id==='terminal') $('#command').focus();
};
document.querySelectorAll('[data-view]').forEach(btn=>btn.onclick=()=>show(btn.dataset.view));
for(const panel of document.querySelectorAll('dialog')){
 const close=document.createElement('button');
 close.className='close';
 close.setAttribute('aria-label','Закрыть');
 close.innerHTML='<svg><use href="#cross"/></svg>';
 panel.prepend(close);
 close.onclick=()=>panel.close();
 panel.onclick=e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
 };
}
const goth='3гот2002',prince='Тёмный Принц',kai='Кай Анджел';
// Укажи имя файла из папки audio и длительность в секундах.
const songs=[
 ['Она',goth,'ona.mp3',125],
 ['Уёбище',goth,'uyobische.mp3',135],
 ['Morning Freestyle',goth,'morning-freestyle.mp3',110],
 ['Целуй меня так',prince,'celuy-menya-tak.mp3',131],
 ['Утекай',prince,'utekay.mp3',100],
 ['Babylon',kai,'babylon.mp3',147],
 ['Having Fun',kai,'havingfun.mp3',135],
 ['Jump',kai,'jump.mp3',127],
 ['Лю (boosted)','сёрф!1!','lyu-boosted.mp3',139]
].map(([title,artist,name,duration,url])=>({title,artist,file:name?'audio/'+name:null,duration,url,link:'Найти на YouTube'}));
const player=$('#sound'),list=$('#list'),seek=$('#seek'),toggle=$('#toggle'),service=$('#service');
let current=0,picked=0;
const format=seconds=>Number.isFinite(seconds)?Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0'):'–:––';
function drawList(){
 list.replaceChildren();
 songs.forEach((s,i)=>{
  const row=document.createElement('button');
  row.className='track';
  const info=document.createElement('span'),sub=document.createElement('small');
  info.textContent=s.title;
  sub.textContent=s.artist;
  info.append(sub);
  row.append(info);
  const meta=document.createElement('span');
  meta.className='trackTime';
  meta.textContent=s.file?(s.duration?format(s.duration):'Локально'):'Нет файла';
  row.append(meta);
  row.onclick=()=>{
   if(i===current&&s.file)toggle.click();
   else select(i,!!s.file);
   if(matchMedia('(max-width:800px)').matches)$('#music').scrollTop=0;
  };
  list.append(row);
 });
}
function timeline(){
 const duration=player.duration;
 seek.disabled=!Number.isFinite(duration);
 seek.max=seek.disabled?1:duration;
 seek.value=player.currentTime||0;
 $('#elapsed').textContent=format(player.currentTime||0);
 $('#duration').textContent=format(duration);
}
function controls(){
 const playing=!player.paused&&!player.ended;
 $('#music').classList.toggle('playing',playing);
 $('.mini').hidden=!playing;
 $('.mini span').textContent=songs[current].title;
 toggle.querySelector('use').setAttribute('href',playing?'#pause':'#play');
 toggle.title=playing?'Пауза':songs[current].file?'Воспроизвести':'Выбрать аудиофайл для «'+songs[current].title+'»';
 toggle.setAttribute('aria-label',toggle.title);
}
function notice(msg){$('#status').textContent=msg;}
async function play(){
 try{await player.play()}
 catch(e){if(e.name!=='AbortError')notice('Не удалось начать воспроизведение. Проверь файл и нажми ещё раз.')}
}
function select(i,start=false){
 current=i;
 const s=songs[i];
 Array.from(list.children).forEach((row,n)=>row.setAttribute('aria-pressed',String(n===i)));
 if(opened()===$('#music')&&list.scrollHeight>list.clientHeight)list.children[i].scrollIntoView({block:'nearest'});
 $('#song').textContent=s.title;
 $('#artist').textContent=s.artist;
 service.hidden=!!s.file||!s.url;
 if(s.url){service.href=s.url;service.textContent=s.link}
 player.pause();
 if(s.file)player.src=s.file;
 else player.removeAttribute('src');
 player.load();
 notice(!s.file?'Этого трека пока нет на сайте. Нажми ▶, чтобы выбрать файл на устройстве.':s.file.startsWith('blob:')?'Файл с устройства доступен до перезагрузки страницы.':'');
 timeline();
 controls();
 if(start&&s.file)play();
}
function move(step,auto=false){
 const playing=auto||!player.paused;
 for(let n=1;n<=songs.length;n++){
  const i=(current+step*n+songs.length)%songs.length;
  if(!songs[i].file)continue;
  if(i===current&&auto){player.currentTime=0;controls();return}
  select(i,playing);return;
 }
}
$('#prev').onclick=()=>move(-1);
$('#nextTrack').onclick=()=>move(1);
$('#add').onclick=()=>$('#files').click();
toggle.onclick=()=>{
 if(!songs[current].file){picked=current;$('#single').click();return}
 if(player.paused)play();else player.pause();
};
seek.oninput=()=>player.currentTime=Number(seek.value);
player.ontimeupdate=timeline;
player.ondurationchange=()=>{
 timeline();
 if(Number.isFinite(player.duration)){
  songs[current].duration=player.duration;
  list.children[current].querySelector('.trackTime').textContent=format(player.duration);
 }
};
player.onplay=player.onpause=controls;
player.onended=()=>move(1,true);
player.onerror=()=>{
 if(!player.hasAttribute('src'))return;
 const bad=songs[current];
 if(bad.file?.startsWith('blob:'))URL.revokeObjectURL(bad.file);
 delete bad.file;
 drawList();select(current);
 notice('Браузер не смог открыть этот файл. Попробуй MP3 или WAV.');
};
function normalize(s){return s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]/g,'')}
function importFiles(input,one){
 const batch=Array.from(input.files).filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|flac|m4a|ogg|opus)$/i.test(f.name));
 input.value='';
 let first;
 for(const f of batch){
  const title=f.name.replace(/\.[^.]+$/,'');
  const key=normalize(title);
  let index=one?picked:songs.findIndex(s=>normalize(s.title)===key);
  if(index<0)index=songs.findIndex(s=>key.endsWith(normalize(s.title)));
  if(index<0){
   index=songs.length;
   songs.push({title,artist:'С устройства'});
  }
  const s=songs[index];
  if(s.file?.startsWith('blob:'))URL.revokeObjectURL(s.file);
  s.duration=null;
  s.file=URL.createObjectURL(f);
  first??=index;
 }
 if(first===undefined){notice('Выбери аудиофайл, например MP3 или WAV.');return}
 drawList();select(first,true);
}
$('#files').onchange=e=>importFiles(e.target,false);
$('#single').onchange=e=>importFiles(e.target,true);
drawList();select(0);
const log=$('#log');
const help='about   Обо мне\nskills  Чему учусь\ndota    Моя статистика\nheroes  Любимые герои\nmusic   Плеер\nclear   Очистить терминал\nhelp    Список команд';
function write(value,type=''){
 const line=document.createElement('div');
 line.textContent=value;line.className=type;log.append(line);log.scrollTop=log.scrollHeight;
}
function execute(value){
 const cmd=value.toLowerCase().trim();
 if(!cmd)return;
 write('darksoul:~$ '+value,'cmd');
 if(cmd==='clear')log.replaceChildren();
 else if(cmd==='help')write(help);
 else if(cmd==='about'||cmd==='whoami')write('darksoul · '+$('.intro p').textContent);
 else if(cmd==='heroes')write(Array.from(document.querySelectorAll('.heroes span'),el=>el.textContent).join(' · '));
 else if(['skills','dota','music'].includes(cmd))show({skills:'dev',dota:'game',music:'music'}[cmd]);
 else write('Не знаю такой команды. Введи help.');
}
write(help);
for(const cmd of ['about','skills','dota','heroes','music','clear','help']){
 const b=document.createElement('button');b.textContent=cmd;b.onclick=()=>execute(cmd);$('#quick').append(b);
}
$('form').onsubmit=e=>{e.preventDefault();execute($('#command').value);$('#command').value=''};
