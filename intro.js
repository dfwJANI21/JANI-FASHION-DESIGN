(()=>{
 const page=document.documentElement
 const reload=performance.getEntriesByType('navigation')[0]?.type==='reload'
 if((!reload && location.hash && location.hash!=='#top') || matchMedia('(prefers-reduced-motion: reduce)').matches)return
 page.classList.add('opening')
 function reveal(){
  if(!page.classList.contains('opening')||page.classList.contains('revealing'))return
  page.classList.add('revealing')
  if(!document.querySelector('.jewel'))return skip()
  const imprint=document.querySelector('.imprint')
  if(imprint && 'IntersectionObserver' in window && imprint.getBoundingClientRect().top>innerHeight){
   imprint.classList.add('awaiting')
   const arrival=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return
    arrival.disconnect()
    imprint.classList.replace('awaiting','landing')
   })
   arrival.observe(imprint)
  }
  window.dispatchEvent(new Event('jani:reveal'))
  const jewel=document.querySelector('.jewel')
  jewel?.addEventListener('animationend',event=>{
   if(event.animationName==='descend')skip()
  },{signal:events.signal})
  setTimeout(skip,1250)
 }
 const events=new AbortController()
 function skip(){
  if(events.signal.aborted)return
  const revealed=page.classList.contains('revealing')
  clearTimeout(timeout)
  events.abort()
  page.classList.remove('crystal-ready')
  page.classList.remove('opening','revealing')
  document.getElementById('intro')?.remove()
  if(!revealed)window.dispatchEvent(new Event('jani:reveal'))
 }
 window.addEventListener('hashchange',skip,{signal:events.signal})
 window.addEventListener('pagehide',skip,{signal:events.signal})
 for(const event of ['pointerdown','keydown','wheel']){
  window.addEventListener(event,skip,{signal:events.signal,passive:true})
 }
 const timeout=setTimeout(reveal,5000)
 document.addEventListener('DOMContentLoaded',async()=>{
  const mark=document.querySelector('h1 svg')
  if(mark)document.querySelector('.intro-name')?.replaceChildren(mark.cloneNode(true))
  const crystal=document.querySelector('.jewel img')
  if(!crystal)return
  const hero=document.querySelector('.figure').decode().catch(()=>{})
  try{await crystal.decode()}catch{return skip()}
  if(events.signal.aborted||page.classList.contains('revealing'))return
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(events.signal.aborted)return
   page.classList.add('crystal-ready')
   const minimum=new Promise(resolve=>setTimeout(resolve,1750))
   Promise.all([minimum,hero]).then(reveal)
  }))
 })
})()
