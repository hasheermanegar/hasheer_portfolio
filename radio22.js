export function radioStudy(host){
 const steps=['Signal','Features','Prediction']
 const descriptions=['The input is a radio recording from DroneRF. Brighter areas in this simulated spectrogram show stronger signals.','The CNN learns local patterns in the recording. In parallel, the MLP processes a second set of features.','The model combines both branches to classify drone activity. It achieved a macro F1 score of 0.938.']
 host.innerHTML='<canvas width="900" height="350" role="img"></canvas><div class="steps22" role="group" aria-label="Model stage">'+steps.map(s=>'<button type="button">'+s+'</button>').join('')+'</div><div class="explain22" aria-live="polite"></div>'
 const g=host.querySelector('canvas').getContext('2d'),buttons=[...host.querySelectorAll('button')],motion=matchMedia('(prefers-reduced-motion:reduce)')
 let index=0,frame=0,previous=-100
 const {sin,cos,exp,PI}=Math
 function text(str,x,y,size=24,color='#f6f6f6'){g.font=size+'px Plex,monospace';g.fillStyle=color;g.textAlign='center';g.fillText(str,x,y)}
 function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill()}
 function wire(x,y,X,Y,f){
  g.strokeStyle='#75758199';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  dot(x+(X-x)*f,y+(Y-y)*f,4,'#ff304d')
 }
 const heat=document.createElement('canvas');heat.width=320;heat.height=90
 const h=heat.getContext('2d')
 for(let x=0;x<320;x++)for(let y=0;y<90;y++){
  const z=.08*Math.random()+(.32+.68*(sin(.15*x)>0))*(.25+.75*Math.random())*(exp(-(((y-36-5*sin(x*.05))/6)**2))+.85*exp(-(((y-65-2*sin(x*.08))/3)**2)))+.14*Math.random()*(x%48<3)
  h.fillStyle='rgb('+(24+z*430)+','+(16+z*z*210)+','+(24+z*73)+')';h.fillRect(x,y,1,1)
 }
 function draw(t){
  g.clearRect(0,0,900,350)
  const u=t%1
  if(index===0){
   g.drawImage(heat,38,28,824,240)
   const x=38+824*(t*.3%1)
   g.fillStyle='#07070a77';g.fillRect(x,28,862-x,240)
   g.fillStyle='white';g.fillRect(x,28,2,240)
   text('RF   /   SIMULATED SPECTROGRAM',450,319,25)
  }else if(index===1){
   g.drawImage(heat,32,110,150,134)
   for(const [row,y] of [90,264].entries()){
    wire(182,175,320,y,u)
    text(row?'MLP':'CNN',378,y+10,33)
    for(let i=0;i<6;i++){
     const a=467+i*60
     const v=20+54*(1+sin(3*t+i*2+row))/2
     g.fillStyle=i%2?'#ff2849':'#dedee4';g.fillRect(a,y-v/2,36,v)
    }
   }
  }else{
   for(const [i,y] of [92,258].entries()){
    text(i?'MLP':'CNN',90,y+10,32)
    for(let j=-2;j<=2;j++){wire(160,y+j*24,420,175,u);dot(160,y+j*24,7,'#eee')}
   }
   wire(420,175,632,175,u)
   dot(420,175,24+sin(t*5)*4,'#ff254a');dot(420,175,11,'white')
   text('FUSION',420,247,24)
   text('0.938',745,175,58);text('MACRO F1',745,214,23,'#f69ba8')
  }
 }
 function tick(ms){if(motion.matches)return;if(ms-previous>=33){draw(ms*.00062);previous=ms}frame=requestAnimationFrame(tick)}
 function select(i){
  index=i;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
  host.querySelector('.explain22').textContent=descriptions[i]
  g.canvas.setAttribute('aria-label',steps[i]+' illustration')
  draw(.45)
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i))
 function start(){cancelAnimationFrame(frame);if(!motion.matches)frame=requestAnimationFrame(tick)}
 select(0);start();motion.addEventListener('change',start)
 return ()=>{cancelAnimationFrame(frame);motion.removeEventListener('change',start)}
}
