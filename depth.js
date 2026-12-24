const canvas=document.querySelector('.mesh canvas'),ctx=canvas.getContext('2d')
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const paper=document.querySelector('.papers'),book=paper.firstElementChild
const tau=Math.PI*2, lat=14, lng=22
let visible=false,frame=0,last=0,turn=0,tx=0,ty=0,rx=0,ry=0
function draw(t){
 const size=canvas.width
 ctx.setTransform(size/600,0,0,size/600,size/2,size/2)
 ctx.clearRect(-300,-300,600,600)
 const az=turn+rx,el=.34+ry+.1*Math.sin(t)
 const grid=[]
 function point(i,j){
  const u=tau*i/lng+az+.13*Math.sin(j*.72+t),v=Math.PI*j/lat
  const r=225+6*Math.sin(i*3*tau/lng+v*5+t)
  const x=r*Math.sin(v)*Math.cos(u),z=r*Math.sin(v)*Math.sin(u),y=-r*Math.cos(v)
  const depth=z*Math.cos(el)+y*Math.sin(el),scale=830/(830-depth)
  return [x*scale,(y*Math.cos(el)-z*Math.sin(el))*scale,depth]
 }
 for(let j=0;j<=lat;j++)grid.push(Array.from({length:lng},(_,i)=>point(i,j)))
 function link(a,b,slack,color,weight,alpha){
  ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.beginPath()
  ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+b[0])*slack,(a[1]+b[1])*slack,b[0],b[1]);ctx.stroke()
 }
 function dot(x,y,r,c,alpha){
  ctx.fillStyle=c;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
 }
 for(let j=0;j<lat;j++)for(let i=0;i<lng;i++){
  const a=grid[j][i],b=grid[j+1][i],c=grid[j][(i+1)%lng]
  const front=(a[2]+235)/470,alpha=.1+.66*front**2
  const color=i%6===0?'#ff243f':'#b6bed1'
  link(a,b,.5,color,1.3,alpha)
  if(j)link(a,c,.46,j===7?'#4887ff':'#d8dded',j===7?2:1,alpha)
  if((i+j)%5===0)link(b,c,.49,'#ff223e',.8,alpha*.54)
  dot(a[0],a[1],1.1+front*1.45,color,alpha)
 }
 for(let k=0;k<17;k++){
  const i=k*7%lng,j=(t*(k%3+1)*.95+k*4.73)%lat
  const a=point(i,j),color=k%5?'#ff1733':'#4286ff'
  if(a[2]<0)continue
  const glow=ctx.createRadialGradient(a[0],a[1],0,a[0],a[1],24)
  glow.addColorStop(0,color);glow.addColorStop(1,'transparent')
  dot(...a.slice(0,2),24,glow,.85);dot(...a.slice(0,2),4,'#fff',1)
 }
 ctx.globalAlpha=1
}
function spin(now){
 frame=0
 if(!visible||document.hidden)return
 if(now-last>=32){
  turn+=Math.min(60,now-last)*.00023
  last=now;rx+=(tx-rx)*.1;ry+=(ty-ry)*.1
  draw(now*.001)
 }
 request()
}
function request(){if(!still&&visible&&!frame&&!document.hidden)frame=requestAnimationFrame(spin)}
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1350,Math.ceil(canvas.clientWidth*Math.min(2,devicePixelRatio)));draw(0)}).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas)
document.addEventListener('visibilitychange',request)
if(!still){
 canvas.onpointermove=e=>{tx=(e.offsetX/canvas.clientWidth-.5)*1.6;ty=(e.offsetY/canvas.clientHeight-.5)*1.2}
 canvas.onpointerleave=()=>{tx=ty=0}
 paper.onpointermove=e=>{
  const b=paper.getBoundingClientRect()
  book.style.setProperty('--rx',((.5-(e.clientY-b.top)/b.height)*32)+'deg')
  book.style.setProperty('--ry',(((e.clientX-b.left)/b.width-.5)*48)+'deg')
 }
 paper.onpointerleave=()=>book.removeAttribute('style')
 const entrance=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){
  e.target.animate(e.target===paper?[{opacity:0,transform:'perspective(950px) rotateY(-64deg) translateY(55px)'},{opacity:1,transform:'none'}]:[{opacity:.45,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:850,easing:'cubic-bezier(.17,.72,.15,1)'})
  entrance.unobserve(e.target)
 }},{threshold:.1})
 document.querySelectorAll('.bio p,.papers,.dossier p,.dossier .actions').forEach(el=>entrance.observe(el))
}
