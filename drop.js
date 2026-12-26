// Drop 02 · Launch time is configured on the time element in index.html.
(()=>{
 const section=document.querySelector('#drop')
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
   for(const piece of section.querySelectorAll('.orbit-pieces img')){
    piece.style.animationPlayState=entry.isIntersecting?'running':'paused'
   }
  })
  observer.observe(section)
 }
 const timer=section.querySelector('.countdown')
 const cells=timer.querySelectorAll('strong')
 const launch=Date.parse(section.querySelector('time').dateTime)
 if(!Number.isFinite(launch))return
 let pending
 function tick(){
  clearTimeout(pending)
  if(document.hidden)return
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
  pending=setTimeout(tick,(launch-Date.now())%1000+10)
 }
 document.addEventListener('visibilitychange',tick)
 tick()
})()
