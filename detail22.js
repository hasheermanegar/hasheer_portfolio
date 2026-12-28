const halo=document.querySelector('.halo22')
for(let n=0;n<22;n++){
 const ring=document.createElement('i')
 ring.style.cssText='--h:'+(64+n*1.57)+'%;--w:'+(1.07+n*.064)+';--d:'+(-n*.24)+'s'
 halo.append(ring)
}
