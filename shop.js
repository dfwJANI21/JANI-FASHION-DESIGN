const products=[
 ['Sculpted Zip Jacket',420,'Black','A cropped shell with curved sleeves, a high stand collar and a gathered hem.'],
 ['Washed Wide Denim',380,'Coal','A washed finish with a wide leg and extra length that pools over the shoe.'],
 ['Drape Jersey',190,'Pearl','Soft folds wrap across the shoulder and fall to an asymmetric hem.']
]
const $=selector=>document.querySelector(selector)
const photo=(id,model=false)=>'<div class="photo '+(model?'model':'')+'" style="--x:'+id*50+'%"></div>'
function cards(query=''){
 return products.map(([name,price,color],id)=>
 (name+' '+color).toLowerCase().includes(query.toLowerCase().trim())?
 `<button class="card" onclick="product(${id})">${photo(id)}<label>${name}<span>$${price}</span></label></button>`:'').join('')||'No pieces found. Try “denim” or “black”.'
}
$('#grid').innerHTML=cards()
const panel=$('dialog')
function show(title,content){
 $('article').innerHTML='<h3>'+title+'</h3>'+content
 panel.setAttribute('aria-label',title)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()}
const shopLink='<a class="action" onclick="panel.close()" href="#shop">Shop collection ↗</a>'
function openMenu(){
 show('JANI',shopLink+'<button class="action" onclick="studio()">Custom studio</button><button class="action" onclick="searchShop()">Search</button><button class="action" onclick="bag()">Shopping bag</button>')
}
function searchShop(){
 show('Search','<input placeholder="Search by piece or colour" aria-label="Search collection"><aside>'+cards()+'</aside>')
 $('input').oninput=e=>$('aside').innerHTML=cards(e.target.value)
 $('input').focus()
}
let cart=[]
try{cart=JSON.parse(localStorage.getItem('jani-v1')||'[]')}catch{}
function save(){
 $('#count').textContent=cart.reduce((sum,item)=>sum+item.qty,0)
 try{localStorage.setItem('jani-v1',JSON.stringify(cart))}catch{}
}
save()
function studio(){product(0,true)}
function product(id,custom=false){
 const [name,price,color,desc]=products[id]
 show(custom?'Custom studio':name,`
 ${custom?'<select aria-label="Choose piece" onchange="product(+this.value,true)">'+products.map(([n],i)=>'<option value="'+i+'" '+(i===id?'selected':'')+'>'+n+'</option>').join('')+'</select>':''}
 <button class="preview" aria-label="Toggle model view" onclick="this.firstElementChild.classList.toggle('model')">${photo(id)}<b></b></button>
 <div class="row">${color}<span>$${price}</span></div>
 <p>${desc}</p>
 <form>${custom?'<input required pattern="[A-Za-z0-9]{1,4}" maxlength="4" placeholder="Initials (1–4 letters or numbers)" aria-label="Initials">':''}
 <select required aria-label="Size"><option value="">Select size</option>${['XS','S','M','L','XL'].map(s=>'<option>'+s+'</option>').join('')}</select>
 <button class="action">Add to bag</button></form>
 ${custom?'':'<button class="link" onclick="product('+id+',true)">Personalise with initials ↗</button>'}`)
 if(custom)$('input').oninput=e=>$('b').textContent=e.target.value.toUpperCase()
 $('form').onsubmit=e=>{
 e.preventDefault()
 const size=$('form select').value, initials=custom?$('input').value.toUpperCase():''
 const item=cart.find(x=>x.id===id&&x.size===size&&x.initials===initials)
 if(item)item.qty++
 else cart.push({id,initials,size,qty:1})
 save()
 bag()
 }
}
function change(i,d){
 if((cart[i].qty+=d)<=0)cart.splice(i,1)
 save()
 bag()
}
function bag(){
 const total=cart.reduce((sum,x)=>sum+x.qty*products[x.id][1],0)
 show('Shopping bag',cart.length?cart.map(({id,qty,size,initials},i)=>`
 <div class="row item">${photo(id)}<div>${products[id][0]}<p>${size} ${initials.replace(/[^A-Z0-9]/g,'')}</p>
 <button aria-label="Decrease" onclick="change(${i},-1)">−</button> ${qty} <button aria-label="Increase" onclick="change(${i},1)">+</button></div>
 <span>$${products[id][1]*qty}</span></div>`).join('')+
 '<div class="row">Subtotal <span>$'+total+'</span></div><p>Preview collection · Checkout is not live yet.</p>'+shopLink:'<p>Your bag is empty.</p>'+shopLink)
}
