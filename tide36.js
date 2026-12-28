const canvas=document.querySelector('canvas'),g=canvas.getContext('2d',{alpha:false})
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){document.querySelector('time').textContent=clock.format(new Date())}
tick();setInterval(tick,1000)
const {sin,cos,exp,abs,PI,max,min,sqrt,floor}=Math,still=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,r,t=0,last=0,frame=0,x=0,y=0,tx=0,ty=0,seed=74
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const stars=Array.from({length:540},()=>[rand(),rand(),rand(),rand()])
const sky=document.createElement('canvas'),s=sky.getContext('2d')
const mirror=document.createElement('canvas'),m=mirror.getContext('2d',{willReadFrequently:true})
let skyPixels,rim
function resize(){
 w=innerWidth;h=innerHeight;r=min(2,devicePixelRatio,2100/w)
 canvas.width=sky.width=w*r;canvas.height=sky.height=h*r
 s.setTransform(r,0,0,r,0,0)
 const bg=s.createLinearGradient(0,0,0,h)
 ;['#030306','#09070d','#270913','#8d1521','#14060c','#040307'].forEach((c,i)=>bg.addColorStop(i/5,c))
 s.fillStyle=bg;s.fillRect(0,0,w,h)
 const radius=min(w*(w<720?.595:.41),h*.385)
 s.translate(w*.5,h*.575)
 function haze(radius,stops){
  const grad=s.createRadialGradient(0,0,0,0,0,radius)
  stops.forEach(([pos,color])=>grad.addColorStop(pos,color))
  s.fillStyle=grad;s.beginPath();s.arc(0,0,radius,0,2*PI);s.fill()
 }
 haze(radius*1.65,[[0,'#ff2317'],[.58,'#ff3613'],[.615,'#f91d0a9c'],[.69,'#da0c142e'],[1,'#ff151500']])
 haze(radius,[[0,'#08050a'],[.8,'#090509'],[.97,'#22060a'],[.993,'#842113'],[1,'#ff9b61']])
 s.beginPath();s.arc(0,0,radius,0,2*PI);s.strokeStyle='#ffad86';s.lineWidth=1.2;s.stroke()
 // Capture the exact sky reflected by the water, including the two contact points.
 const rise=.079*h
 rim=min(w*.448,sqrt(max(0,radius*radius-rise*rise)))
 s.translate(0,rise)
 s.save();s.scale(1,.13)
 haze(max(.68*w,.74*h),[[0,'#fc391971'],[.4,'#e018114a'],[1,'#ce161000']])
 s.restore()
 for(const direction of [-1,1]){
  s.save();s.translate(direction*rim,0);s.scale(1,.25)
  haze(radius*.47,[[0,'#fff8d9'],[.055,'#ffbd79e6'],[.27,'#ff420982'],[1,'#ff2d0000']])
  s.restore()
 }
 mirror.width=min(920,canvas.width);mirror.height=480
 m.drawImage(sky,0,0,mirror.width,mirror.height)
 skyPixels=m.getImageData(0,0,mirror.width,mirror.height).data
 request()
}
function render(){
 g.setTransform(1,0,0,1,0,0);g.drawImage(sky,0,0)
 g.setTransform(r,0,0,r,0,0)
 for(const [a,b,c,d] of stars){
  g.globalAlpha=(.6+.38*sin(t+d*65))*c
  g.fillStyle='#ffdfd1';g.fillRect(a*w+x*c*16,((b-t*d*.004)%1+1)%1*h+y*10,1.35*c+.25,1.35*c+.25)
 }
 g.globalAlpha=1
 waterline()
}
const surface=document.createElement('canvas'),ctx=surface.getContext('2d',{alpha:false})
const field=Float32Array.from({length:65536},()=>rand()*2-1)
function noise(a,b){
 const i=floor(a),j=floor(b)
 let u=a-i,v=b-j
 u*=u*(3-2*u);v*=v*(3-2*v)
 const a0=(j&255)*256,a1=((j+1)&255)*256,l=i&255,m=(i+1)&255
 return (field[a0+l]*(1-u)+field[a0+m]*u)*(1-v)+(field[a1+l]*(1-u)+field[a1+m]*u)*v
}
let pixels
function waterline(){
 const top=Math.round(h*.654*r),height=canvas.height-top
 const W=min(780,canvas.width),H=min(390,height)
 if(surface.width!==W||surface.height!==H||!pixels){
  surface.width=W;surface.height=H;pixels=ctx.createImageData(W,H)
 }
 const data=pixels.data,aspect=w/h
 let ptr=0
 for(let j=0;j<H;j++){
  const z=j/H,depth=1/(.14+z),distance=depth*19+t*1.35
  const fog=exp(-z*32),fade=(1-z*.64)*(1-.95*z**3)
  const spread=.028+.15*z+.025*fog
  const sway=.018*sin(7*z+t*.54)+x*.032*z
  for(let i=0;i<W;i++){
   const u=(i/W-.5)*aspect
   const a=u*depth*10.5
   const swell=noise(a*.44+t*.19,distance*.45)
   const ripple=noise(a+t*.38,distance+1.7*swell)+.58*noise(a*2.55-t*.42,distance*2.8+swell)+.26*noise(a*5.4+t*.71,distance*6)
   const wave=ripple*.7+swell*.42
   const rough=(.005+.075*z)*(1-fog)
   const sx=i/W+rough*(swell+.28*ripple)/aspect
   const sy=.654-.346*z-rough*(wave*1.65+.2*sin(distance))
   const col=min(mirror.width-1,max(0,floor(sx*mirror.width)))
   const row=min(479,max(0,floor(sy*480)))
   const p=(row*mirror.width+col)*4
   const spec=max(0,1-abs(wave-.21+y*.04)*2.55)**3
   const slope=.4+.15*wave+.45*spec
   const brightness=fade*(fog+(1-fog)*slope)
   const dx=(abs(u+sway*.34+swell*rough)-rim/h*(1-.32*z*z))/spread
   const rimLight=1/(1+dx*dx)
   const center=1/(1+((u+sway+wave*.04)/(.045+z*.11))**2)
   const gleam=fade*(1-fog)*(.025+.27*center+.98*rimLight)*(.14+spec*1.74)
   data[ptr++]=4+brightness*skyPixels[p]+gleam*255
   data[ptr++]=3+brightness*skyPixels[p+1]+gleam*51+max(0,gleam-.6)*106
   data[ptr++]=7+brightness*skyPixels[p+2]+gleam*30+max(0,gleam-.78)*90
   data[ptr++]=255
  }
 }
 ctx.putImageData(pixels,0,0)
 g.setTransform(1,0,0,1,0,0)
 g.drawImage(surface,0,top,canvas.width,height)
 g.save()
 g.globalCompositeOperation='screen'
 for(const sign of [-1,1]){
  g.save();g.translate((w/2+rim*sign)*r,top);g.scale(r,.04*r)
  const width=min(w*.38,300)
  const f=g.createRadialGradient(0,0,0,0,0,width)
  f.addColorStop(0,'#fff9bf');f.addColorStop(.24,'#ff6928bb');f.addColorStop(1,'#ff150000')
  g.fillStyle=f;g.fillRect(-width,-width,width*2,width*2)
  g.restore()
 }
 g.restore()
}
function request(){if(!frame)frame=requestAnimationFrame(update)}
function update(now){
 frame=0
 if(!still.matches&&now-last<32){request();return}
 t+=still.matches?0:min(.09,(now-last)/1000);last=now
 x+=(tx-x)*.055;y+=(ty-y)*.055;render()
 if(!still.matches&&!document.hidden)request()
}
window.addEventListener('pointermove',e=>{tx=e.clientX/w*2-1;ty=e.clientY/h*2-1})
window.addEventListener('pointerup',e=>{if(e.pointerType==='touch')tx=ty=0})
document.addEventListener('visibilitychange',request);still.onchange=request;window.addEventListener('resize',resize);resize()
