(()=>{
 const page=document.documentElement
 if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 try{
  if(sessionStorage.getItem('jani-intro'))return
  sessionStorage.setItem('jani-intro','1')
 }catch{}
 page.classList.add('opening')
 function reveal(){
  if(!page.classList.contains('opening')||page.classList.contains('revealing'))return
  page.classList.add('revealing')
  setTimeout(()=>{
   page.classList.remove('opening','revealing')
   document.getElementById('intro')?.remove()
  },550)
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
