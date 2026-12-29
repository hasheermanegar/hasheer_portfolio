const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false})
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){document.querySelector('time').textContent=clock.format(new Date())}
tick();setInterval(tick,1000)

const motion=matchMedia('(prefers-reduced-motion:reduce)')
const {sin,cos,PI,min,max,exp}=Math
const title=document.querySelector('h1')
const mask=document.createElement('canvas'),ink=mask.getContext('2d',{willReadFrequently:true})
let w,h,points=[],last=0,frame=0,t=0,px=-500,py=-500,active=0,mx=0,my=0,shade,unit
const rnd=Math.random,clamp=v=>max(0,min(1,v)),smooth=v=>v*v*(3-2*v)
const space=Array.from({length:1400},()=>[rnd()-.5,rnd()-.5,rnd(),rnd()])
function resize(){
 w=innerWidth;h=innerHeight
 const ratio=min(2,devicePixelRatio,Math.sqrt(3200000/(w*h)))
 canvas.width=w*ratio;canvas.height=h*ratio
 ctx.setTransform(ratio,0,0,ratio,0,0)
 shade=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,max(w,h)*.68)
 shade.addColorStop(0,'#17191e');shade.addColorStop(.53,'#090a0c');shade.addColorStop(1,'#030304')
 // Sample the actual heading font and line breaks at this viewport size.
 const style=getComputedStyle(title),font=parseFloat(style.fontSize)
 const lines=title.innerText.split(' '),range=document.createRange()
 range.selectNodeContents(title.firstChild)
 const boxes=Array.from(range.getClientRects())
 const rows=boxes.length===1?[title.textContent]:lines
 const lineHeight=parseFloat(style.lineHeight)
 mask.width=Math.ceil(w*2);mask.height=Math.ceil(lineHeight*2*(rows.length+1))
 ink.scale(2,2);ink.fillStyle='white';ink.font=style.fontWeight+' '+font+'px '+style.fontFamily
 ink.letterSpacing=style.letterSpacing;ink.textAlign='center';ink.textBaseline='middle'
 rows.forEach((line,i)=>ink.fillText(line,w/2,(i+1)*lineHeight))
 const pixels=ink.getImageData(0,0,mask.width,mask.height).data
 const center=title.getBoundingClientRect()
 const step=max(1.25,font/54),offset=center.top+center.height/2-mask.height/4
 unit=min(130,w*.21)
 points=[]
 for(let y=0;y<mask.height/2;y+=step)for(let x=0;x<w;x+=step){
  const X=x+rnd()*step,Y=y+rnd()*step
  if(pixels[((Y*2|0)*mask.width+(X*2|0))*4+3]>100){
   const a=rnd()*PI*2
   points.push({x:X-w/2,y:Y+offset-h/2,z:rnd(),a,b:rnd(),k:rnd(),s:step*(.48+rnd()*.65),kick:0})
  }
 }
 request()
}
function spark(x,y,r,strength){
 const halo=ctx.createRadialGradient(x,y,0,x,y,r)
 halo.addColorStop(0,'rgba(255,255,255,'+strength+')')
 halo.addColorStop(.12,'rgba(204,226,255,'+strength*.27+')')
 halo.addColorStop(1,'rgba(151,185,237,0)')
 ctx.fillStyle=halo;ctx.fillRect(x-r,y-r,2*r,2*r)
}
const link=document.querySelector('.name48')
let press=null,charge=0,blockClick=false
const trail=[]
function draw(now){
 frame=0
 if(!motion.matches&&now-last<22){request();return}
 const elapsed=last?(now-last)/1000:0;last=now;const dt=min(.1,elapsed)
 if(!motion.matches)t+=elapsed
 const T=motion.matches?5:t
 const intro=1-smooth(clamp((T-.1)/3.05)),cycle=(T+7)%13
 const sweep=cycle*.41-.42
 active=press?1:max(0,active-dt*1.45)
 charge+=((press?1:0)-charge)*(1-exp(-dt*(press?4:5)))
 const reach=unit*(1+charge*1.5)
 while(trail.length&&now-trail[0].at>650)trail.shift()
 mx+=((px/w-.5)*active-mx)*dt*3;my+=((py/h-.5)*active-my)*dt*3
 ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
 ctx.fillStyle='#dce6f6'
 for(const [a,b,z,k] of space){
  const depth=(z+T*.025+.19*(1-intro))%1
  const scale=1/(1.12-depth)
  const x=w/2+(a*w+mx*18+sin(T*.3+k*20)*8)*scale
  const y=h/2+(b*h+my*18+cos(T*.23+k*20)*8)*scale
  const s=min(2.4,.35*scale+.25)
  ctx.globalAlpha=clamp(depth*2)*clamp((1-depth)*4)*(.17+.49*k)
  ctx.fillRect(x,y,s,s)
 }
 ctx.globalAlpha=1
 if(motion.matches){title.style.opacity=1;return}
 const sweepOn=cycle<3.7
 title.style.opacity=.26+.69*smooth(clamp((T-1.35)/1.55))
 const cutX=px,cutY=py
 const masks=[]
 const bounds=title.getBoundingClientRect()
 for(const mark of trail){
  const opacity=clamp((now-mark.at)/650)
  masks.push('radial-gradient(circle at '+(mark.x-bounds.left)+'px '+(mark.y-bounds.top)+'px,rgba(0,0,0,'+opacity+'),black '+unit+'px)')
 }
 if(active>0)masks.push('radial-gradient(circle at '+(cutX-bounds.left)+'px '+(cutY-bounds.top)+'px,rgba(0,0,0,'+(1-active)+'),black '+reach+'px)')
 if(sweepOn)masks.push('linear-gradient(100deg,black '+(sweep*100-13)+'%,#0002 '+sweep*100+'%,black '+(sweep*100+13)+'%)')
 title.style.maskImage=masks.join(',')||'none';title.style.maskComposite='intersect'
 ctx.fillStyle='#eef5ff'
 for(const p of points){
  const X=p.x+w/2,Y=p.y+h/2
  const dx=X-px,dy=Y-py,dist=dx*dx+dy*dy
  const touch=active*max(0,1-dist/(reach*reach))
  if(touch>=p.kick){p.dx=dx;p.dy=dy}
  p.kick=max(touch,p.kick*exp(-dt*4.4))
  const wave=sweepOn?max(0,1-Math.abs(.5+p.x/bounds.width+.17*p.y/bounds.width-sweep)*6):0
  const launch=1-smooth(clamp((T-.65*(p.x/w+.5)-.62*p.b)/1.94))
  const drift=p.b<.08?((T*.145+p.z)%1):0
  const amount=launch+wave*wave*(.08+.32*p.b)+p.kick*.7+drift*.52
  if(amount<.001&&p.k>.29)continue
  const a=p.a+amount*2.3+T*.36+charge*p.kick*3.5
  const D=1/max(.15,1-amount*(p.z-.42)*1.55)
  const spread=amount*unit*(.18+1.65*p.k)
  const sx=w/2+(p.x+spread*cos(a)+(p.dx||0)*p.kick+launch*w*.37*sin(p.a*2+launch*3))*D
  const sy=h/2+(p.y+spread*sin(a)+(p.dy||0)*p.kick+launch*h*.48*cos(p.a+launch*2)-drift*unit*1.15)*D
  const size=min(3,p.s*D)
  ctx.globalAlpha=drift&&!wave&&!p.kick&&!launch?(1-drift)*.6:clamp(.16+amount*1.7+wave*.67)*(.4+.6*p.k)
  ctx.fillRect(sx,sy,size,size)
 }
 ctx.globalAlpha=1
 if(sweepOn)spark(bounds.left+bounds.width*sweep,h/2,unit*1.4,.14)
 if(active)spark(px,py,unit,active*.21+charge*.15)
 request()
}
function request(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
function interact(e){
 if(!e.isPrimary||motion.matches)return
 px=e.clientX;py=e.clientY;active=1
 if(press&&press.id===e.pointerId){
  if(Math.hypot(px-press.x,py-press.y)>9)blockClick=true
  const prev=trail[trail.length-1]
  if(!prev||Math.hypot(px-prev.x,py-prev.y)>unit*.34){
   trail.push({x:px,y:py,at:performance.now()})
   if(trail.length>7)trail.shift()
  }
 }
}
link.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 blockClick=false
 press={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now()}
 link.setPointerCapture(e.pointerId)
})
function release(e){
 if(!press||press.id!==e.pointerId)return
 if(e.type==='pointercancel'||performance.now()-press.at>430||Math.hypot(e.clientX-press.x,e.clientY-press.y)>9)blockClick=true
 press=null
}
link.addEventListener('pointerup',release)
link.addEventListener('pointercancel',release)
link.addEventListener('lostpointercapture',release)
link.addEventListener('click',e=>{
 if(e.detail&&blockClick)e.preventDefault()
 blockClick=false
})
window.addEventListener('blur',()=>{press=null;active=0;trail.length=0})

window.addEventListener('pointermove',interact)
window.addEventListener('pointerdown',interact)
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{last=0;request()})
motion.onchange=()=>{title.style.maskImage='none';request()}
document.fonts.ready.then(resize)