(()=>{
const spider=document.createElement('div')
spider.className='silk-pointer'
spider.setAttribute('aria-hidden','true')
spider.innerHTML='<svg viewBox="-60 -60 120 120"><g transform="scale(-1 1)"><g class="silk0" transform="rotate(2.324)"><path d="M5 -5L17 -15 21 -30 32 -38" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M5 -5L17 -15 21 -30 32 -38" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M21 -30L32 -38" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk1" transform="rotate(-3.429)"><path d="M7 -1L26 -8 38 -24 48 -24" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M7 -1L26 -8 38 -24 48 -24" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M38 -24L48 -24" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk2" transform="rotate(1.781)"><path d="M6 4L25 7 37 22 46 19" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M6 4L25 7 37 22 46 19" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M37 22L46 19" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk3" transform="rotate(-3.711)"><path d="M4 8L17 19 21 34 30 41" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M4 8L17 19 21 34 30 41" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M21 34L30 41" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g></g><g transform="scale(1 1)"><g class="silk4" transform="rotate(-2.324)"><path d="M5 -5L17 -15 21 -30 32 -38" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M5 -5L17 -15 21 -30 32 -38" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M21 -30L32 -38" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk5" transform="rotate(-3.061)"><path d="M7 -1L26 -8 38 -24 48 -24" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M7 -1L26 -8 38 -24 48 -24" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M38 -24L48 -24" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk6" transform="rotate(-2.809)"><path d="M6 4L25 7 37 22 46 19" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M6 4L25 7 37 22 46 19" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M37 22L46 19" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><g class="silk7" transform="rotate(-2.617)"><path d="M4 8L17 19 21 34 30 41" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="1"/><path d="M4 8L17 19 21 34 30 41" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.76"/><path d="M21 34L30 41" fill="none" stroke="#e2081c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g></g><path d="M0 1C-19 -6 -17 -30 0 -31C17 -30 19 -6 0 1Z" fill="#e2081c"/><path d="M0 -28L8 -19L4 -10L0 -5L-4 -10L-8 -19Z" fill="#090909"/><path d="M0 -25L3 -17L0 -11L-3 -17Z" fill="#ffffff"/><path d="M0 -5Q17 -5 10 12L5 18H-5L-10 12Q-17 -5 0 -5" fill="#e2081c"/><path d="M-9 3L-2 7L-3 11L-8 9ZM9 3L2 7L3 11L8 9Z" fill="#fff"/></svg>'
document.body.append(spider)
const root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion:reduce)')
let prev,angle=0,timer
function hide(){
 root.classList.remove('has-spider')
 spider.hidden=true
 prev=null
}
hide()
function track(e){
 if(e.target.closest('.reveal')||e.pointerType!=='mouse'||reduce.matches||document.querySelector('dialog[open]')||e.target.closest('input,textarea,[contenteditable=true]'))return hide()
 const x=e.clientX,y=e.clientY
 if(prev){
  const dx=x-prev.x,dy=y-prev.y
  if(Math.hypot(dx,dy)>2){
   const a=Math.atan2(-dx,dy)-angle
   angle+=Math.atan2(Math.sin(a),Math.cos(a))
  }
 }
 prev={x,y}
 spider.hidden=false
 root.classList.add('has-spider')
 spider.style.transform='translate3d('+x+'px,'+y+'px,0)'
 spider.firstChild.style.transform='rotate('+angle+'rad)'
 spider.classList.toggle('over',!!e.target.closest('a,button,[role=button]'))
 spider.classList.add('walking')
 clearTimeout(timer)
 timer=setTimeout(()=>spider.classList.remove('walking'),270)
}
addEventListener('pointermove',track,{passive:true})
addEventListener('blur',hide)
addEventListener('keydown',hide)
root.addEventListener('pointerleave',hide)
reduce.addEventListener('change',hide)
const dialog=document.querySelector('dialog')
if(dialog)new MutationObserver(hide).observe(dialog,{attributes:true,attributeFilter:['open']})
})()
