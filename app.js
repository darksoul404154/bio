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

// Animation coordinates match the 1536 × 1024 illustration. The browser crops
// this transparent layer and both versions of the photo with the same rule.
(function animateRoom(){
 const scene=document.querySelector('.scene');
 const picture=scene?.querySelector('img');
 if(!picture)return;
 const layer=document.createElement('canvas');
 layer.width=1536;layer.height=1024;
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%;pointer-events:none';
 const ctx=layer.getContext('2d');
 const screen=document.createElement('canvas');
 screen.width=160;screen.height=180;
 const crt=screen.getContext('2d');
 if(!ctx||!crt)return;
 ctx.imageSmoothingEnabled=false;
 const {PI,sin,cos,round}=Math;
 const pixel=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(round(x),round(y),w,h)};
 function polygon(points){
  ctx.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
  ctx.closePath();
 }
 function light(x,y,r,color){
  const glow=ctx.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,color);glow.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r);
 }

 // The window muntins remain in front of the trails.
 const stars=[[822,45],[1041,65],[1122,106],[1186,48],[1306,54],[1452,24],[978,214],[1452,198],[1388,275],[785,21],[1277,196]];
 const rain=[
  [0,1470,66,-396,238,1.32],[2.65,1145,38,-342,224,1.19],
  [5.26,1407,22,-358,245,1.14],[5.72,1467,105,-257,168,.91],
  [8.52,1090,78,-296,181,1.10],[11.3,1460,52,-423,245,1.4]
 ];
 function sky(t){
  ctx.save();
  ctx.beginPath();
  for(const [a,b] of [[744,898],[927,1223],[1251,1498]]){
   const y=x=>172-(x-744)*.047;
   polygon([a,0,b,0,b,y(b),a,y(a)]);
   polygon([a,y(a)+21,b,y(b)+21,b,338,a,338]);
  }
  ctx.clip();
  stars.forEach(([x,y],i)=>{
   const k=Math.pow(.5+.5*sin(t*(1.9+i*.12)+i*4.5),4);
   ctx.globalAlpha=k;
   light(x,y,18,'#c7c0ff');
   pixel(x-2,y-9,4,18,'#e1caff');pixel(x-8,y-2,16,4,'#e1caff');pixel(x-2,y-2,5,5,'#fff');
  });
  for(const [start,x,y,dx,dy,duration] of rain){
   const p=((t+0.29)%14-start)/duration;
   if(p<0||p>=1)continue;
   const opacity=Math.min(1,p*6,(1-p)*4);
   const cx=x+dx*p,cy=y+dy*p;
   for(let j=40;j>=0;j--){
    let q=p-j*.009;
    if(q<0)continue;
    ctx.globalAlpha=opacity*(1-j/41)**1.5;
    const sx=x+dx*q,sy=y+dy*q,w=j<14?5:3;
    pixel(sx-3,sy-2,w,w,j<9?'#fffbef':j<23?'#ffd3fb':'#beaaff');
    if(j%8===0)pixel(sx+7*cos(j),sy+11*sin(j*27),3,3,'#fff0fc');
   }
   ctx.globalAlpha=opacity;
   light(cx,cy,28,'#ffbaff');
   pixel(cx-10,cy-2,20,5,'#ffecff');pixel(cx-2,cy-11,5,23,'#fff8ff');
   pixel(cx-4,cy-4,9,9,'white');
  }
  ctx.restore();
 }

 // Continue the sill behind the original tail, then draw a flexible chain
 // of fixed-length segments. The base is still and the tip follows later.
 function tail(t){
  pixel(976,597,55,15,'#18112d');
  pixel(976,612,55,4,'#37204c');
  pixel(976,616,55,9,'#a5446a');
  pixel(976,621,35,3,'#d05872');
  pixel(1003,619,28,8,'#502462');
  pixel(976,625,36,21,'#1f143a');
  pixel(1010,627,21,19,'#1f143a');
  pixel(976,646,42,7,'#0c081c');
  pixel(976,653,42,9,'#100c24');
  pixel(976,662,40,22,'#1f133a');
  const pts=[];
  let x=1055,y=606;
  for(let i=0;i<41;i++){
   let f=Math.max(0,(i-9)/31);
   const bend=sin(t*1.98-f*.93)+.19*sin(t*3.96-f*1.4);
   const angle=PI-.015-1.65*Math.min(1,f*1.48)-.93*f*bend-.42*f*f*sin(t*2.7-1.1);
   pts.push([2*round(x/2),2*round(y/2),i]);
   x+=3.21*cos(angle);y+=3.21*sin(angle);
  }
  for(const [px,py,i] of pts){
   const r=i>33?11:12;
   for(let dy=-r;dy<=r;dy+=2){
    const l=2*round(Math.sqrt(r*r-dy*dy)/2);
    pixel(px-l,py+dy,l*2+2,2,'#090819');
   }
   if(i>21)pixel(px-7,py,6,4,'#0e0a20');
  }
  for(const [px,py,i] of pts.slice(3,22)){
   pixel(px-(i>13?8:2),py-(i>13?10:12),5,3,i<16?'#ff906c':'#b95372');
  }
 }

 // A low-resolution CRT terminal projected into the four screen corners.
 const ink=['#82fac4','#b483ff','#ea9bff','#87caff','#ffd69c'];
 const lines=['const cat = {','  mood: "night",','  lives: 9','};','','async function','  run(cat) {','  await init();','  stars.draw();','  cat.wave();','  return true;','}','','run(cat);','> compiling...','> darksoul.dev'];
 const cat=['1100000000011','1110000000111','1111111111111','1111111111111','1010111110101','1101111111011','1010111110101','1111101011111','0111111111110','0011111111100'];
 function terminal(t){
  const phase=t%11, alarm=phase>=7.4&&phase<9.95;
  crt.fillStyle=alarm?'#310e25':'#15102c';crt.fillRect(0,0,160,180);
  if(alarm){
   crt.fillStyle='#ff6078';crt.fillRect(0,0,160,42);
   crt.fillStyle='#290b20';crt.textAlign='center';crt.font='bold 39px monospace';
   crt.fillText('ERROR',80,35);
   crt.fillStyle='#ff8a9e';
   const bob=round(2*sin(t*6));
   cat.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')crt.fillRect(41+i*6,49+j*6+bob,6,6)}));
   crt.fillStyle='#fff0e8';crt.font='bold 66px monospace';crt.fillText('404',80,168);
   light(525,510,166,'rgba(255,60,101,.44)');
   light(540,682,114,'rgba(255,60,101,.14)');
  }else if(phase>=9.95){
   crt.fillStyle='#7df6c0';crt.textAlign='center';crt.font='bold 30px monospace';
   crt.fillText('RETRY',80,86);
   crt.fillRect(16,105,round(128*(phase-9.95)/1.05),8);
  }else{
   const count=phase*2.9,first=Math.floor(count),shift=Math.min(1,(count-first)*2);
   crt.font='bold 15px monospace';crt.textAlign='left';crt.textBaseline='alphabetic';
   for(let j=-1;j<11;j++){
    const n=(j+first+lines.length)%lines.length;
    const y=16+j*18-round(shift*18);
    const line=lines[n];
    const visible=j===10?line.slice(0,Math.floor(line.length*Math.max(0,shift))):line;
    let x=6;
    for(const part of visible.split(/(\s+|[{}();.,])/)){
     if(!part)continue;
     crt.fillStyle=/^[{}();.,]$/.test(part)?'#d5bcf4':ink[(n+Math.floor(x/27))%5];
     crt.fillText(part,x,y);
     x+=crt.measureText(part).width;
    }
    if(j===10&&t%1<.58){crt.fillStyle='#c1ffdb';crt.fillRect(x,y-11,6,11)}
   }
  }
  crt.fillStyle='rgba(0,0,25,.12)';
  for(let j=0;j<180;j+=4)crt.fillRect(0,j,160,1);
  // Project each row at the angle of the monitor's top and bottom edges.
  ctx.save();
  ctx.beginPath();polygon([435,406,610,418,622,597,447,607]);ctx.clip();
  ctx.fillStyle='#15102c';ctx.fillRect(432,402,194,212);
  for(let row=0;row<180;row++){
   const k=row/180;
   ctx.setTransform(1,(12-22*k)/175,0,1,435+12*k,406+201*k);
   ctx.drawImage(screen,0,row,160,1,0,0,176,2.4);
  }
  ctx.restore();
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pause=document.createElement('button');
 pause.type='button';
 pause.style.cssText='position:absolute;bottom:12px;right:12px;width:36px;height:36px;display:grid;place-items:center;z-index:1;border:1px solid #e6deff42;border-radius:50%;background:#100c21a6;color:#eee4ff;font-size:14px';
 let paused=reduced.matches,visible=true,frame=0,last=null,time=0;
 function draw(now){
  if(last===null||now-last>=39){
   if(last!==null)time+=Math.min(.1,(now-last)/1000);
   last=now;
   ctx.clearRect(730,0,800,350);
   ctx.clearRect(350,334,370,476);
   ctx.clearRect(918,580,209,144);
   sky(time);tail(time);terminal(time);
  }
  frame=requestAnimationFrame(draw);
 }
 function sync(){
  cancelAnimationFrame(frame);last=null;
  pause.title=paused?'Включить анимацию':'Приостановить анимацию';
  pause.setAttribute('aria-label',pause.title);
  pause.innerHTML='<svg aria-hidden="true"><use href="#'+(paused?'play':'pause')+'"/></svg>';
  if(!paused&&visible&&!document.hidden&&!document.querySelector('#game[open]'))frame=requestAnimationFrame(draw);
 }
 function start(){
  if(!picture.naturalWidth||layer.isConnected)return;
  scene.querySelectorAll('i').forEach(item=>item.hidden=true);
  scene.append(layer);scene.parentElement.append(pause);
  pause.onclick=()=>{paused=!paused;sync()};
  document.addEventListener('visibilitychange',sync);
  // Avoid redrawing the room under the full Dota dialog.
  new MutationObserver(sync).observe(document.getElementById('game'),{attributes:true,attributeFilter:['open']});
  const preferenceChanged=()=>{paused=reduced.matches;if(paused)ctx.clearRect(0,0,1536,1024);sync()};
  if(reduced.addEventListener)reduced.addEventListener('change',preferenceChanged);
  else reduced.addListener(preferenceChanged);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene);
  sync();
 }
 picture.addEventListener('load',start);
 if(picture.complete)start();
})();
