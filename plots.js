import {ids,model} from './models.js?v=redline'
export function plots(){
 document.querySelectorAll('.card').forEach((card,i)=>{
  model(card.querySelector('.scene'),ids[i],false,card.querySelector('.telemetry'))
 })
}
