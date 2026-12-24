import {scope} from './scope.js?v=veil23'
export const ids=['dronedetectornet','neuroops','ecg-ppg','nexatag']
export const titles=['DroneDetectorNet','NeuroOps','Cardiac monitoring','NexaTag']
export function model(host,id,manual=false,caption=null){
 const el=document.createElement('canvas'),out=el.getContext('2d')
 const surface=document.createElement('canvas'),c=surface.getContext('2d',{willReadFrequently:true})
 surface.width=540;surface.height=370
 function typeset(w,h,d){
  const pixels=c.getImageData(0,0,540,370).data
  const style=getComputedStyle(document.body)
  const fg=style.getPropertyValue('--ink').trim()||'#eee',accent=style.getPropertyValue('--accent').trim()||fg
  const scale=Math.min(w/540,h/370)
  out.setTransform(d,0,0,d,0,0);out.clearRect(0,0,w,h)
  out.translate((w-540*scale)/2,(h-370*scale)/2)
  out.font='bold '+(10*scale)+'px "Plex Mono",monospace'
  out.textBaseline='middle'
  for(let y=0;y<370;y+=10)for(let x=0;x<540;x+=6){
   let peak=0,amount=0,edge=0
   for(let v=y;v<y+10;v++)for(let u=x;u<x+6;u++){
    const i=(v*540+u)*4
    const l=pixels[i+1]*pixels[i+3]/255
    peak=Math.max(peak,l);amount+=l
    if(l>110)edge+=(u-x-2.5)*(v-y-4.5)
   }
   if(peak<12)continue
   const strength=amount/60
   const ch=peak<80?(strength>20?'·':'.'):strength>104?'#':strength>72?'%':strength>52?'x':Math.abs(edge)>39?(edge>0?'\\':'/') :strength>27?'+':peak>168?'*':':'
   out.fillStyle=peak>182&&strength<65?accent:fg
   out.globalAlpha=Math.min(1,.08+peak/335+strength/180)
   out.fillText(ch,x*scale,(y+5)*scale)
  }
  out.globalAlpha=1
 }
 host.append(el);el.style.cssText='width:100%;height:100%;display:block'
 const tau=Math.PI*2,kind=ids.indexOf(id),sin=Math.sin,cos=Math.cos
 el.setAttribute('role','img'); el.setAttribute('aria-label',['Quadcopter with spinning rotors','Server stack with network activity','Illustrative synchronized ECG and PPG traces','RFID reader and contactless tag'][kind])
 let progress=manual?0:1,time=0,frame,last=0,visible=true,still=matchMedia('(prefers-reduced-motion:reduce)').matches
 const io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(el)
 function render(){
 const w=host.clientWidth,h=host.clientHeight,d=Math.min(devicePixelRatio,2)
 if(!w||!h)return
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
 const card=!!caption
 const fault=time%6>2.4&&time%6<4
 const tap=(1-Math.cos(time*2))/2
 if(card){
  const status=['RF TRACKING',fault?'ANOMALY DETECTED':time%6>=4?'RECOVERED':'MONITORING','ECG + PPG',tap>.72?'TAG VERIFIED':'READING TAG'][kind]
  if(caption.textContent!==status)caption.textContent=status
 }
 if(kind===2)return scope(out,w,h,d,time,progress,w>230,card)
 const t=time
 c.setTransform(1,0,0,1,270,185);c.clearRect(-270,-185,540,370)
 const green=card?'#e2081c':'#c2fc79',white=card?'#ffffff':'#edffe4',low=card?'#e2081c':'#63856a',black=card?'#090909':'#101c19',mid=card?'#340507':'#20382b'
 function path(p,color=green,size=1,fill){
 c.beginPath();p.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y))
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 c.strokeStyle=color;c.lineWidth=size*1.55;c.lineJoin='round';c.stroke()}
 const range=(n,f)=>Array.from({length:n},(_,k)=>f(k))
 const circ=(x,y,r,ry=r)=>range(65,k=>[x+r*cos(k*tau/64),y+ry*sin(k*tau/64)])
 const yaw=(kind===0?.29:.52)+.20*sin(t*.56),tilt=.48+.05*sin(t*.72)
 function P(x,y,z){return [x*cos(yaw)-z*sin(yaw),(z*cos(yaw)+x*sin(yaw))*tilt-y*.88+7*sin(t*1.45)]}
 function oval(x,y,z,r,b=r){return range(65,k=>P(x+r*cos(k*tau/64),y,z+b*sin(k*tau/64)))}
 function box(x,y,z,a,b,h,color=low){
 const plane=v=>[[a,b],[-a,b],[-a,-b],[a,-b]].map(([i,j])=>P(x+i,y+v,z+j))
 const u=plane(0),l=plane(-h)
 for(let i of [3,0]){let j=(i+1)%4;path([u[i],l[i],l[j],u[j]],color,1.3,black)}
 path(u,color,1.2,mid)
 }
 c.save();c.beginPath();c.rect(-280,-200,560,410*progress);c.clip()
 if(kind===0){
 for(let i=0;i<4;i++)path(oval(0,-102,0,55+i*34),card?'#9e191e':i===3?'#3b5541':'#263c30',.8)
 let legs=[[-126,-98],[126,-98],[-126,98],[126,98]]
 for(const [x,z] of legs){
 for(const q of [-1,1])path([P(q*28,-18,z*.2),P(q*42,-58,z*.31),P(q*42,-58,0)],low,3)
 path([P(0,0,0),P(x,3,z)],low,16);path([P(0,1,0),P(x,4,z)],black,13);path([P(0,8,0),P(x,11,z)],white,1)
 }
 box(0,8,0,44,57,30,white);box(0,19,0,33,47,11,green)
 for(let i=-3;i<=3;i++)path([P(-20,20,i*8),P(20,20,i*8)],low,2)
 box(0,-17,50,20,13,27,green)
 let [cx,cy]=P(0,-31,65);path(circ(cx,cy,11),white,2,black);path(circ(cx,cy,6),green,2,mid)
 legs.forEach(([x,z],i)=>{
 for(let j=0;j<6;j++)path(oval(x,1+j*4,z,15),j===4?green:low,1.1,black)
 for(let j=0;j<3;j++)path(oval(x,26,z,73-j*5),card?(j?'#9e191e':'#ffffff'):j?'#375441':'#90bc79',.9)
 for(let j=0;j<2;j++){
 let a=t*(i%2?5:-5)+i+j*Math.PI
 path([[0,0],[21,-6],[66,-4],[71,1],[47,6],[10,4]].map(([r,v])=>P(x+r*cos(a)-v*sin(a),26,z+r*sin(a)+v*cos(a))),white,1,low)}
 path(oval(x,30,z,7),green,1,green)
 })
 }else if(kind===1){
 for(let i=0;i<3;i++){
 let y=i*64-45+sin(t*2+i)*5
 box(0,y,0,109,73,39,card&&fault&&i===1?green:white)
 for(let j=0;j<16;j++)path([P(-95+j*7,y-10,74),P(-95+j*7,y-29,74)],low,2)
 for(let j=0;j<4;j++)path(circ(...P(48+j*15,y-20,74),3),green,1,card&&fault&&i===1?green:sin(t*4+j+i)>0?(card?white:green):black)
 }
 for(let q of [-1,1])for(let j=0;j<4;j++){
 let a=[[q*132,j*20-30],[q*169,j*20-30],[q*205,j*43-65],[q*247,j*43-65]]
 path(a,low);let u=(t+j*.65)%3,k=Math.floor(u);path(circ(...a[k].map((x,l)=>x+(a[k+1][l]-x)*(u-k)),3),green,2,green)}
 }else{
 box(0,-42,0,125,77,14,green)
 for(let j=0;j<6;j++)box(39,-40+j*.6,0,76-j*5,68-j*5,1,green)
 box(-78,-36,0,24,28,6,white)
 for(let j=-4;j<=4;j++)for(let q of [-1,1])path([P(-78+j*5,-36,q*28),P(-78+j*5,-36,q*40)],green,2)
 const y=card?99-106*tap:91+15*sin(t*2)
 for(let j=0;j<3;j++)path(oval(30,-35+(y+35)*(j+1)/4,0,18+((t*30+j*11)%32)),green)
 box(0,y,0,89,52,5,white);box(-51,y+1,0,16,13,1,green)
 for(let j=0;j<3;j++)path([P(-10,y+2,22-j*12),P(70-j*10,y+2,22-j*12)],white,2)
 }
 c.restore()
 if(progress<1)path([[-250,410*progress-200],[250,410*progress-200]],green,1)
 if(card){
  out.setTransform(d,0,0,d,0,0);out.clearRect(0,0,w,h)
  const scale=Math.min(w/540,h/370)
  out.drawImage(surface,(w-540*scale)/2,(h-370*scale)/2,540*scale,370*scale)
  if(w>395&&kind!==3){
   for(const sign of [-1,1]){
    const count=Math.floor((w/2-255*scale)/6)
    for(let i=0;i<count;i++){
     const x=w/2+sign*(255*scale+i*6)
     const a=kind===0?4+28*Math.pow(Math.cos(i*.31+t*2),8)*Math.abs(Math.cos(i*.9+t)):4+(fault?32:12)*Math.sin(t*4+i*.45)**2
     out.fillStyle=a>22?'#e2081c':'#e2081c';out.fillRect(x,h/2-a/2,2,a)
    }
   }
  }
 }else typeset(w,h,d)
 }
 let dirty=true
 function loop(now){if(visible&&now-last>45){let moving=!document.documentElement.classList.contains('paused')&&!still
 if(moving)time+=Math.min(60,now-last)/1000
 if(moving||dirty)render();dirty=false;last=now}
 frame=requestAnimationFrame(loop)}
 const themeObserver=new MutationObserver(()=>dirty=true);themeObserver.observe(document.body,{attributes:true,attributeFilter:["style"]})
 const ro=new ResizeObserver(()=>dirty=true);ro.observe(host);frame=requestAnimationFrame(loop)
 return {set(v){progress=v;dirty=true},destroy(){cancelAnimationFrame(frame);io.disconnect();themeObserver.disconnect();ro.disconnect();el.remove()}}
}
