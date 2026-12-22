const products=[
 ['Sculpted Zip Jacket',420,30,'Black','Outerwear','A cropped shell with curved sleeves, a high collar and a gathered hem.'],
 ['Washed Wide Denim',380,25,'Coal','Bottoms','Faded through the knee with a wide leg that pools over the shoe.'],
 ['Drape Jersey',190,20,'Pearl','Tops','Soft folds cross the shoulder and fall to an asymmetric hem.'],
 ['Thorn Tee',95,40,'Chalk','Tops','An oversized silhouette with a dropped shoulder and the JANI thorn graphic.'],
 ['Moto Jacket',490,20,'Oxblood','Outerwear','A short biker silhouette with silver hardware and an offset zip.'],
 ['Box Pleat Shorts',145,20,'Black','Bottoms','A structured knee-length short with deep, pressed pleats.'],
 ['Orbit Bag',220,25,'Pewter','Accessories','A slouchy crescent with a metallic finish and adjustable strap.'],
 ['Thorn Zip Hoodie',210,30,'Washed black','Outerwear','A faded zip-through layer with a split thorn graphic.'],
 ['Parachute Cargo',245,20,'Snow','Bottoms','A loose, full-length trouser with stacked pockets and adjustable hems.'],
 ['Halo Tee',110,30,'Washed black','Tops','The Afterimage angel on a faded, oversized tee.'],
 ['Thorn Pendant',120,25,'Silver','Accessories','A sculptural pendant on a fine silver-tone chain.'],
 ['Shield Frames',165,20,'Smoke','Accessories','A continuous curved lens with angular temples.'],
 ['Core Hoodie',180,25,'Bone','Outerwear','A roomy pullover with a double hood and front pouch.'],
 ['Rivet Denim Short',165,40,'Indigo','Bottoms','Wide denim shorts with faded panels and a studded seam.'],
 ['Contour Tank',90,30,'Black','Tops','A ribbed high neck with a silver side zip.']
].map(([name,original,discount,color,category,description],id)=>({
 id,name,original,discount,color,category,description,
 price:original*(100-discount)/100
}))
const $=selector=>document.querySelector(selector)
const panel=$('dialog')
const ids=products.map(p=>p.id)
const customizable=[12,0,2,3,14,7]
const sizes=['XS','S','M','L','XL','XXL']
const threads={Silver:'#dadde4',Ink:'#101115',Wine:'#911d39',Blue:'#6395ef'}
const money=n=>'$'+n.toLocaleString('en-US')
function pricing(id,qty=1){
 const {price,original,discount}=products[id]
 return '<span class="pricing"><strong>'+money(price*qty)+'</strong><s>'+money(original*qty)+'</s><span>'+discount+'% off</span></span>'
}
function read(key){
 try{const result=JSON.parse(localStorage.getItem(key));return Array.isArray(result)?result:[]}catch{return []}
}
let favorites=read('jani-saved').filter(id=>ids.includes(id))
let cart=read('jani-v1').filter(x=>x&&ids.includes(x.id)&&[...sizes,'One size'].includes(x.size)&&Number.isInteger(x.qty)&&x.qty>0&&/^[A-Z0-9]{0,4}$/.test(x.initials??'')).map(x=>({...x,thread:Object.keys(threads).includes(x.thread)?x.thread:'Silver',font:x.font==='Serif'?'Serif':'Sans'}))
function save(){
 $('#count').textContent=cart.reduce((sum,item)=>sum+item.qty,0)
 $('#savedCount').textContent='Saved'+(favorites.length?' ('+favorites.length+')':'')
 try{localStorage.setItem('jani-v1',JSON.stringify(cart));localStorage.setItem('jani-saved',JSON.stringify(favorites))}catch{}
}
function toggle(id){
 favorites=favorites.includes(id)?favorites.filter(n=>n!==id):[...favorites,id]
 document.querySelectorAll('[data-save="'+id+'"]').forEach(el=>el.setAttribute('aria-pressed',favorites.includes(id)))
 save()
 if(panel.open&&panel.getAttribute('aria-label')==='Saved')saved()
}
function heart(id){
 return `<button class="save" data-save="${id}" aria-label="Save ${products[id].name}" aria-pressed="${favorites.includes(id)}" onclick="toggle(${id})"><svg viewBox="0 0 24 24"><path d="M12 21L3 12C-2 6 6 0 12 6C18 0 26 6 21 12Z"/></svg></button>`
}
function image(id){return '<img src="assets/piece'+id+'.webp" alt="'+products[id].color+' '+products[id].name+'">'}
function cards(list){
 return list.map(id=>{
 const {name,color}=products[id]
 return `<div class="card"><button class="piece" onclick="product(${id})"><span class="pack">${image(id)}${id<3?'<img class="alt" alt="" src="assets/model'+id+'.webp">':''}</span>
 <span class="info">${name}</span>${pricing(id)}<span class="shade">${color}</span></button>${heart(id)}</div>`
 }).join('')
}
function catalog(category=$('#categories [aria-pressed=true]')?.textContent||'All'){
 const list=products.filter(p=>category==='All'||p.category===category)
 const compare=[null,(a,b)=>a.price-b.price,(a,b)=>b.price-a.price,(a,b)=>a.name.localeCompare(b.name),(a,b)=>b.discount-a.discount][$('#sort').selectedIndex]
 if(compare)list.sort(compare)
 $('#categories').innerHTML=['All','Tops','Bottoms','Outerwear','Accessories'].map(c=>`<button aria-pressed="${category===c}" onclick="catalog(this.textContent)">${c}</button>`).join('')
 $('#total').textContent=list.length+' pieces'
 $('#grid').innerHTML=cards(list.map(p=>p.id))
 if(category==='All') $('#grid').insertAdjacentHTML('beforeend','<button class="editorial" onclick="product(2)"><img src="assets/model2.webp" alt="Drape jersey on model"><small>Shop the look ↗</small></button>')
}
function show(title,content){
 $('article').innerHTML='<h3>'+title+'</h3>'+content
 panel.setAttribute('aria-label',title)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 $('.close').focus({preventScroll:true})
}
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()}
const shopLink='<a class="action" onclick="catalog(\'All\');panel.close()" href="#shop">Shop collection ↗</a>'
function openMenu(){
 show('JANI',`<div class="links"><a href="#new" onclick="panel.close()">New in</a><a href="#shop" onclick="catalog('All');panel.close()">Collection</a>
 <a href="#campaign" onclick="panel.close()">Lookbook</a><button onclick="studio()">Custom studio</button>
 <button onclick="saved()">Saved</button><button onclick="bag()">Shopping bag</button></div>`)
}
function saved(){
 show('Saved',favorites.length?'<aside>'+cards(favorites)+'</aside>':'<p>Tap the heart on a piece to save it here.</p>'+shopLink)
}
function look(n){
 show('Look 0'+(n+1),'<aside>'+cards(n?[7,8,11]:[4,5,6])+'</aside><button class="action" onclick="look('+(1-n)+')">View look 0'+(2-n)+' ↗</button>')
}
function searchShop(){
 show('Search','<input type="search" placeholder="Piece, category or colour" aria-label="Search collection"><aside>'+cards(ids)+'</aside>')
 $('input').oninput=e=>{
 let words=e.target.value.trim().toLowerCase().split(/\s+/)
 $('aside').innerHTML=cards(products.filter(p=>words.every(s=>[p.name,p.category,p.color].join(' ').toLowerCase().includes(s))).map(p=>p.id))||'No matching pieces.'
 }
 $('input').focus()
}
document.querySelectorAll('a[href="#shop"]').forEach(link=>link.addEventListener('click',()=>{
 if(link.id==='shopSale')$('#sort').selectedIndex=4
 catalog('All')
}))
function updateNav(){$('nav').classList.toggle('solid',scrollY>60)}
window.addEventListener('scroll',updateNav,{passive:true})
updateNav()
$('#maximum').textContent=Math.max(...products.map(p=>p.discount))
$('#signature').innerHTML=$('h1').innerHTML
$('#featured').innerHTML=cards([0,1,2])
catalog()
save()

