function studio(){product(12,true)}
function product(id,custom=false){
 const {name,price,color,category,description}=products[id]
 const accessory=category==='Accessories'
 const model=id<3
 const position={12:[50,41],0:[63,30],2:[61,31],3:[51,60],14:[61,33],7:[62,62]}[id]
 const related=ids.filter(n=>n!==id&&products[n].category===category).slice(0,2)
 show(custom?'Custom studio':name,`
 ${custom?'<select aria-label="Garment" onchange="product(+this.value,true)">'+customizable.map(n=>'<option value="'+n+'" '+(id===n?'selected':'')+'>'+products[n].name+'</option>').join('')+'</select>':''}
 <button class="preview" aria-label="Zoom garment" onclick="this.classList.toggle('zoom')">${image(id)}<em>+</em>
 ${custom?'<b style="left:'+position[0]+'%;top:'+position[1]+'%"></b>':''}</button>
 <div class="sideLinks"><div>${pricing(id)}<span class="shade">${color}</span></div>
 ${model&&!custom?'<button class="under" onclick="modelView(this,'+id+')">On model</button>':''}${heart(id)}</div>
 ${custom?'':'<p>'+description+'</p>'}
 <form>
 ${custom?`<input name="initials" required pattern="[A-Za-z0-9]{1,4}" maxlength="4" placeholder="Initials (1–4 letters or numbers)" aria-label="Initials" autocomplete="off">
 <div class="choices"><select aria-label="Thread colour" name="thread">${Object.keys(threads).map(t=>'<option '+(t===([12,3,2].includes(id)?'Ink':'Silver')?'selected':'')+'>'+t+'</option>').join('')}</select>
 <select name="font" aria-label="Lettering"><option>Sans</option><option>Serif</option></select></div>`:''}
 <div class="sizes">${(accessory?['One size']:sizes).map(size=>`<label><input type="radio" name="size" value="${size}" required ${accessory?'checked':''}><span>${size}</span></label>`).join('')}</div>
 <button class="action">Add to bag &nbsp; — &nbsp; ${money(price)}</button>
 </form>
 ${!custom&&position?'<button class="under" onclick="product('+id+',true)">Personalise with initials ↗</button>':''}
 <h4>Also in the collection</h4><aside>${cards(related)}</aside>`)
 const form=$('form')
 if(custom){
 const preview=$('.preview b')
 form.oninput=()=>{
 preview.textContent=form.elements.initials.value.toUpperCase()
 preview.style.color=threads[form.elements.thread.value]
 preview.style.fontFamily=form.elements.font.value==='Serif'?'Bodoni':'Syne'
 }
 $('.preview').onclick=null
 $('.preview').disabled=true
 $('.preview em').remove()
 }
 form.onsubmit=e=>{
 e.preventDefault()
 const {size,initials='',thread='Silver',font='Sans'}=Object.fromEntries(new FormData(form))
 const mark=initials.toUpperCase()
 const item=cart.find(x=>x.id===id&&x.size===size&&x.initials===mark&&x.font===font&&x.thread===thread)
 if(item)item.qty++
 else cart.push({id,initials:mark,size,qty:1,thread,font})
 save()
 bag()
 }
}
function modelView(button,id){
 const isModel=button.textContent==='On model'
 $('.preview').classList.remove('zoom')
 $('.preview img').src='assets/'+(isModel?'model':'piece')+id+'.webp'
 button.textContent=isModel?'Garment':'On model'
}
function change(i,d){
 if((cart[i].qty+=d)<=0)cart.splice(i,1)
 save()
 bag()
}
function bag(){
 const total=cart.reduce((sum,x)=>sum+x.qty*products[x.id].price,0)
 const original=cart.reduce((sum,x)=>sum+x.qty*products[x.id].original,0)
 show('Shopping bag',cart.length?cart.map(({id,qty,size,initials,thread,font},i)=>`
 <div class="row item">${image(id)}<div>${products[id].name}<p>${size} ${initials?' · '+initials+' / '+thread+' / '+font:''}</p>
 <button aria-label="Decrease" onclick="change(${i},-1)">−</button> &nbsp; ${qty} &nbsp; <button aria-label="Increase" onclick="change(${i},1)">+</button></div>
 ${pricing(id,qty)}</div>`).join('')+
 '<div class="row savings">You save <span>'+money(original-total)+'</span></div><div class="row">Subtotal <span>'+money(total)+'</span></div><p>Preview collection · Checkout is not live yet.</p>'+shopLink:'<p>Your bag is empty.</p>'+shopLink)
}
