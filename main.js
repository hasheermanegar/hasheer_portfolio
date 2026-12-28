
import {identity} from './identity.js?v=lens17'
import {showSignal} from './site/signal.js?v=thread'
import {radioStudy} from './radio22.js'
let stop
const $=s=>document.querySelector(s),dialog=$('dialog')
fetch('site/content.json?v=lens17').then(r=>r.json()).then(({projects})=>{
function route(){
 stop?.();stop=null
 const p=projects.find(x=>'#'+x.repo===location.hash)
 dialog.classList.toggle('radio22',p?.repo==='dronedetectornet')
 if(!p){if(dialog.open)dialog.close();return}
 $('article').innerHTML='<div class="tag">'+p.tag+'</div><h3 id="project-title">'+p.name+'</h3><p>'+p.method+'</p><p>'+p.test+'</p><div class="tag">'+p.tech+'</div><a href="site/?v=studio24#'+p.repo+'">Open in terminal<svg class="link-arrow" aria-hidden="true" focusable="false" viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 15 5M5 5h10v10"/></svg></a>'
 dialog.setAttribute('aria-labelledby','project-title')
 if(!dialog.open)dialog.showModal()
 const slot=document.createElement('div')
 $('article h3').after(slot)
 stop=p.repo==='dronedetectornet'?radioStudy(slot):showSignal(slot,p.repo)
 dialog.scrollTop=0
}
dialog.onclose=()=>{stop?.();stop=null;if(projects.some(p=>'#'+p.repo===location.hash))history.replaceState(null,'','#projects')}
dialog.onclick=e=>{if(e.target===dialog&&!e.target.querySelector("article").contains(e.target))dialog.close()}
window.addEventListener('hashchange',route);route()
}).catch(()=>{document.querySelectorAll('.story,.ability a').forEach(a=>a.href='site/?v=studio24'+a.hash)})
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
document.documentElement.classList.toggle("paused",paused)
identity()

const main=$('main')
const items=[...main.querySelectorAll('section:not(#contact):not(#about) h2,.ability,.line')]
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

 }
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
