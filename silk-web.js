import {spiderSVG} from './spider.js?v=blue29'
export function web(still){silverEdge(document.querySelector("main"),still)}
function silverEdge(main,still){
 const rail=document.createElement('div')
 rail.className='silver-edge'
 rail.setAttribute('aria-hidden','true')
 rail.innerHTML=`<svg class="filament" width="100%" height="100%" fill="none"></svg>
 <div class="pendulum"></div>`
 main.append(rail)
 const silk=rail.firstElementChild,drop=rail.lastElementChild
 const start=document.getElementById('about'),end=document.getElementById('contact')
 const pt=(x,y)=>x.toFixed(1)+' '+y.toFixed(1)+' '
 let last=''
 function layout(){
  const margin=start.offsetLeft,w=Math.min(78,margin*.91)
  const band=main.querySelector('.tape').getBoundingClientRect()
  const y=band.bottom-main.getBoundingClientRect().top-(margin/2-band.left)*Math.tan(1.9*Math.PI/180)-1,h=end.offsetTop+end.offsetHeight-y-26
  const key=[w,y,h,margin,innerHeight].join()
  if(key===last)return
  last=key
  Object.assign(rail.style,{left:(margin-w)/2+'px',top:y+'px',width:w+'px',height:h+'px'})
  const length=h-drop.offsetHeight/2,x=w/2
  // A straight load-bearing thread with fans anchored at section breaks.
  let cores='M'+pt(x,0)+'V'+length,links='',glints='M'+pt(x+1.35,0)+'V'+length
  const anchors=[0,...['projects','skills','experience','resume','contact'].map(id=>document.getElementById(id).offsetTop-y)]
  for(const [index,at] of anchors.entries()){
   const radius=Math.min(w*.47,35)
   const tall=radius*2.8
   const center=at+(index===0?tall+3:28)
   for(const side of [-1,1]){
    const points=[[0,-tall],[.66,-tall*.61],[1,-tall*.28],[1,0],[.89,tall*.34],[.54,tall*.64],[0,tall]]
    const project=(j,r)=>[x+side*points[j][0]*radius*r,center+points[j][1]*r]
    for(let j=1;j<points.length;j++){
     if(j<points.length-1)links+='M'+pt(x,center)+'L'+pt(...project(j,1))
     for(const r of [.26,.5,.76,1]){
      const [u,v]=project(j-1,r),[s,z]=project(j,r)
      const bend=.79
      links+='M'+pt(u,v)+'Q'+pt(x+((u+s)/2-x)*bend,center+((v+z)/2-center)*bend)+pt(s,z)
     }
    }
   }
   glints+='M'+pt(x-1,center)+'h2'
  }
  for(let i=0;i<length;i+=24){
   glints+='M'+pt(x-1.2,i)+'l2.4 7 -2.4 9'
  }
  silk.innerHTML='<path d="'+cores+'" stroke="#ccd3dc" stroke-width="1.45" opacity=".94"/><path d="'+glints+'" stroke="white" stroke-width=".6" opacity=".48"/><path d="'+links+'" stroke="#e3ebf4" stroke-width=".84" opacity=".78"/>'
 }
 new ResizeObserver(layout).observe(main)
 addEventListener('resize',layout)
 layout()
 drop.innerHTML=spiderSVG
 const crawler=drop.firstElementChild
 const shot=document.createElementNS('http://www.w3.org/2000/svg','svg')
 shot.setAttribute('width','100%')
 shot.setAttribute('height','100%')
 shot.style.cssText='position:absolute;inset:0;overflow:visible;pointer-events:none'
 rail.insertBefore(shot,drop)
 shot.innerHTML='<g fill="none" stroke-linecap="round"><path stroke="#eef5ff" stroke-width="1.6"/><path stroke="#a3c3ff" stroke-width=".9"/><path stroke="#e7efff" stroke-width="1.1"/><path stroke="#fff" stroke-width=".8"/><circle fill="#fff" r="2.5"/></g>'
 const [strand,braid,ribs,rings,tip]=shot.firstChild.children
 let flight=0,launch=0,origin=0,center=0,dir=1,goal=0
 function cast(now,direction){
  launch=now
  dir=direction
  const limit=dir>0?rail.offsetHeight-6:6
  const reach=innerHeight*(dir>0?.26:.35)
  goal=origin+dir*Math.min(reach,Math.abs(limit-origin))
  if(!flight)flight=requestAnimationFrame(fire)
 }
 function fire(now){
  flight=0
  const q=Math.max(0,Math.min(1,(now-launch)/790))
  if((goal-origin)*dir<20){cast(now,dir);if(Math.abs(goal-origin)<20){cancelAnimationFrame(flight);flight=0;shot.style.opacity=0}return}
  const tail=origin+dir*10
  const travel=1-Math.pow(1-Math.min(1,q/.42),3)
  const head=tail+(goal-tail)*travel
  const wave=Math.min(center*.56,13)*Math.sin(q*17)*Math.exp(-q*4)
  const path=(sign)=>{
   let d=''
   for(let j=0;j<=30;j++){
    const t=j/30
    const u=center+Math.sin(t*Math.PI)*(wave+sign*(1.4+3*(1-travel))*Math.sin(16*t-q*15))
    d+=(j?'L':'M')+pt(u,tail+(head-tail)*t)
   }
   return d
  }
  strand.setAttribute('d',path(1));braid.setAttribute('d',path(-1))
  const open=Math.max(0,Math.min(1,(q-.16)/.31))
  const size=Math.min(center*.92,36,Math.abs(head-tail)/2.6)*open*(1+.14*Math.sin(open*Math.PI))
  let spokes='',net=''
  const fan=(k,r)=>[center+Math.sin(k*.52)*size*r,head-dir*Math.cos(k*.52)*size*1.6*r]
  for(let k=-3;k<=3;k++){
   spokes+='M'+pt(center,head)+'L'+pt(...fan(k,1))
   if(k===3)continue
   for(const r of [.32,.65,1]){
    const a=fan(k,r),b=fan(k+1,r)
    net+='M'+pt(...a)+'Q'+pt(center+(a[0]+b[0]-2*center)*.36,head+(a[1]+b[1]-2*head)*.36)+pt(...b)
   }
  }
  ribs.setAttribute('d',spokes);rings.setAttribute('d',net)
  tip.setAttribute('cx',center);tip.setAttribute('cy',head)
  shot.style.opacity=Math.min(1,(1-q)*3.5)
  if(q<1)flight=requestAnimationFrame(fire)
 }
 const legs=crawler.getAnimations({subtree:true})
 for(const leg of legs)leg.pause()
 let previous=scrollY
 let distance=0
 let raf=0
 function crawl(){
  raf=0
  const bounds=rail.getBoundingClientRect()
  const travel=bounds.height-drop.offsetHeight
  const remaining=document.documentElement.scrollHeight-innerHeight-scrollY
  const start=scrollY+bounds.top-innerHeight*.44
  const progress=Math.max(0,Math.min(1,(scrollY-start)/Math.max(1,remaining+scrollY-start)))
  const y=still?travel:travel*progress
  drop.style.transform='translate3d(0,'+y+'px,0)'
  const delta=scrollY-previous
  previous=scrollY
  origin=y+drop.offsetHeight/2
  center=bounds.width/2
  if(!still){
   const now=performance.now()
   if(Math.abs(delta)>.2&&(!flight||dir!==Math.sign(delta))){
    if(progress>0&&progress<1)cast(now,Math.sign(delta))
   }
   const ahead=dir>0?Math.min(bounds.height,origin+28):origin+22
   silk.style.clipPath='inset(0 0 '+Math.max(0,bounds.height-ahead)+'px 0)'
  }
  if(!still){
   distance+=Math.abs(delta)
   for(const leg of legs)leg.currentTime=(distance*8)%10000
   if(Math.abs(delta)>.2||progress===1)
    crawler.style.rotate=delta<0&&progress<1?'180deg':'0deg'
  }
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(crawl)}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 new ResizeObserver(schedule).observe(rail)
 crawl()
}
