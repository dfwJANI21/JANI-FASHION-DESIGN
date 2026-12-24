function studio(){product(12,true)}
function switchPiece(id){
 const {initials,font,size}=Object.fromEntries(new FormData($('form')))
 product(id,true)
 const form=$('form')
 form.elements.initials.value=initials
 form.elements.font.value=font
 if(size)form.elements.size.value=size
 form.oninput()
}
function product(id,custom=false){
 const {name,price,color,category,description}=products[id]
 const accessory=category==='Accessories'
 const model=id<3
 const position={12:[50,41],0:[63,30],2:[61,31],3:[51,60],14:[61,33],7:[62,62]}[id]
 const related=ids.filter(n=>n!==id&&products[n].category===category).slice(0,2)
 show(custom?'Custom studio':name,`
 ${custom?'<select aria-label="Garment" onchange="switchPiece(+this.value)">'+customizable.map(n=>'<option value="'+n+'" '+(id===n?'selected':'')+'>'+products[n].name+'</option>').join('')+'</select>':''}
 <button class="preview" aria-label="Zoom garment" onclick="this.classList.toggle('zoom')">${image(id)}<em>+</em>
 ${custom?'<b style="left:'+position[0]+'%;top:'+position[1]+'%"></b>':''}</button>
 <div class="sideLinks"><span>${color} &nbsp; / &nbsp; ${money(price)}</span>
 ${model&&!custom?'<button class="under" onclick="modelView(this,'+id+')">On model</button>':''}${heart(id)}</div>
 ${custom?'':'<p>'+description+'</p>'}
 <form>
 ${custom?`<div class="choices"><input name="initials" required pattern="[A-Za-z0-9]{1,4}" maxlength="4" placeholder="Initials (1–4)" aria-label="Initials, 1 to 4 letters or numbers" autocomplete="off">
 <select aria-label="Thread colour" name="thread">${Object.keys(threads).map(t=>'<option '+(t===([12,3,2].includes(id)?'Ink':'Silver')?'selected':'')+'>'+t+'</option>').join('')}</select>
 </div>
 <fieldset class="lettering"><legend>Lettering</legend>
 <div>${Object.entries(lettering).map(([name,family])=>'<label><input type="radio" name="font" value="'+name+'" '+(name==='Sans'?'checked':'')+'><span><b aria-hidden="true" style="font-family:'+family+'">JANI</b>'+name+'</span></label>').join('')}</div>
 </fieldset>`:''}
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
 preview.style.fontFamily=lettering[form.elements.font.value]
 for(const sample of form.querySelectorAll('.lettering b'))sample.textContent=preview.textContent||'JANI'
 }
 form.oninput()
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
 show('Shopping bag',cart.length?cart.map(({id,qty,size,initials,thread,font},i)=>`
 <div class="row item">${image(id)}<div>${products[id].name}<p>${size} ${initials?' · '+initials+' / '+thread+' / '+font:''}</p>
 <button aria-label="Decrease" onclick="change(${i},-1)">−</button> &nbsp; ${qty} &nbsp; <button aria-label="Increase" onclick="change(${i},1)">+</button></div>
 <span>${money(products[id].price*qty)}</span></div>`).join('')+
 '<div class="row">Subtotal <span>'+money(total)+'</span></div><p>Preview collection · Checkout is not live yet.</p>'+shopLink:'<p>Your bag is empty.</p>'+shopLink)
}
