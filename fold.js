const intro=document.querySelector('.intro')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const title=intro.querySelector('h1')
const first=title.firstChild,second=title.querySelector('em').firstChild
const letters=[]
title.setAttribute('aria-label','Hasheer Manegar.')
function split(node){
 const pieces=[...node.data].map(char=>{
  const el=document.createElement('span')
  el.className='leaf';el.textContent=char;el.setAttribute('aria-hidden','true')
  letters.push(el)
  return el
 })
 node.replaceWith(...pieces)
}
split(first);split(second)
function entrance(){
 if(reduce.matches)return
 letters.forEach((letter,i)=>{
  const s=i<7?1:-1
  letter.animate([
   {transform:'translate3d(0,11px,-120px) rotateX(-86deg) rotateY('+s*35+'deg)',opacity:0,color:'#df0a24'},
   {transform:'translate3d(0,-3px,14px) rotateX(7deg)',opacity:1,color:'#fff',textShadow:'0 1px #991226,0 3px #771124,0 5px #41081a',offset:.68},
   {transform:'translate3d(0,0,0) rotateX(0deg)',opacity:1,color:'#fff',textShadow:'0 0 transparent'}
  ],{duration:850,delay:70+i*44,easing:'cubic-bezier(.2,.66,.22,1)',fill:'backwards'})
 })
}
entrance()
document.querySelector('.replay').addEventListener('click',entrance)
