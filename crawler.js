(()=>{
const body=document.querySelector('#crawler'),title=body.parentElement,silk=document.querySelector('#silk')
const motion=matchMedia('(prefers-reduced-motion:reduce)')
const {sin,cos,PI,hypot,atan2}=Math,down=PI/2
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t
function ease(t){t=clamp(t);return t*t*(3-2*t)}
const legs=[]
// Hip, resting foot and raised femur positions in body coordinates.
for(const side of [-1,1]){
 for(const [i,[hip,x,y,kx,ky]] of [[11,44,22,23,21],[8,23,40,13,26],[4,-14,39,-5,24],[0,-42,27,-19,22]].entries()){
  const paths=['#610018','url(#limb)','#ff7963'].map((color,n)=>{
   const p=document.createElementNS(body.namespaceURI,'path')
   p.setAttribute('fill',n===2?'none':color)
   if(n!==1){p.setAttribute('stroke',color);p.setAttribute('stroke-width',n===0?1.2:.7)}
   body.querySelector('#legs').append(p)
   return p
  })
  legs.push({hip,x,y,kx,ky,side,paths,offset:((i+(side>0))%2)*.5+i*.048})
 }
}
let size,topY,bottomY,frame,start,route,total
function layout(){
 cancelAnimationFrame(frame)
 if(motion.matches)return
 const box=title.getBoundingClientRect()
 size=body.clientWidth
 topY=-box.top-window.scrollY-2
 bottomY=topY+document.body.offsetHeight+size
 const r=document.createRange(),node=title.firstChild
 const words=[...node.textContent.matchAll(/\S+/g)].map(m=>{
  r.setStart(node,m.index);r.setEnd(node,m.index+m[0].length)
  const b=r.getBoundingClientRect()
  return [b.left-box.left,b.top-box.top+b.height*.56,b.width,b.height]
 })
 route=[];total=0
 function add(x,y){
  const prev=route.at(-1)
  if(prev)total+=hypot(x-prev.x,y-prev.y)
  route.push({x,y,d:total})
 }
 words.forEach(([x,y,w,h],i)=>{
  if(i&&y-words[0][1]>h*.5){
   const prev=route.at(-1)
   for(let k=1;k<60;k++){
    const u=k/60
    add(mix(prev.x,x+w*.04,ease(u)),mix(prev.y,y-h*.11,u))
   }
  }
  for(let k=0;k<=100;k++){
   const u=k/100
   add(x+w*(.04+.94*u),y+h*(.065*sin(11*u+i)-.11*cos(6*u)-.028*cos(18*u)))
  }
 })
 // Unwrap headings at the turn between lines on a narrow screen.
 for(let i=0;i<route.length;i++){
  const a=route[Math.max(i-4,0)],b=route[Math.min(i+4,route.length-1)]
  const last=route[i-1]?.angle||0,delta=atan2(b.y-a.y,b.x-a.x)-last
  route[i].angle=last+atan2(sin(delta),cos(delta))
 }
 start??=performance.now()
 frame=requestAnimationFrame(draw)
}
function sample(d){
 let lo=0,hi=route.length-1
 while(hi-lo>1){const mid=(lo+hi)>>1;if(route[mid].d<d)lo=mid;else hi=mid}
 const a=route[lo],b=route[hi],u=(d-a.d)/(b.d-a.d)
 return {x:mix(a.x,b.x,u),y:mix(a.y,b.y,u),angle:mix(a.angle,b.angle,clamp(u))}
}
function thread(x,y,dx,dy,opacity){
 silk.style.opacity=.84*opacity
 silk.style.transform='translate('+x+'px,'+y+'px) rotate('+atan2(-dx,dy)+'rad) scaleY('+hypot(dx,dy)+')'
}
// During stance a foot stays at the same point on the lettering.
// During swing it lifts, folds inward, then reaches for its next foothold.
function leg(l,d,x,y,angle,walk,t){
 const {hip,x:fx,y:fy,kx,ky,side:s,paths,offset}=l
 const stride=size*.32,cycle=d/stride+offset,p=cycle-Math.floor(cycle)
 const swing=clamp((p-.61)/.39),lift=sin(PI*swing)
 const anchor=sample(d+stride*(.305-p+ease(swing)))
 const dx=(anchor.x-x)*100/size,dy=(anchor.y-y)*100/size
 const delta=anchor.angle-angle
 const tx=dx*cos(angle)+dy*sin(angle)+fx*cos(delta)-fy*s*sin(delta)
 const ty=s*(-dx*sin(angle)+dy*cos(angle)+fx*sin(delta))+fy*cos(delta)
 const flex=sin(4*t+offset*7)
 const endX=mix(fx*.86+flex*3,tx,walk)
 const endY=mix(fy*.76+flex*4,ty-lift*5,walk)
 const kneeX=kx+(endX-fx)*.47,kneeY=ky+lift*4+(1-walk)*flex
 const midX=mix(kneeX,endX,.65)+Math.sign(fx)*2
 const midY=mix(kneeY,endY,.65)+3
 const pts=[[hip,5,2.65],[kneeX,kneeY,2.05],[midX,midY,1.25],[endX,endY,.38]]
 const edge=sign=>pts.map(([a,b,r],i)=>{
  const prev=pts[Math.max(0,i-1)],next=pts[Math.min(3,i+1)]
  const q=atan2(next[1]-prev[1],next[0]-prev[0])
  return [a-sign*r*sin(q),s*(b+sign*r*cos(q))]
 })
 const front=edge(1),back=edge(-1)
 const shape='M'+front.join('L')+'L'+back.reverse().join('L')+'Z'
 paths[0].setAttribute('d',shape);paths[1].setAttribute('d',shape)
 paths[2].setAttribute('d','M'+hip+','+s*7+'L'+kneeX+','+s*(kneeY-1)+'L'+midX+','+s*midY)
}
function draw(now){
 const t=((now-start)/1000)%18
 const enter=ease((t-2.2)/.65),exit=ease((t-13.65)/.75)
 const u=clamp((t-2.85)/10.8)
 const progress=u-Math.sin(2*PI*u)*.045/PI
 const d=total*(progress-.014*sin(10*PI*progress)-.005*sin(22*PI*progress))
 let {x,y,angle}=sample(d)
 const walk=enter*(1-exit)
 const phase=2*PI*d/(size*.32)
 const bob=sin(phase)*size*.009*walk
 x-=sin(angle)*bob;y+=cos(angle)*bob
 if(t<2.85){
  const drop=ease(t/2.2),sway=sin(t*4)*sin(drop*PI)*size*.14
  const end=y-size*.13,settle=Math.max(0,t-2.2)
  y=mix(topY-size,end,drop)+size*(.13*enter+.1*sin(16*settle)*Math.exp(-7*settle))
  x+=sway
  angle=mix(down-atan2(sway,Math.max(1,y-topY)),angle,enter)
  const release=1-ease((t-2.25)/.6)
  thread(route[0].x,topY,sway*release,Math.max(0,y-topY-size*.2)*release,release)
 }else if(t>=13.65){
  const anchor=route.at(-1),drop=clamp((t-14.4)/2.85)
  const sway=size*.19*sin(7.5*drop)*sin(PI*drop)
  const travel=(bottomY-anchor.y-size*.22)*drop**1.36
  x=anchor.x+sway;y=anchor.y+size*.22*exit+travel
  angle=mix(angle,down-atan2(sway,travel+size*.2),exit)
  const retract=1-ease((t-17.25)/.7)
  thread(anchor.x,anchor.y,sway,travel*retract,retract)
 }else silk.style.opacity=0
 angle+=.022*sin(phase)*walk
 body.style.visibility='visible'
 body.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+angle+'rad)'
 for(const l of legs)leg(l,d,x,y,angle,walk,t)
 frame=requestAnimationFrame(draw)
}
document.fonts.ready.then(layout)
window.addEventListener('resize',layout)
motion.addEventListener('change',layout)
})()
