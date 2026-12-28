import {ids,titles,model} from './terminal-motion24.js?v=classic25'
export function lab(root,keyboard){
 const stage=root.querySelector('.drawing'),link=root.querySelector('.open'),output=root.querySelector('output')
 const pane=document.querySelector('.typed-code'),echo=document.querySelector('.echo')
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 let n=0,mesh,timer,auto=!still
 const controls=[...root.querySelectorAll('[data-id]')]
 const suspended=()=>document.hidden||document.body.matches('.picking,.editing,.is-leaving')
 function show(index,select=false){
  if(index<0)return
  if(select)auto=false
  clearTimeout(timer);mesh?.destroy()
  n=index%4
  const file=keyboard.select(ids[n])
  controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
  link.href='site/?v=classic25#'+ids[n]
  link.textContent=titles[n]
  link.insertAdjacentHTML('beforeend','<svg class="link-arrow" aria-hidden="true" focusable="false" viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 15 5M5 5h10v10"/></svg>')
  root.dataset.project=ids[n];root.querySelector(".tech").textContent=["DroneRF · CNN + MLP","LogBERT · LSTM","RISC-V · FPGA","ESP32 · MFRC522"][n];mesh=model(stage,ids[n],!still,root.querySelector(".phase"))
  const cmd='render '+ids[n]
  const lines=file.lines
  const rows=lines.map((text,i)=>{
   const row=document.createElement('div'),no=document.createElement('span'),body=document.createElement('code')
   no.textContent=String(i+1).padStart(2,'0')
   row.append(no,body)
   if(still)body.textContent=text
   return row
  })
  pane.replaceChildren(...rows);pane.scrollTop=0
  output.textContent='› '+(still?cmd:'')
  echo.textContent=''
  if(still)return
  let pos=0,line=0,col=0,hold=0
  function type(){
   if(suspended()){timer=setTimeout(type,150);return}
   let delay=52
   if(pos<cmd.length){
    keyboard.char(cmd[pos]);output.textContent+=cmd[pos++]
    echo.textContent=output.textContent
    mesh.set(pos/cmd.length);delay=78
   }else if(pos===cmd.length){
    keyboard.enter();pos++;delay=230
   }else if(line<lines.length){
    const row=rows[line],body=row.lastChild
    document.querySelector(".status .mode").textContent="INSERT"
    document.querySelector(".status .pos").textContent=(line+1)+":"+(col+1)+"   "+Math.round((line+1)*100/lines.length)+"%"
    row.classList.add('current')
    if(col<lines[line].length){
     const key=lines[line][col++]
     body.textContent+=key;keyboard.char(key)
     echo.textContent='› '+body.textContent
     delay=key===' '?22:45
    }else{
     keyboard.enter();row.classList.remove('current');row.classList.add('done')
     line++;col=0;delay=160
    }
    pane.scrollTop=Math.max(0,row.offsetTop+row.offsetHeight-pane.clientHeight+8)
    echo.scrollLeft=echo.scrollWidth
   }else{
    if(!hold++){document.querySelector(".status .mode").textContent="NORMAL";echo.textContent='✓ '+titles[n];timer=setTimeout(type,2300);return}
    if(auto&&root.matches(':hover,:focus-within')){timer=setTimeout(type,400);return}
    if(auto){show(n+1);return}
    for(const row of rows){row.className='';row.lastChild.textContent=''}
    pane.scrollTop=0;line=col=hold=0
   }
   timer=setTimeout(type,delay)
  }
  type()
 }
 controls.forEach((b,i)=>b.onclick=()=>show(i,true))
 show(0)
 const select=id=>{let k=ids.indexOf(id);if(k!==n)show(k,true)}
 select.stop=()=>{clearTimeout(timer);mesh?.destroy()}
 return select
}
