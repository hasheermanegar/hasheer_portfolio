export function identity(){
 const proto='7462078102429413376'
 const frames=[
 ['mithra.webp',null,'Team Mithra','Our team at the table during Circuit Avishkar 2.0 at REVA University.','Four members of Team Mithra discussing their work'],
 ['isro.webp',null,'Industrial visit to ISRO','I visited the Indian Space Research Organisation as part of my engineering studies.','Hasheer at the ISRO entrance during his industrial visit'],
 ['team.webp',proto,'ProtoForge AI 2026','My team and I built NexaTag, an RFID access system, at REVA.','Students gathered around laptops at ProtoForge'],
 [8,proto,'Inside NexaTag','We connected an RFID reader to an ESP32 to log each tap.','Soldering a circuit board'],
 ['connectivity.webp',null,'Club leadership','Balakrishna, Joint Director at the Ministry of Electronics and Information Technology, honoured me as Vice President of the Space Informatics Research Club.','Hasheer speaking at REVA University and receiving a certificate from Balakrishna'],
 [5,'7405226933711466496','REVA Research Conclave','I represented our IEEE AESS chapter at a CanSat and satellite communications workshop.','Receiving recognition on stage'],
 ['conversation.webp',null,'Innovators Conclave 2026','I joined fellow students for a discussion at the main event.','Hasheer talking with three students during the main Innovators Conclave event'],
 [0,'7512166670220668930','Innovators Conclave 2026','I helped organise the Karnataka pre-launch at Dayananda Sagar University.','Lighting the inaugural lamp, photo shared by Dr Senthil S'],
 ['prototype.webp',proto,'Building together','At ProtoForge, we brought the hardware and the live dashboard together.','Discussing the prototype around a laptop'],
 ['faculty.jpeg',null,'IEEE Faculty Conclave','At the joint AP/MTT and AESS chapter event in Bengaluru.','Hasheer beside the Faculty Conclave welcome banner'],
 [9,'7449121854176489472','TechSolstice ’26','I presented NeuroOps at MIT Bengaluru. It uses machine learning to spot unusual system logs.','Code on a laptop at TechSolstice'],
 ['stage.webp',null,'Accenture and JNTU','I met Accenture’s Global Managing Director and the Vice-Chancellor of JNTU.','Hasheer on stage with Accenture’s Global Managing Director and JNTU’s Vice-Chancellor'],
 [4,'7438611791594639360','Circuit Avishkar 2.0','I joined Team Mithra for a hardware hackathon at REVA University.','Team Mithra at REVA'],
 [3,'7442858005961793536','IEEE India','I met Srikant Chandrasekaran to discuss how more students could take part in IEEE.','Meeting with the IEEE India Country Head']
 ]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')

 const reel=document.querySelector('.reel'),stage=reel.querySelector('.tunnel'),label=reel.querySelector('.legend a'),n=frames.length
 const viewer=document.createElement('dialog')
 viewer.className='large14'
 viewer.setAttribute('aria-label','Full photograph')
 viewer.innerHTML='<button aria-label="Close photograph">×</button><img><div><button aria-label="Previous image">‹</button><span></span><button aria-label="Next image">›</button></div>'
 document.body.append(viewer)
 const [close,previous,next]=viewer.querySelectorAll('button')
 close.onclick=()=>viewer.close()
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 previous.onclick=()=>select(current-1)
 next.onclick=()=>select(current+1)
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft')previous.click();if(e.key==='ArrowRight')next.click()}
 viewer.onclose=()=>{viewer.querySelector('img').removeAttribute('src');schedule()}
 const zoom=document.createElement('button')
 zoom.className='zoom14'
 zoom.textContent='View full photo'
 reel.append(zoom)
 function show(){
  const picture=viewer.querySelector('img')
  picture.src=slides[current].firstChild.src
  picture.alt=frames[current][4]
  viewer.querySelector('span').textContent=(current+1)+' / '+n+' · '+frames[current][2]
 }
 zoom.onclick=()=>{clearTimeout(timer);show();viewer.showModal()}
 let current=0,drag=null,timer,near=false,offset=0
 const slides=frames.map(([src,,title,,alt],i)=>{
  const slide=document.createElement('button'),img=new Image()
  img.src='journey/'+(typeof src==='number'?src+'.jpg':src)
  img.alt=alt;img.draggable=false;slide.tabIndex=-1;slide.setAttribute('aria-label',title)
  slide.append(img)
  slide.onclick=()=>{if(Math.abs(offset)<6){if(i===current)zoom.click();else select(i)}}
  stage.append(slide)
  return slide
 })
 function schedule(){
  clearTimeout(timer)
  if(near&&!viewer.open&&!reduce.matches&&!document.hidden&&!reel.matches(':focus-within')&&drag===null)timer=setTimeout(()=>select(current+1),5900)
 }
 function select(index){
  current=(index+n)%n
  const [,post,title,text]=frames[current]
  if(viewer.open)show()
  if(post)label.href='https://www.linkedin.com/feed/update/urn:li:activity:'+post+'/'
  else label.removeAttribute('href')
  label.querySelector('small').textContent=String(current+1).padStart(2,'0')+' / '+n+(post?'   ·   LinkedIn':'   ·   Photo journal')
  label.querySelector('strong').textContent=title
  reel.querySelector('.legend p').textContent=text
  slides.forEach((s,i)=>{
   const d=(i-current+n+Math.floor(n/2))%n-Math.floor(n/2),a=Math.min(4,Math.abs(d)),f=Math.sign(d)
   s.setAttribute('aria-hidden',a===4)
   s.style.setProperty('--x',f*[0,97,161,192,206][a]+'%')
   s.style.setProperty('--z',-[0,58,121,204,245][a]+'cqw')
   s.style.setProperty('--y',f*[0,-15,7,65,80][a]+'%')
   s.style.setProperty('--ry',f*[0,-39,-29,-15,-5][a]+'deg')
   s.style.setProperty('--rz',f*[0,9,19,33,42][a]+'deg')
   s.style.opacity=a===4?0:1;s.style.filter='brightness('+[1,.85,.58,.35,0][a]+')'
   s.style.zIndex=9-a
   s.style.transitionDuration=a===4?'0s':''
   s.style.pointerEvents=a===4?'none':'auto'
   s.setAttribute('aria-current',!d)
  })
  schedule()
 }
 reel.querySelectorAll('.legend button').forEach((b,i)=>b.onclick=()=>select(current+(i?1:-1)))
 reel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(current+(e.key==='ArrowLeft'?-1:1))}}
 stage.onpointerdown=e=>{drag=e.clientX;offset=0;e.target.setPointerCapture(e.pointerId);clearTimeout(timer)}
 stage.onpointermove=e=>{
  if(drag===null)return
  offset=e.clientX-drag
  stage.style.setProperty('--drag',Math.max(-120,Math.min(120,offset))+'px')
 }
 stage.onpointercancel=stage.onpointerup=e=>{
  if(drag===null)return
  drag=null;stage.style.removeProperty('--drag')
  if(e.type==='pointerup'&&Math.abs(offset)>32)select(current-Math.sign(offset))
  else schedule()
 }
 new IntersectionObserver(([e])=>{near=e.isIntersecting;schedule()}).observe(reel)
 for(const type of ['focusin','focusout'])reel.addEventListener(type,()=>requestAnimationFrame(schedule))
 document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',schedule)
 select(0)
}
