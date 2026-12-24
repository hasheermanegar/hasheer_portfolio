export async function portrait(){
 const figure=document.querySelector('.portrait figure')
 const canvas=figure.querySelector('canvas'),ctx=canvas.getContext('2d')
 const source=new Uint8Array(await (await fetch('portrait.bin')).arrayBuffer())
 const size=canvas.width
 function layer(){
  const c=document.createElement('canvas');c.width=c.height=size
  const g=c.getContext('2d');g.font='bold 15px monospace';g.textBaseline='middle'
  return g
 }
 const base=layer()
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
 const sample=(x,y)=>source[clamp(Math.floor(y),0,499)*500+clamp(Math.floor(x),0,499)]/255
 const cells=[]
 let seed=712
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const symbols='.:;+=it1xX%8#@'
 for(let y=6;y<size;y+=13)for(let x=0;x<size;x+=8){
  const u=(x+4)*500/size,v=y*500/size
  if(!sample(u,v))continue
  let l=0,b=0
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){l+=sample(u+i,v+j);b+=sample(u+5*i,v+5*j)}
  l/=9;b/=9
  const k=clamp(l+.65*(l-b)),edge=clamp(Math.abs(l-b)*3)
  const ch=symbols[Math.round(k*(symbols.length-1))]
  const mix=clamp((x-940)/200+.08*Math.sin(y*.012))
  const cold=[54+201*k,54+201*k,54+201*k],warm=[156+99*k,4+34*k*k,12+43*k*k]
  const angle=rand()*Math.PI*2
  const radius=200+rand()*510
  cells.push([x,y,720+radius*Math.cos(angle),700+radius*Math.sin(angle),.24*rand()+.24*y/size,rand()*420-210])
  base.fillStyle='rgb('+cold.map((c,i)=>c*(1-mix)+warm[i]*mix).join(',')+')'
  base.globalAlpha=clamp(.61+.51*k+.28*edge)
  base.fillText(ch,x,y)
 }
 let frame=0,last=0
 let start=performance.now(),scatter=0,target=0,loop=false,timer=0,visible=false
 function cancelIdle(){clearTimeout(timer);timer=0}
 const stillMode=()=>document.documentElement.classList.contains('paused')
 function idle(){
  if(timer)return
  if(!visible||document.hidden||stillMode()||target>0)return
  timer=setTimeout(()=>{timer=0;
   if(!visible||document.hidden||target>0)return
   loop=true;start=performance.now();queue()
  },15000)
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.5
  if(visible)queue()
  else cancelIdle()
 },{threshold:.5}).observe(figure)
 document.addEventListener('visibilitychange',()=>{cancelIdle();if(!document.hidden)queue()})
 function scroll(){
  const r=figure.getBoundingClientRect()
  target=clamp((80-r.top)/(r.height*.79))
  queue()
 }
 addEventListener('scroll',scroll,{passive:true})
 addEventListener('resize',scroll)
 const replay=document.querySelector('.replay')
 replay.onclick=()=>{cancelIdle();loop=true;start=performance.now();queue()}
 scroll()
 function draw(t){
  frame=0
  const still=document.documentElement.classList.contains('paused')
  const step=still?1:1-Math.exp(-Math.min(65,t-last)/42)
  last=t
  ctx.clearRect(0,0,size,size)
  scatter=still?0:scatter+(target-scatter)*step
  if(Math.abs(scatter-target)<.002)scatter=still?0:target
  const elapsed=t-start
  const phase=loop&&elapsed<900?1-clamp(elapsed/900):clamp((elapsed-(loop?900:0))/2400)
  const progress=still?1:Math.min(phase,1-scatter)
  if(progress<1){
   ctx.imageSmoothingEnabled=false
   for(const [a,b,sx,sy,delay,arc] of cells){
    let q=clamp((progress-delay)/.52)
    q=q*q*(3-2*q)
    const dx=sx+(a-sx)*q+arc*4*q*(1-q)
    const dy=sy+(b-sy)*q-180*q*(1-q)
    ctx.globalAlpha=.47+.53*q
    ctx.drawImage(base.canvas,a,b-6,8,13,Math.round(dx),Math.round(dy)-6,8,13)
   }
   ctx.imageSmoothingEnabled=true
   ctx.globalAlpha=1
   cancelIdle()
   if(phase<1||scatter!==target)queue()
   return
  }
  ctx.drawImage(base.canvas,0,0);idle()
  const scan=(elapsed-(loop?3300:2400))/1900
  if(!still&&visible&&scan>=0&&scan<1){
   const y=scan*(size+180)-90
   const band=ctx.createLinearGradient(0,y-85,0,y+5)
   band.addColorStop(0,"transparent")
   band.addColorStop(.94,"#ff142b88")
   band.addColorStop(.96,"#ffb9bc")
   band.addColorStop(1,"transparent")
   ctx.save();ctx.globalCompositeOperation="source-atop";ctx.fillStyle=band
   ctx.fillRect(0,y-85,size,90);ctx.restore();queue()
  }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
}
