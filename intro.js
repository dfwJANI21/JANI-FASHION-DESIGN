(()=>{
 const page=document.documentElement
 page.classList.add('opening')
 function reveal(){
  page.classList.remove('opening')
  document.getElementById('intro')?.remove()
 }
 setTimeout(reveal,3000)
})()
