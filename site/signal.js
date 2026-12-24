import {scope} from '../scope.js'
// Procedural illustrations, never recorded samples or model outputs.
export function showSignal(host, id){
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  const kind=['dronedetectornet','neuroops','ecg-ppg','nexatag'].indexOf(id)
  const title=['RF spectrum','Log anomaly scores','ECG / PPG','RFID events'][kind]
  canvas.setAttribute('role','img')
  canvas.setAttribute('aria-label',title+' · animated illustration')
  const label=document.createElement('div')
  label.textContent=title+'  /  illustration'
  const pause=document.createElement('button')
  pause.type='button'
  pause.style.cssText='font:inherit;background:transparent;color:var(--accent);border:0;cursor:pointer'
  label.style.cssText='display:flex;justify-content:space-between;align-items:center;color:var(--chrome);font:12px "Plex Mono",monospace'
  label.append(pause)
  canvas.style.cssText='width:100%;height:clamp(96px,17vh,158px);display:block;margin-top:10px'
  host.style.cssText='margin:14px 14px 18px;max-width:660px'
  host.append(label,canvas)
  let frame,clock=0,last=0,stopped=false,playing=!document.documentElement.classList.contains("paused")&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const line=(points,color,width=1.5,alpha=1)=>{
    ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.globalAlpha=1
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const d=Math.min(2,window.devicePixelRatio||1)
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
    if(kind===2)return scope(ctx,w,h,d,clock)
    ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
    const cs=getComputedStyle(document.body),color=k=>cs.getPropertyValue('--'+k).trim()
    const a=color('accent'),b=color('kw'),text=color('ink'),t=clock
    for(let x=0;x<=w;x+=25)line([[x,0],[x,h]],text,1,.085)
    for(let y=0;y<h;y+=h/6)line([[0,y],[w,y]],text,1,.085)
    const bell=(x,u,s)=>Math.exp(-(((x-u)/s)**2))
    if(kind===0){
      for(let x=0;x<w;x+=5){
        const u=x/w,v=.07+.06*Math.sin(55*u+t)**2+.045*Math.sin(134*u-t*4)**2+.67*bell(u,.23+.03*Math.sin(t*2),.04)+.42*bell(u,.49,.055)+.76*bell(u,.74+.04*Math.cos(t),.03)
        line([[x,h],[x,h*(1-v)]],v>.5?a:b,3,.85)
      }
    }else if(kind===3){
      for(let i=0;i<5;i++){let q=(t*.4+i/5)%1;ctx.strokeStyle=a;ctx.globalAlpha=1-q;ctx.beginPath();ctx.arc(w*.23,h*.5,q*h*.46,-1.2,1.2);ctx.stroke()}ctx.globalAlpha=1
      for(let i=0;i<3;i++){let q=(i/3+t*.34)%1;line([[w*.45,h*(.25+i*.25)],[w*.87,h*(.25+i*.25)]],b,1,.4);ctx.fillStyle=a;ctx.fillRect(w*(.45+.42*q),h*(.25+i*.25)-3,6,6)}
      ctx.fillStyle=text;ctx.font='12px monospace';ctx.fillText('RFID',8,h*.5);ctx.fillText('SSE',w*.89,h*.5)
    }else{
      const points=[],second=[]
      for(let x=0;x<w;x++){
        const u=(x/w*4+t*.72)%1
        if(kind===2){
          const v=.1*bell(u,.14,.036)-.1*bell(u,.255,.018)+.68*bell(u,.28,.013)-.21*bell(u,.306,.017)+.19*bell(u,.51,.065)
          points.push([x,h*(.32-v*.4)]);second.push([x,h*(.85-.26*bell(u,.49,.09)-.125*bell(u,.68,.12))])
        }else{
          const z=x/w*9+t*.75
          points.push([x,h*(.72+.065*Math.sin(z*9)+.03*Math.cos(z*24)-.52*bell(z%6,3,.14))])
        }
      }
      if(kind===1)line([[0,h*.44],[w,h*.44]],b,1.4,.75)
      line(points,a,2);if(second.length)line(second,b,2)
    }
  }
  function tick(now){
    if(stopped||!playing)return
    if(now-last>32){clock+=Math.min(.075,(now-last)/1000);last=now;draw()}
    frame=requestAnimationFrame(tick)
  }
  function update(){cancelAnimationFrame(frame);pause.textContent=playing?'Ⅱ pause':'▷ play';draw();if(playing)frame=requestAnimationFrame(tick)}
  pause.onclick=()=>{playing=!playing;update()}
  const observer=new ResizeObserver(draw);observer.observe(canvas);update()
  return ()=>{stopped=true;cancelAnimationFrame(frame);observer.disconnect()}
}
