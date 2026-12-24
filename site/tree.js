export function createWheel(host,{items,initial,onChange,onCommit,onPick}){
 let index=initial,committed=-1
 const list=document.createElement('div')
 list.className='files'
 const keys=items.map(({entry,label},i)=>{
  if(!i||i===1||entry.kind==='work'){
   const heading=document.createElement('div')
   heading.textContent=!i?'~/hasheer':i===1?'projects/':'profile/'
   list.append(heading)
  }
  const key=document.createElement('button')
  key.type='button'
  key.textContent=entry.kind==='project'?entry.id:label.replace(/\/$/,'')
  key.onclick=()=>{select(i);commitNow();onPick(items[i])}
  list.append(key)
  return key
 })
 host.replaceChildren(list)
 function select(i){
  index=(i+keys.length)%keys.length
  keys.forEach((k,j)=>{k.setAttribute('aria-current',j===index?'page':'false');k.tabIndex=j===index?0:-1})
  onChange(items[index])
 }
 function commitNow(){
  if(committed!==index){committed=index;onCommit(items[index])}
 }
 function focus(){keys[index].focus({preventScroll:true});keys[index].scrollIntoView({block:'nearest'})}
 select(initial)
 return {select,focus,commitNow,step(d){select(index+d);commitNow();focus()},
 current:()=>({item:items[index],index}),
 centerOf(){const r=keys[index].getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}},
 layout(){},form(){},recolor(){},setSrc(){}}
}
