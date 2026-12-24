// Normalized synthetic waveforms, for illustration only.
export function scope(ctx,w,h,d,t,reveal=1,labels=true,card=false){
 const style=getComputedStyle(document.body)
 const ink=style.getPropertyValue('--ink').trim()||'#ffffff'
 const accent=style.getPropertyValue('--accent').trim()||'#e2081c'
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 ctx.save()
 const height=Math.min(h,w*.64)
 ctx.translate(0,(h-height)/2)
 ctx.beginPath();ctx.rect(0,0,w*reveal,height);ctx.clip()
 const pad=labels?10:5,width=w-2*pad
 const text=(str,x,y,color)=>{ctx.fillStyle=color;ctx.font='12px "Plex Mono",monospace';ctx.fillText(str,x,y)}
 const line=(x,y,a,b,color,alpha)=>{
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.strokeStyle=color;ctx.lineWidth=1;ctx.globalAlpha=alpha;ctx.stroke();ctx.globalAlpha=1
 }
 const sweep=(t*.26)%1,cycles=width<245?2:3
 for(let ch=0;ch<2;ch++){
  const col=card?(ch?"#ffffff":"#e2081c"):ch?ink:accent,top=height*(ch*.5+(labels?.135:.035)),bottom=height*(ch*.5+.48),amp=bottom-top
  if(labels)text(ch?'PPG   /   pulse':'ECG   /   electrical',pad,top-7,col)
  for(let j=0;j<=cycles*8;j++)line(pad+width*j/(cycles*8),top,pad+width*j/(cycles*8),bottom,ink,j%8?.06:.18)
  for(let j=0;j<=4;j++)line(pad,top+amp*j/4,w-pad,top+amp*j/4,ink,.09)
  function y(x){
   const u=(x/width*cycles)%1,b=(m,s)=>Math.exp(-(((u-m)/s)**2))
   const v=ch?.83-.72*b(.49,.096)-.265*b(.675,.077)-.08*b(.79,.105):.68-.095*b(.12,.037)+.108*b(.246,.016)-.622*b(.284,.016)+.227*b(.323,.02)-.18*b(.55,.074)
   return top+amp*v
  }
  ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=1.8
  const marker=sweep*width
  ctx.beginPath()
  for(let i=0;i<=Math.ceil(width*2);i++){let x=Math.min(i/2,width);ctx.lineTo(pad+x,y(x))}
  ctx.stroke()
  line(pad+marker,top,pad+marker,bottom,col,.55)
  ctx.beginPath();ctx.arc(pad+marker,y(marker),3.3,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()
 }
 ctx.restore()
}
