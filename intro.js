(()=>{
 const page=document.documentElement
 page.classList.add('opening')
 function reveal(){
  page.classList.remove('opening')
  document.getElementById('intro')?.remove()
 }
 const minimum=new Promise(resolve=>setTimeout(resolve,1450))
 document.addEventListener('DOMContentLoaded',()=>{
  const mark=document.querySelector('h1 svg')
  if(mark)document.querySelector('.intro-name')?.replaceChildren(mark.cloneNode(true))
  const images=[...document.querySelectorAll('.jewel img,.figure')]
  Promise.all([minimum,...images.map(img=>img.decode().catch(()=>{}))]).then(reveal)
 })
 setTimeout(reveal,3200)
})()
