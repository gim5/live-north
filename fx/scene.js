function scene(c,name){
const g=c.getContext('2d');c.width=1585;c.height=992;
let id,last=0;
function glow(x,y,r,alpha,color){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,color);l.addColorStop(1,color+'00');g.fillStyle=l;g.globalAlpha=alpha;g.fillRect(x-r,y-r,2*r,2*r)}
function frame(ms){id=requestAnimationFrame(frame);if(ms-last<50)return;last=ms;let t=ms/1000;g.clearRect(0,0,c.width,c.height);g.globalCompositeOperation='screen';
if(name==='library'){glow(1528,615,130,.18+.04*Math.sin(t*4)+.025*Math.cos(t*7),'#ffb04e');return}
g.save();g.scale(1,.34);glow(770+215*Math.sin(t*.16),250+52*Math.sin(t*.31),510,.12+.065*Math.sin(t*.52),'#5fffc9');g.restore()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frame(0);return ()=>{cancelAnimationFrame(id);g.clearRect(0,0,c.width,c.height)}}

// Coordinates follow the painted map, including when its viewport scrolls.
function kolaNight(art){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const picture=art.querySelector('img');
 const layers=[];
 function layer(x,y,w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;c.setAttribute('aria-hidden','true');
  Object.assign(c.style,{position:'absolute',pointerEvents:'none',left:x/1672*100+'%',top:y/940*100+'%',width:w/1672*100+'%',height:h/940*100+'%',mixBlendMode:'screen'});
  picture.after(c);
  const g=c.getContext('2d');
  g.translate(-x,-y);
  layers.push(()=>g.clearRect(x,y,w,h));
  return g
 }
 const sky=layer(145,0,1527,172),fire=layer(753,595,110,145);
 const {sin,cos,PI}=Math;
 function mist(g,x,y,r,color,alpha){
  const grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,color);grad.addColorStop(.45,color+'80');grad.addColorStop(1,color+'00');
  g.globalAlpha=alpha;g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function curtain(x0,x1,base,t){
  sky.save();sky.transform(1,0,-.29,1,0,0);
  const beam=sky.createLinearGradient(0,-95,0,14);
  beam.addColorStop(0,'#1da5ff00');beam.addColorStop(.78,'#19efa2');beam.addColorStop(1,'#68ffac00');
  for(let x=x0;x<x1;x+=3){
   const f=(x-x0)/(x1-x0);
   const y=base*(1-f)+10+9*sin(x*.047+t*.48)+6*sin(x*.018-t*.71);
   sky.globalAlpha=sin(PI*f)*(.21+.11*sin(x*.024+t*.88)+.055*cos(x*.23-t*.5));
   sky.translate(x+.29*y,y);sky.fillStyle=beam;sky.fillRect(0,-95,3,109);sky.translate(-x-.29*y,-y)
  }
  sky.restore()
 }
 function paint(t){
  layers.forEach(clear=>clear());
  curtain(485,825,87,t);curtain(1000,1230,147,t+2);curtain(1360,1660,118,t+4);
  // Light sweeps across the painted cone once per rotation.
  const phase=t*2*PI/8,shine=Math.pow((1+cos(phase))/2,5);
  sky.save();sky.translate(225,37);sky.rotate(.13*sin(phase));
  const beam=sky.createLinearGradient(0,0,165,0);
  beam.addColorStop(0,'#ffe995');beam.addColorStop(1,'#ffb34e00');
  sky.fillStyle=beam;sky.globalAlpha=shine*.55;
  sky.beginPath();sky.moveTo(0,-3);sky.lineTo(165,-24);sky.lineTo(165,24);sky.lineTo(0,3);sky.fill();sky.restore();
  mist(sky,225,37,29,'#ffe897',.1+.75*shine);
  // Follow the chimney plume, expanding and dispersing in the wind.
  for(let i=0;i<36;i++){
   const u=(i/36+t/6)%1;
   const x=856+110*u*u+u*13*sin(12*u-t*.63)+5*sin(u*9);
   mist(sky,x,137-94*u+u*6*sin(t+11*u),5+17*u,'#ffe6ce',.115*(1-u))
  }
  const flicker=.54+.15*sin(t*7)+.09*sin(t*13.7)+.06*cos(t*4.1);
  mist(fire,808,688,50,'#ff9023',flicker*.66);
  for(let j=-1;j<2;j++){
   const x=808+j*6,h=(j?20:31)+7*sin(t*6+j*4)+3*cos(t*11+j),lean=4*sin(t*4+j);
   fire.fillStyle=j?'#ffc039':'#fff496';fire.globalAlpha=.5;
   fire.beginPath();fire.moveTo(x-6,692);
   fire.bezierCurveTo(x-8,680,x+lean,678,x+lean,691-h);
   fire.bezierCurveTo(x+lean+2,678,x+9,681,x+5,692);fire.fill()
  }
  for(let i=0;i<6;i++){
   const u=(i/6+t/(2+i*.17))%1;
   mist(fire,807+u*(8*sin(5*u+i)+i*3),680-68*u,2.1,'#ffce57',1-u)
  }
 }
 let id,last=0;
 function tick(now){
  if(now-last>=40){paint(now/1000);last=now}
  id=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(id);
  if(motion.matches||document.hidden||!picture.naturalWidth)layers.forEach(clear=>clear());
  else id=requestAnimationFrame(tick)
 }
 picture.addEventListener('load',sync);
 motion.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);sync();
 return ()=>{
  cancelAnimationFrame(id);
  picture.removeEventListener('load',sync);
  motion.removeEventListener('change',sync);
  document.removeEventListener('visibilitychange',sync)
 }
}
