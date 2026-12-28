const host=document.querySelector('.orbit'),canvas=host.querySelector('canvas'),g=canvas.getContext('2d')
const {sin,cos,abs,PI}=Math,tau=2*PI
const media=matchMedia('(prefers-reduced-motion: reduce)')
let yaw=0,pitch=0,goal=0,height=0,time=0,deploy=0,visible=false,paused=media.matches,request=0,last=0,down
let seed=39
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
function panel(type){
 const c=document.createElement('canvas');c.width=c.height=900
 const a=c.getContext('2d')
 function grad(...colors){
  const l=a.createLinearGradient(90,0,754,900)
  colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l
 }
 function plate(x,y,w,h,r,f,s,l=2){
  a.beginPath();a.moveTo(x+r,y);a.lineTo(x+w-r,y);a.lineTo(x+w,y+r);a.lineTo(x+w,y+h-r);a.lineTo(x+w-r,y+h);a.lineTo(x+r,y+h);a.lineTo(x,y+h-r);a.lineTo(x,y+r);a.closePath()
  a.fillStyle=f;a.fill()
  if(s){a.strokeStyle=s;a.lineWidth=l;a.stroke()}
 }
 function screw(x,y,r){
  const l=a.createLinearGradient(x-r,y-r,x+r,y+r)
  ;['#535458','#ebebeb','#4f5254','#9a9c9e'].forEach((v,i)=>l.addColorStop(i/3,v))
  for(const [k,f] of [[1.19,'#0a0a0b'],[1,l],[.82,'#56585a'],[.75,l]]){
   a.fillStyle=f;a.beginPath();a.arc(x,y,r*k,0,tau);a.fill()
  }
  a.beginPath()
  for(let i=0;i<12;i++){
   const t=i*PI/6,d=i%2?r*.33:r*.48
   a.lineTo(x+d*cos(t),y+d*sin(t))
  }
  a.closePath();a.fillStyle='#09090a';a.fill()
 }
 plate(0,0,900,900,0,'#101114')
 plate(31,25,838,850,27,grad('#424345','#252629','#141517','#343537'),'#08090b',7)
 plate(48,42,804,816,21,grad('#313235','#202124','#17181a'),'#565759')
 if(type==='cap'){
  plate(93,90,714,720,61,'#101114','#080808',5)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)screw(128+i*214,122+j*217,10)
  plate(188,186,524,528,38,grad('#323337','#101012'),'#616264')
  for(let j=0;j<15;j++)plate(236,247+j*29,428,13,4,'#0b0b0c','#434347',1)
 }else{
  for(let j=0;j<2;j++){
   const y=92+j*361
   plate(85,y,730,352,85,'#060608','#494b50',3)
   plate(90,y+5,720,342,82,grad('#18191d','#0b0c0f','#15161b','#0c0d10'),'#040406')
   a.save();a.clip();a.fillStyle='#b7cdff0a'
   for(let i=0;i<70;i++)a.fillRect(90+i*11,y,1.5,349)
   a.restore()
  }
  for(const x of [103,797])screw(x,450,16)
 }
 for(const x of [92,808])for(const y of [89,811])screw(x,y,24)
 for(let i=0;i<22000;i++){
  a.fillStyle=i%2?'#ffffff07':'#0000000f';a.fillRect(rand()*900,rand()*900,rand()*5+1,1)
 }
 return c
}
const cell=panel('cell'),lid=panel('cap')
const boards=Array.from({length:5},(_,j)=>{
 const c=document.createElement('canvas');c.width=c.height=480
 const p=c.getContext('2d')
 p.fillStyle=['#173c38','#1c3435','#1d4143'][j%3];p.fillRect(0,0,480,480)
 for(let i=0;i<125;i++){
  const x=rand()*470,y=rand()*470
  p.strokeStyle='#8ebba947';p.beginPath();p.moveTo(x,y);p.lineTo(x+39,y);p.lineTo(x+67,y+28);p.stroke()
  p.fillStyle=i%3?'#b39b68':'#101219';p.fillRect(x,y,6,12)
 }
 for(let x=0;x<3;x++)for(let y=0;y<3;y++){
  const u=45+150*x,v=46+150*y
  p.fillStyle='#a7a399'
  for(let k=0;k<10;k++)p.fillRect(u-8,v+8*k,97,4)
  p.fillStyle='#0d1015';p.fillRect(u,v,81,81)
  p.fillStyle='#37393e';p.fillRect(u+8,v+9,64,63)
 }
 return c
})
function paint(){
 const scale=canvas.width/1000
 g.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2)
 g.clearRect(-501,-434,1002,868)
 const a=yaw-.71+.29*sin(time*.48),b=pitch-.31+.092*sin(time*.54),c=-.07+.025*sin(time*.61)
 const R=222-66*deploy,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c)
 function P(x,y,z){
  const X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*cb-Z*sb
  return [(X*cc-Y*sc)*R,(Y*cc+X*sc)*R+6*sin(time),Z*cb+y*sb]
 }
 function poly(pts,fill,stroke){
  g.beginPath();for(const p of pts)g.lineTo(p[0],p[1]);g.closePath();g.fillStyle=fill;g.fill()
  if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}
 }
 function line(p,q,w,color){
  g.beginPath();g.moveTo(...p.slice(0,2));g.lineTo(...q.slice(0,2));g.lineWidth=w;g.strokeStyle=color;g.stroke()
 }
 function texture(pts,tex,light){
  const [o,r,,l]=pts,w=tex.width
  g.save();g.transform((r[0]-o[0])/w,(r[1]-o[1])/w,(l[0]-o[0])/w,(l[1]-o[1])/w,o[0],o[1]);g.drawImage(tex,0,0)
  if(light!==undefined){
   const k=450+700*sin(1.8*a+time*.38+light)
   const shine=g.createLinearGradient(k-400,0,k+230,260)
   shine.addColorStop(0,'#b6ceff00');shine.addColorStop(.5,'#cadcff19');shine.addColorStop(1,'#d8ebff00')
   g.fillStyle=shine;g.fillRect(0,0,w,w)
   g.fillStyle='rgba(196,212,242,'+Math.max(0,.09*light)+')';g.fillRect(0,0,w,w)
   g.strokeStyle='#969dae';g.lineWidth=3;g.strokeRect(0,0,w,w)
  }
  g.restore()
 }
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
 function sides(top,base,colors){
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   if(top[i][2]+top[j][2]>top[0][2]+top[2][2])poly([top[i],top[j],base[j],base[i]],colors[i%2],'#555865')
  }
 }
 const shells=[]
 for(let axis=0;axis<3;axis++)for(const d of [-1,1]){
  const offset=1.04+deploy*(axis===1?1.13:1.21)
  const face=h=>corners.map(([x,y])=>axis===0?P(d*h,y,x):axis===1?P(x,d*h,y):P(x,y,d*h))
  const outer=face(offset),inner=face(offset-.055),depth=(outer[0][2]+outer[2][2])/2
  shells.push({depth,draw(){
   const ext=depth>0,front=ext?outer:inner
   sides(front,ext?inner:outer,['#464854','#17191e'])
   if(ext)texture(front,axis===1?lid:cell,-(front[0][0]+front[2][0])/(2*R)+.3)
   else{
    poly(front,'#14161d','#616471')
    for(let i=0;i<4;i++)line(front[i],front[(i+1)%4],4,'#33363d')
   }
  }})
 }
 shells.sort((a,b)=>a.depth-b.depth)
 for(const s of shells)if(s.depth<=0)s.draw()
 const posts=corners.map(([x,z])=>[x,z,P(x,0,z)[2]])
 function rails(near){
  for(const [x,z,depth] of posts){
   if((depth>0)!==near)continue
   const A=P(x,-1.04,z),B=P(x,1.04,z),w=.125*R
   const v=g.createLinearGradient(A[0]-w/2,A[1],A[0]+w/2,A[1]+w*.07)
   ;['#818695','#3c414c','#131419','#08090d','#54565b'].forEach((col,i)=>v.addColorStop(i/4,col))
   line(A,B,w+3,'#030307');line(A,B,w,v)
   for(const y of [-.84,.84]){
    const p=P(x,y,z);g.fillStyle='#07080b';g.beginPath();g.arc(p[0],p[1],w*.17,0,tau);g.fill()
   }
  }
 }
 rails(false)
 for(let j=4;j>=0;j--){
  const y=(j-2)*(.36+.085*deploy)
  const plane=h=>corners.map(([x,z])=>P(x*.94,h,z*.94)),top=plane(y)
  sides(top,plane(y+.047),['#294f45','#102e30'])
  texture(top,boards[j])
  for(const [x,z] of corners){
   const u=x*.81,v=z*.81
   line(P(u,y,v),P(u,y-.14,v),7,'#b79964')
   line(P(u,y-.13,v),P(u,y-.15,v),8,'#ffdf95')
  }
  for(let k=-5;k<=5;k++){
   const x=.137*k
   for(const d of [-1,1]){
    const p=(v,h)=>d===1?P(x,h,Math.sign(ca)*v):P(-Math.sign(sa)*v,h,x)
    line(p(.81,y),p(.81,y-.086),12,'#14161c')
    line(p(.83,y),p(.83,y-.058),3,'#cab180')
   }
  }
 }
 rails(true)
 for(const s of shells)if(s.depth>0)s.draw()
}
function tick(now){
 request=0
 if(!visible||document.hidden)return
 if(last&&now-last<30&&!down){queue();return}
 const dt=last?Math.min(.12,(now-last)/1000):.016
 last=now
 if(!paused){
  time+=dt*1.75
  const cycle=time%10
  const u=Math.max(0,Math.min(1,(cycle-.9)/2.45,(9.6-cycle)/2.45))
  deploy=u*u*u*(10+u*(-15+6*u))
 }
 const k=paused?1:1-Math.exp(-dt*13)
 yaw+=(goal-yaw)*k;pitch+=(height-pitch)*k
 paint()
 if(!paused||abs(goal-yaw)+abs(height-pitch)>.001)queue()
}
function queue(){if(!request&&visible&&!document.hidden)request=requestAnimationFrame(tick)}
function reset(){down=null;last=0;queue()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;reset()}).observe(canvas)
document.addEventListener('visibilitychange',reset)
window.addEventListener('pageshow',reset)
window.addEventListener('blur',reset)
new ResizeObserver(()=>{canvas.width=Math.round(canvas.clientWidth*Math.min(Math.max(1.65,devicePixelRatio),2));canvas.height=Math.round(canvas.width/1.16);queue()}).observe(canvas)
canvas.onpointerdown=e=>{if(e.isPrimary){down=[e.clientX,e.clientY,goal,height];canvas.setPointerCapture(e.pointerId)}}
canvas.onpointermove=e=>{
 if(down&&e.isPrimary){
  goal=down[2]+(e.clientX-down[0])*5/canvas.clientWidth
  height=Math.max(-.21,Math.min(.16,down[3]+(e.clientY-down[1])/canvas.clientWidth));queue()
 }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=reset
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();goal+=e.key==='ArrowLeft'?-.35:.35;queue()}}
media.onchange=()=>{paused=media.matches;if(paused)deploy=0;reset()}
