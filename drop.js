// Drop 02 · Launch time is configured on the time element in index.html.
(()=>{
 const section=document.querySelector('#drop')
 const timer=section.querySelector('.countdown')
 const cells=timer.querySelectorAll('strong')
 const launch=Date.parse(section.querySelector('time').dateTime)
 if(!Number.isFinite(launch))return
 function tick(){
  const left=Math.max(0,Math.ceil((launch-Date.now())/1000))
  const parts=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60]
  cells.forEach((cell,i)=>{
   const value=String(parts[i]).padStart(2,'0')
   if(cell.textContent!==value)cell.textContent=value
  })
  if(!left){
   timer.hidden=true
   section.querySelector('#drop-title').textContent='Drop 02'
   section.querySelector('time').hidden=true
   section.querySelector('.under').hidden=false
   return
  }
  timer.hidden=false
  if(left)setTimeout(tick,1000)
 }
 tick()
})()
