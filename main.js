
import {plots} from "./plots.js?v=thread"
import {portrait} from './portrait.js?v=fold28'
import {showSignal} from './site/signal.js?v=thread'
let stop
const $=s=>document.querySelector(s),dialog=$('dialog')
fetch('site/content.json').then(r=>r.json()).then(({projects})=>{
function route(){
 stop?.();stop=null
 const p=projects.find(x=>'#'+x.repo===location.hash)
 if(!p){if(dialog.open)dialog.close();return}
 $('article').innerHTML='<div class="tag">'+p.tag+'</div><h3 id="project-title">'+p.name+'</h3><p>'+p.method+'</p><p>'+p.test+'</p><div class="tag">'+p.tech+'</div><a href="site/#'+p.repo+'">View in editor<svg class="link-arrow" aria-hidden="true" focusable="false" viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 15 5M5 5h10v10"/></svg></a>'
 dialog.setAttribute('aria-labelledby','project-title')
 if(!dialog.open)dialog.showModal()
 const slot=document.createElement('div')
 $('article h3').after(slot)
 stop=showSignal(slot,p.repo)
 dialog.scrollTop=0
}
dialog.onclose=()=>{stop?.();stop=null;if(projects.some(p=>'#'+p.repo===location.hash))history.replaceState(null,'','#projects')}
dialog.onclick=e=>{if(e.target===dialog&&!e.target.querySelector("article").contains(e.target))dialog.close()}
window.addEventListener('hashchange',route);route()
}).catch(()=>{document.querySelectorAll('.story,.ability a').forEach(a=>a.href='site/'+a.hash)})
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
document.documentElement.classList.toggle("paused",paused)
portrait()
plots()
const main=$('main'),contact=$('#contact')
const items=[...main.querySelectorAll('section h2,.story,.ability,.line')]
const clamp=v=>Math.min(1,Math.max(0,v)),ease=x=>x*x*(3-2*x)
let frame=0
function layout(){queue()}
function paint(){
 frame=0
 if(paused)return
 const h=innerHeight

 const rows=items.map(node=>[node,node.getBoundingClientRect().top])
 for(const [node,top] of rows){
  const delay=node.matches('.story:nth-child(even),.ability:nth-child(even)')&&innerWidth>740?50:0
  const f=ease(clamp((h-top-delay)/Math.min(h*.32,240)))
  node.style.opacity=.12+.88*f
  node.style.transform=f===1?'none':'translateY('+36*(1-f)+'px) scale('+(.976+.024*f)+')'
  if(node.matches('.story')){
   const model=node.querySelector('.scene')
   model.style.transform='translateY('+24*(1-f)+'px) scale('+(.8+.2*f)+')'
  }
 }
 const p=ease(clamp((h-contact.getBoundingClientRect().top)/Math.min(.65*h,contact.offsetHeight*.9)))
 contact.style.clipPath='circle('+125*p+'% at 50% 100%)'
}
function queue(){if(!frame)frame=requestAnimationFrame(paint)}
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',layout)
new ResizeObserver(layout).observe(main)
document.fonts.ready.then(layout)
layout()

addEventListener('keydown',e=>{
 if(e.key==='Enter' && e.target===document.body && !dialog.open &&
    !e.repeat && !e.altKey && !e.metaKey && !e.ctrlKey && !e.shiftKey){
  e.preventDefault()
  $('.terminal').click()
 }
})
const reveal=$('.reveal')
let x=54,y=34
function spot(a,b){
 x=Math.max(0,Math.min(100,a));y=Math.max(0,Math.min(100,b))
 reveal.style.setProperty('--x',x+'%')
 reveal.style.setProperty('--y',y+'%')
 reveal.classList.add('looking')
}
function point(e){
 const r=reveal.getBoundingClientRect()
 spot(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height)
}
function cover(){reveal.classList.remove('looking')}
reveal.onpointerdown=e=>{if(e.pointerType==='touch')reveal.setPointerCapture(e.pointerId);point(e)}
reveal.onpointermove=point
reveal.onpointerleave=reveal.onpointercancel=reveal.onblur=cover
reveal.onpointerup=e=>{if(e.pointerType!=='mouse')cover()}
reveal.onfocus=()=>{if(reveal.matches(':focus-visible'))spot(42,34)}
reveal.onkeydown=e=>{
 if(e.key==='Escape')return cover()
 const delta={ArrowUp:[0,-4],ArrowDown:[0,4],ArrowLeft:[-4,0],ArrowRight:[4,0]}[e.key]
 if(delta){e.preventDefault();spot(x+delta[0],y+delta[1])}
}
reveal.onclick=e=>{if(!e.detail)spot(x<54?65:42,34)}
