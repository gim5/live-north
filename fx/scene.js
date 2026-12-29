function scene(c,name){
const g=c.getContext('2d');c.width=1585;c.height=992;
let id,last=0;
function glow(x,y,r,alpha,color){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,color);l.addColorStop(1,color+'00');g.fillStyle=l;g.globalAlpha=alpha;g.fillRect(x-r,y-r,2*r,2*r)}
function frame(ms){id=requestAnimationFrame(frame);if(ms-last<50)return;last=ms;let t=ms/1000;g.clearRect(0,0,c.width,c.height);g.globalCompositeOperation='screen';
if(name==='library'){glow(1528,615,130,.18+.04*Math.sin(t*4)+.025*Math.cos(t*7),'#ffb04e');return}
g.save();g.scale(1,.34);glow(770+215*Math.sin(t*.16),250+52*Math.sin(t*.31),510,.12+.065*Math.sin(t*.52),'#5fffc9');g.restore()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frame(0);return ()=>{cancelAnimationFrame(id);g.clearRect(0,0,c.width,c.height)}}
