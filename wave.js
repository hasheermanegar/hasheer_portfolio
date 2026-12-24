const clock=document.querySelector('time')
const format=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function tick(){clock.textContent=format.format(new Date())+' IST'}
tick();setInterval(tick,10000)
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,frame,last=-100,shift=0,target=0
function draw(ms){
 if(!still.matches)frame=requestAnimationFrame(draw)
 if(ms-last<33)return
 last=ms
 shift+=(target-shift)*.04
 const t=still.matches?0:ms*.00036+shift
 ctx.clearRect(0,0,w,h)
 ctx.globalCompositeOperation='lighter'
 const n=Math.min(370,Math.ceil(w/4.5))
 for(let j=0;j<82;j++){
  const z=j/81,bright=Math.pow(Math.cos(z*5+t*.33),6)
  ctx.beginPath()
  for(let i=0;i<=n;i++){
   const u=i/n,x=u*w
   const y=h*(.79+z*.155+(.063+.17*Math.pow(2*u-1,2))*Math.sin(6.7*u+3.7*z+t)+.055*Math.sin(u*12-4*z-t*.8)+.022*Math.cos(17*u+7*z+t))
   ctx.lineTo(x,y)
  }
  ctx.strokeStyle='rgba(255,17,36,'+(.13+.37*bright)+')'
  ctx.lineWidth=.65;ctx.stroke()
  ctx.strokeStyle='rgba(255,61,65,'+(.44+.5*bright)+')'
  ctx.setLineDash([1.3,5+z*4]);ctx.lineWidth=1.6;ctx.stroke();ctx.setLineDash([])
 }
}
function resize(){
 cancelAnimationFrame(frame)
 const d=Math.min(devicePixelRatio,2)
 w=canvas.clientWidth;h=canvas.clientHeight
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
 last=-100;draw(performance.now())
}
addEventListener('pointermove',e=>target=e.clientX/w-.5)
addEventListener('resize',resize);still.addEventListener('change',resize);resize()
