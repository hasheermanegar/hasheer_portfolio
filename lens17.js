const topics=document.querySelectorAll('.topics17 button')
topics.forEach((button,i)=>button.onclick=()=>{
 topics.forEach((item,k)=>item.setAttribute('aria-pressed',k===i))
 document.querySelectorAll('.list17>div').forEach((item,k)=>item.hidden=k!==i)
})
const portrait=document.querySelector('.scene12 canvas').getContext('2d')
const pixels=portrait.createImageData(500,500)
const bytes=new Uint8Array(await (await fetch('portrait.bin')).arrayBuffer())
for(let i=0;i<bytes.length;i++){
 const v=(bytes[i]-13)*1.1
 pixels.data.set([v*1.03,v,v*.98,bytes[i]?255:0],4*i)
}
portrait.putImageData(pixels,0,0)
