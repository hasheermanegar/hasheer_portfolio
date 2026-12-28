const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const toggle=one('.nav-toggle'),nav=one('#nav')
function menu(open){
 toggle.setAttribute('aria-expanded',open);toggle.querySelector('span').textContent=open?'Close':'Menu'
 nav.classList.toggle('shown',open)
}
toggle.onclick=()=>menu(!nav.classList.contains('shown'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('shown')){menu(false);toggle.focus()}})
const links22=all('#nav a')
const narrow22=matchMedia('(max-width:1060px)')
narrow22.addEventListener('change',()=>menu(false))
nav.addEventListener('keydown',e=>{
 const i=links22.indexOf(document.activeElement)
 if(i<0)return
 const delta={ArrowDown:1,ArrowRight:1,ArrowLeft:-1,ArrowUp:-1}[e.key]
 if(delta){e.preventDefault();links22[(i+delta+links22.length)%links22.length].focus()}
})
toggle.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){e.preventDefault();menu(true);links22[0].focus()}
})
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))menu(false)})
const targets22=links22.map(a=>one(a.hash))
function current22(){
 let i=targets22.findLastIndex(el=>el&&el.getBoundingClientRect().top<=innerHeight*.32)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)i=links22.length-1
 links22.forEach((a,j)=>{
  if(i===j)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
addEventListener('scroll',current22,{passive:true});addEventListener('resize',current22);current22()
const events=all('.event'),controls=all('.switch button')
const choices=all('.event-index button')
choices.forEach((el,i)=>el.onclick=()=>select(i))
const reva=['REVA University','Kattigenahalli, Bengaluru',13.1155,77.6365]
const sites=[
 ['DSU Innovation Campus','Kudlu Gate, Bengaluru',12.8877,77.6425],
 ['JNTU Anantapur','Anantapur, Andhra Pradesh',14.6501,77.6068],
 reva,reva,['MIT Bengaluru','Yelahanka, Bengaluru',13.12505,77.5903],
 ['AICTE IDEA Lab · REVA University',...reva.slice(1)],reva
]
const place=one('.place'),modes=all('.map-mode button'),map=one('.geo'),layer=one('.locations13')
one('.events').append(one('.switch'))
function renderMap(city){
 const station=[0,1,2,2,4,2,2][active]
 const scale=city?1180:157,cx=city?77.60:77.61,cy=city?13.01:13.79
 const credit=one('.source13')
 credit.textContent=city?'BBMP · DataMeet':'India Maps · District boundaries'
 credit.href=city?'https://github.com/datameet/Municipal_Spatial_Data/tree/master/Bangalore':'https://github.com/udit-001/india-maps-data'
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(!city)))
 const img=map.querySelector('img')
 img.src=city?'wards.svg':'districts.svg'
 img.alt=city?'Bengaluru ward boundaries':'Districts between Bengaluru and Anantapur'
 layer.replaceChildren()
 const labels=city?[[4,'MIT Bengaluru'],[2,'REVA'],[0,'DSU']]:[[1,'Anantapur'],[0,'Bengaluru']]
 for(const [i,label] of labels){
  const pin=document.createElement('button')
  const [,,lat,lon]=sites[i]
  pin.style.left=((300+(lon-cx)*scale*.974)/6)+'%'
  pin.style.top=((210+(cy-lat)*scale)/4.2)+'%'
  pin.textContent=label
  pin.className=i===4?'west13':''
  pin.setAttribute('aria-pressed',city?station===i:(station===1)===(i===1))
  pin.onclick=()=>{if(!city&&i===0&&active!==1)renderMap(true);else select(i)}
  layer.append(pin)
 }
 for(const [word,left,top] of city?[['Bengaluru',50,54]]:[['Karnataka',22,48],['Andhra Pradesh',76,32],['Tamil Nadu',81,94]]){
  const el=document.createElement('span');el.textContent=word;el.style.left=left+'%';el.style.top=top+'%';layer.append(el)
 }
}
modes[0].onclick=()=>{if(active===1)select(0);else renderMap(true)}
modes[1].onclick=()=>renderMap(false)
function locate(){
 const [name,city]=sites[active]
 renderMap(active!==1)
 place.querySelector('strong').textContent=name
 place.querySelector('small').textContent=city+' · Open in Maps'
 place.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name.replace('DSU','Dayananda Sagar University').replace('MIT ','Manipal Institute of Technology ').split(' · ').at(-1)+' '+city)
}
let active=0
function select(i){

 active=(i+events.length)%events.length
 choices.forEach((el,k)=>el.setAttribute('aria-pressed',k===active))
 const list=one('.event-index'),item=choices[active]
 list.scrollLeft+=item.getBoundingClientRect().left-list.getBoundingClientRect().left-10
 events.forEach((el,k)=>el.hidden=k!==active)
 locate()
}
select(0)
controls.forEach((b,i)=>b.onclick=()=>select(active+(i?1:-1)))
const filters=all('.filters button')
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
 all('.record').forEach(el=>el.hidden=btn!==filters[0]&&btn.textContent!==el.dataset.type)
})
