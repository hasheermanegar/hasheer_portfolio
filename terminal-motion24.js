export const ids=['dronedetectornet','neuroops','ecg-ppg','nexatag']
export const titles=['DroneDetectorNet','NeuroOps','Cardiac monitoring','NexaTag']
const {cos,sin,PI,abs,exp}=Math, tau=PI*2,reduce=matchMedia('(prefers-reduced-motion:reduce)')
const red='#ff163b',white='#f7f7ff'

export function model(host,repo,manual=false,caption=null){
 const id=ids.indexOf(repo)
 const canvas=document.createElement(id===0?'img':'canvas')
 canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain;position:static'
 host.replaceChildren(canvas)
 function set(progress){
   canvas.style.clipPath='inset(0 '+(100-progress*100)+'% 0 0)'
   if(caption && id===0)caption.textContent='RF TRACKING'
 }
 set(manual&&!reduce.matches?0:1)
 if(id===0){
   canvas.alt=titles[0]
   canvas.src=new URL('./air22.svg',import.meta.url).href
   return {set,destroy(){canvas.remove()}}
 }
 canvas.width=900;canvas.height=450
 const g=canvas.getContext('2d')
 let x=0,target=0,prev=-100,request=0,visible=false,painted=false
 canvas.onpointermove=e=>target=(e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth-.5
 canvas.onpointerleave=()=>target=0
 function path(points,color,width=1,fill){
 g.beginPath();for(const p of points)g.lineTo(...p)
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function dot([a,b],r,c){g.beginPath();g.arc(a,b,r,0,tau);g.fillStyle=c;g.fill()}
 function shine([a,b],r,c){const grad=g.createRadialGradient(a,b,0,a,b,r);grad.addColorStop(0,c);grad.addColorStop(1,'transparent');dot([a,b],r,grad)}
 function metal(...colors){let grad=g.createLinearGradient(-350,-160,300,140);colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad}
 function draw(ms){
 request=0;if(painted&&(!visible||document.hidden))return;painted=true
 if(visible&&!reduce.matches)request=requestAnimationFrame(draw)
 if(ms-prev<32&&!reduce.matches)return
 prev=ms;x+=(target-x)*.075
 const t=reduce.matches?2:ms/1000
 if(caption){
   const status=id===1?(t%5<2.5?'ANOMALY DETECTED':t%5<3.5?'RECOVERED':'MONITORING'):id===2?'ECG + PPG':sin(t*3.3)<-.44?'TAG VERIFIED':'READING TAG'
   if(caption.textContent!==status)caption.textContent=status
 }
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height)
 g.translate(canvas.width/2,canvas.height/2)
 const angle=.7+.15*sin(t*.57)+x*.72,co=cos(angle),si=sin(angle)
 const P=(a,b,h=0)=>[a*co-b*si,(a*si+b*co)*.47-h]
 function panel(w,d,h,th,top,rim,side,a=0,b=0){
 const pts=[[a-w,b-d],[a+w,b-d],[a+w,b+d],[a-w,b+d]]
 const face=pts.map(p=>P(...p,h)),bottom=pts.map(p=>P(...p,h-th))
 for(let i=1;i<3;i++)path([face[i],bottom[i],bottom[i+1],face[i+1]],rim,1.6,side)
 path(face,rim,2,top)
 }
 const steel=metal('#141419','#8e929b','#161619','#44454c','#141519','#c9cbd4','#22242a'),slate=metal('#0b0b10','#2d2d32','#121216','#434449','#09090d')
 if(id===1){
 // Service graph with an isolated fault and a temporary alternate path.
 const nodes=[]
 for(let k=0;k<5;k++)for(let j=0;j<5;j++){
  let u=t*.5+j*tau/5+k*.44
  nodes.push([(k-2)*137+sin(u)*35,cos(u)*118+23*sin(k+t),sin(u)])
 }
 const fault=t%5<2.5
 for(let i=0;i<20;i++)for(let k=0;k<2;k++){
  const n=5*(1+Math.floor(i/5))+(i+k)%5
  const a=nodes[i],b=nodes[n],bad=fault&&(i===12||n===12)
  path([a,b],bad?red:'#babac554',bad?2.4:1.6)
  const f=(t*1.2+i*.2+k*.62)%1
  if(!bad)dot([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])],3.5,white)
 }
 if(fault){
  const a=nodes[7],b=nodes[17],m=[0,-185]
  path([a,m,b],'#ff425f',2)
  const f=(t*1.5)%1,z=f<.5?a:m,w=f<.5?m:b
  dot([z[0]+(f*2%1)*(w[0]-z[0]),z[1]+(f*2%1)*(w[1]-z[1])],5,white)
 }
 nodes.forEach(([a,b,z],i)=>{
  const c=i===12&&fault?red:white,r=7+z*3
  shine([a,b],i===12?45:21,i===12&&fault?'#ff0e36cc':'#ffffff40')
  dot([a,b],r,c);dot([a,b],r*.55,'#121217')
 })
 g.font='20px Plex,monospace';g.textAlign='center';g.fillStyle=fault?'#ff536a':white
 g.fillText(fault?'FAULT DETECTED   /   REROUTING':'SERVICES ONLINE',0,200)
 }else if(id===2){

 // Schematic signals with a fixed 200 ms pulse arrival delay.
 const bell=(v,w)=>exp(-((v/w)**2)),speed=210
 const shift=(t*speed)%210,base=-322
 g.textAlign='left';g.font='27px Plex,monospace'
 for(let j=0;j<2;j++){
  const y=j?125:-45,c=j?white:'#ff3151'
  g.fillStyle=c;g.fillText(j?'PPG':'ECG',-418,y-26)
  for(let i=0;i<=6;i++)path([[base,y-104+i*22],[400,y-104+i*22]],'#29292d',1)
  for(let i=0;i<35;i++)path([[base+i*21,y-104],[base+i*21,y+28]],i%5?'#232326':'#333338',1)
  const pts=[]
  for(let i=0;i<=722;i++){
   const u=((i+shift)/speed)%1
   const a=j?70*bell(u-.49,u<.49?.103:.158)+15*bell(u-.75,.07):11*bell(u-.11,.045)-14*bell(u-.25,.018)+94*bell(u-.29,.018)-23*bell(u-.33,.023)+23*bell(u-.57,.078)
   pts.push([base+i,y-a])
  }
  g.save();g.shadowBlur=12;g.shadowColor=j?'#ffffff44':'#ff003977';path(pts,c,3.8);g.restore()
 }
 const left=base+210*.29-shift
 for(let i=0;i<5;i++){
  const a=left+210*i,b=a+42
  if(a<base||b>400)continue
  g.fillStyle='#ff35571a';g.fillRect(a,-139,42,194)
  g.setLineDash([5,6]);path([[a,-139],[a,55]],'#ff496ca0',1.6);path([[b,-139],[b,55]],'#ffffff88',1.6);g.setLineDash([])
  dot([a,-139],5,red);dot([b,55],5,white)
 }
 g.fillStyle='#c2c2c6';g.textAlign='center';g.font='27px Plex,monospace'
 g.fillText('SIMULATED PULSE DELAY   /   200 ms',0,205)
 }else{
 panel(166,111,-33,32,slate,'#bbb',steel)
 for(let i=0;i<9;i++)panel(93-i*5,88-i*5,-30,0,'transparent',red,'transparent',53,0)
 panel(42,65,-18,11,'#101014','#777','#333',-103,0)
 const gap=(1+sin(t*3.3))/2
 for(let i=1;i<4;i++){g.beginPath();g.ellipse(63,56-i*27,16+i*18,9+i*7,0,0,tau);g.strokeStyle='rgba(255,25,50,'+(1-gap)+')';g.lineWidth=3;g.stroke()}
 panel(109,69,55+gap*77,6,'#e6e5df',white,'#777',gap*110,0)
 panel(109,12,56+gap*77,0,'#16161b','#222','#222',gap*110,-34)
 dot(P(gap*110+75,36,59+gap*77),12,red)
 }
 }
 draw(2000);prev=-100

 const start=()=>{if(visible&&!request)request=requestAnimationFrame(draw)}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()})
 observer.observe(canvas)
 document.addEventListener('visibilitychange',start)
 reduce.addEventListener('change',start)
 return {set,destroy(){
   observer.disconnect();cancelAnimationFrame(request)
   document.removeEventListener('visibilitychange',start)
   reduce.removeEventListener('change',start)
   canvas.remove()
 }}
}
