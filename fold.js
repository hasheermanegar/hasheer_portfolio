const intro=document.querySelector('.intro'), stage=intro.querySelector('.thread-stage')
const canvas=stage.querySelector('canvas'),g=canvas.getContext('2d')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const title=intro.querySelector('h1')
const first=title.firstChild,second=title.querySelector('em').firstChild
const letters=[]
title.setAttribute('aria-label','Hasheer Manegar.')
function split(node){
 const pieces=[...node.data].map(char=>{
  const el=document.createElement('span')
  el.className='leaf';el.textContent=char;el.setAttribute('aria-hidden','true')
  letters.push(el)
  return el
 })
 node.replaceWith(...pieces)
}
split(first);split(second)
function entrance(){
 if(reduce.matches)return
 letters.forEach((letter,i)=>{
  const s=i<7?1:-1
  letter.animate([
   {transform:'translate3d(0,11px,-120px) rotateX(-86deg) rotateY('+s*35+'deg)',opacity:0,color:'#df0a24'},
   {transform:'translate3d(0,-3px,14px) rotateX(7deg)',opacity:1,color:'#fff',textShadow:'0 1px #991226,0 3px #771124,0 5px #41081a',offset:.68},
   {transform:'translate3d(0,0,0) rotateX(0deg)',opacity:1,color:'#fff',textShadow:'0 0 transparent'}
  ],{duration:850,delay:70+i*44,easing:'cubic-bezier(.2,.66,.22,1)',fill:'backwards'})
 })
}
entrance()
let epoch=performance.now()
let width,height,r,active=false,frame=0,previous=0,t=0,px=0,py=0,yaw=0,pitch=0,kick=0,offset=0
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const mix=(a,b,k)=>a+(b-a)*k
const unit=v=>{const n=Math.hypot(...v)||1;return v.map(a=>a/n)}
const sub=(a,b)=>a.map((k,i)=>k-b[i])
const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k)
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
let faces=[],ax,ay,az,scale,ox,oy
function rotate([x,y,z]){
 const u=x*Math.cos(ay)+z*Math.sin(ay),v=z*Math.cos(ay)-x*Math.sin(ay)
 const b=y*Math.cos(ax)-v*Math.sin(ax)
 return [u*Math.cos(az)-b*Math.sin(az),b*Math.cos(az)+u*Math.sin(az),y*Math.sin(ax)+v*Math.cos(ax)]
}
function project([x,y,z]){
 const k=scale*425/(425-z)
 return [ox+k*x,oy+k*y]
}
const light=unit([-.48,-.74,.62]),half=unit([-.48,-.74,1.62])
function surface(vertices,metal){
 const p=vertices.map(rotate)
 const normal=unit(cross(sub(p[1],p[0]),sub(p[2],p[0])))
 if(normal[2]<0)for(let i=0;i<3;i++)normal[i]*=-1
 const l=Math.max(0,dot(normal,light)),spec=Math.max(0,dot(normal,half))**18
 const rim=(1-normal[2])**3
 const rgb=metal===2?[248,251,255]:metal===1?[35+160*l+35*rim,39+162*l+60*rim,52+165*l+100*rim]:metal===3?[12+24*l,12+22*l,19+34*l]:[98+146*l+100*rim,3+10*l,18+21*l+15*rim]
 const color='rgb('+rgb.map(n=>Math.round(n+spec*156)).join(',')+')'
 faces.push([p.reduce((a,v)=>a+v[2],0)/p.length,p.map(project),color])
}
function gem(c,rx,ry,rz,metal,n=10){
 const ring=(f,z)=>Array.from({length:n},(_,i)=>[c[0]+rx*f*Math.cos(i*2*Math.PI/n),c[1]+ry*f*Math.sin(i*2*Math.PI/n),c[2]+rz*z])
 const lower=ring(1,0),upper=ring(.68,.74)
 for(let i=0;i<n;i++){
  const j=(i+1)%n
  surface([lower[i],lower[j],upper[j],upper[i]],metal)
  surface([upper[i],upper[j],add(c,[0,0,rz])],metal)
 }
}
function link(a,b,w,v,metal){
 const dir=unit(sub(b,a)),u=unit(cross(dir,[0,0,1])),k=cross(dir,u)
 const ring=(p,s)=>[add(p,u,s),add(p,k,s),add(p,u,-s),add(p,k,-s)]
 const A=ring(a,w),B=ring(b,v)
 for(let i=0;i<4;i++){const j=(i+1)%4;surface([A[i],B[i],B[j],A[j]],metal)}
}
const stance=[
 [[11,-9,1],[34,-27,12],[46,-57,0],[65,-69,-9]],
 [[13,-1,4],[51,-15,17],[69,-36,3],[86,-33,-11]],
 [[13,7,3],[49,16,18],[67,34,6],[82,46,-8]],
 [[10,14,1],[28,39,12],[36,60,0],[50,77,-9]]
]
function spider(open){
 faces=[]
 for(const side of [-1,1])stance.forEach((leg,i)=>{
  const a=clamp(open*1.25-i*.08)
  const phase=side*Math.sin(t*2.9+i*2.4)*(1+kick*3)
  const p=leg.map(([x,y,z],j)=>[side*mix(10+3*j,x,a),mix(y*.28+j*8,y,a)+phase*j,z+phase*j+22*(1-a)*j])
  link(p[0],p[1],5.4,3.8,0);link(p[1],p[2],3.9,2.3,1);link(p[2],p[3],2.7,.25,0)
  gem(p[1],4,4,4,3,6)
 })
 gem([0,-22,0],22,31,19,0)
 gem([0,9,4],17,19,15,3)
 gem([0,19,10],14,12,10,0)
 for(const side of [-1,1]){
  surface([[side*13,13,20],[side*2,21,23],[side*6,25,22],[side*11,22,21]],2)
  surface([[0,-43,18],[side*10,-24,20],[0,-5,20],[side*4,-24,23]],3)
  link([side*6,27,10],[side*4,36,12],2,.4,1)
 }
 faces.sort((a,b)=>a[0]-b[0])
 g.lineJoin='round';g.lineWidth=.42
 for(const [,coords,color] of faces){
  g.beginPath();for(const [x,y] of coords)g.lineTo(x,y)
  g.closePath();g.fillStyle=g.strokeStyle=color;g.fill();g.stroke()
 }
}
function draw(){
 const base=height-(innerWidth<=740?31:39)
 const rest=reduce.matches
 const age=rest?4:t
 const fall=age*1.34
 const settle=fall<1?fall*fall:1+Math.sin((fall-1)*12)*.038*Math.exp(-5*(fall-1))
 const open=clamp((age-.21)*1.65)
 const float=rest?0:Math.sin(t*2.1)*1.6
 ox=width-r*1.28+offset
 oy=base-10-(1-settle)*(base+r)+float-kick*7
 ax=.18+pitch*.38+.1*Math.sin(t*1.7)
 ay=.25*Math.sin(t*1.35)+yaw*.57+(1-open)*3.4
 az=.10*Math.sin(t*1.7)+yaw*.16
 scale=r/94
 g.clearRect(0,0,width,height)
 const shade=g.createLinearGradient(0,0,0,base)
 shade.addColorStop(0,'#ffffff00');shade.addColorStop(1,'#ffffff95')
 g.strokeStyle=shade;g.lineWidth=.9
 g.beginPath();g.moveTo(width-r*1.28,0);g.quadraticCurveTo(ox-offset*.85,oy*.65,ox,oy);g.stroke()
 const line=g.createLinearGradient(0,0,width,0)
 line.addColorStop(0,'#ffffff0a');line.addColorStop(.64,'#9baaca8c');line.addColorStop(1,'#ffffff18')
 g.strokeStyle=line
 const sag=Math.max(0,settle-1)*42+float
 g.beginPath();g.moveTo(0,base);g.quadraticCurveTo(ox*.6,base+5+sag,ox,base+sag);g.lineTo(width,base);g.stroke()
 const shine=g.createRadialGradient(ox,oy,0,ox,oy,r*1.2)
 shine.addColorStop(0,'#ee001934');shine.addColorStop(1,'#e9081600')
 g.fillStyle=shine;g.fillRect(0,0,width,height)
 spider(open*open*(3-2*open))
}
function step(now){
 frame=0
 if(!active||document.hidden||reduce.matches||!width)return
 if(now-previous>32){
  t=Math.max(0,(now-epoch)/1000);previous=now
  yaw=mix(yaw,px,.12);pitch=mix(pitch,py,.12);offset=mix(offset,yaw*r*.21,.09)
  kick*=.91;draw()
 }
 queue()
}
function queue(){if(active&&!frame&&!document.hidden&&!reduce.matches)frame=requestAnimationFrame(step)}
new ResizeObserver(()=>{
 width=stage.clientWidth;height=canvas.clientHeight
 const d=Math.min(3,devicePixelRatio*1.6)
 canvas.width=width*d;canvas.height=height*d
 g.setTransform(d,0,0,d,0,0)
 r=Math.max(0,Math.min(width*.36,innerWidth<=740?32:44))
 if(r>0)draw()
}).observe(stage)
new IntersectionObserver(([e])=>{active=e.isIntersecting;queue()}).observe(intro)
document.addEventListener('visibilitychange',queue)
reduce.onchange=()=>{draw();queue()}
intro.addEventListener('pointermove',e=>{
 const b=intro.getBoundingClientRect()
 px=clamp((e.clientX-b.left)/b.width*2-1,-1,1)
 py=clamp((e.clientY-b.top)/b.height*2-1,-1,1)
})
intro.onpointerenter=()=>{kick=1}
intro.onpointerleave=()=>{px=py=0}
document.querySelector('.replay').addEventListener('click',()=>{epoch=performance.now();t=0;entrance()})
