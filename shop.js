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
