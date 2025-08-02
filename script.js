let title = document.getElementById("title")
let price = document.getElementById("price")
let taxes = document.getElementById("taxes")
let ads = document.getElementById("ads")
let dis = document.getElementById("dis")
let total = document.getElementById("total")
let count = document.getElementById("count")
let category = document.getElementById("category")
let create = document.getElementById("create")
let search = document.getElementById("search")
let searchTitle = document.getElementById("searchTitle")
let searchCategory = document.getElementById("searchCategory")
let deleteAll = document.getElementById("DeleteAll")
let Btndelete = document.getElementById("delete")
let update = document.getElementById("update")
let tbody = document.getElementById("tbody")
let table = document.getElementById("table")
let state = 'create'
let tmp;
// get total
function getTotal(){
if(price.value != ''){
let result = (Number(price.value)+Number(taxes.value)+Number(ads.value))-dis.value;
total.innerHTML = `${result}`
total.style.backgroundColor = 'green'

}else{
    total.style.backgroundColor = 'brown'
total.innerHTML = ''

}



}

// create function
let dataPro = JSON.parse(localStorage.getItem("saveData")) || []

create.addEventListener("click" , function(){
if(title.value !== ''){
    let newPro = {
    title:title.value.toLowerCase(),
    price:price.value,
    taxes:taxes.value,
    ads:ads.value,
    dis:dis.value,
    total:total.innerHTML,
    count:count.value,
    category:category.value.toLowerCase(),
    }


    if(state === 'create'){
    
    if(newPro.count > 1){
        for(let i = 0;i<newPro.count;i++){
            dataPro.push(newPro)
            
        }
        
    }else{
        
        dataPro.push(newPro)
        
    }
   

}else{
 dataPro[ tmp ] = newPro
    create.innerHTML = 'update'
    

}



    localStorage.setItem("saveData" , JSON.stringify(dataPro))







title.value = ''
price.value = ''
taxes.value = ''
ads.value = ''
dis.value = ''
total.innerHTML = ''
count.value = ''
category.value = ''
location.reload()


}
})

// showData function 
function showData(){
let table = ''

for(let i = 0;i<dataPro.length;i++){
table+= `
<tr>

<td>${i+1}</td>
<td>${dataPro[i].title}</td>
<td>${dataPro[i].price}</td>
<td>${dataPro[i].taxes}</td>
<td>${dataPro[i].ads}</td>
<td>${dataPro[i].dis}</td>
<td>${dataPro[i].total}</td>
<td>${dataPro[i].category}</td>
<td> <button onclick="Btnupdate(${i})" id="update">update</button> </td>
<td> <button onclick="Bdelete(${i})" id="delete">delete</button> </td>
</tr>
`

}

tbody.innerHTML = table 

}
showData()

// delete function
function Bdelete(i){
dataPro.splice(i,1)
localStorage.setItem("saveData" , JSON.stringify(dataPro))
location.reload()
}

// delete All function

function DeleteAll(){
if(dataPro.length > 0){
deleteAll.style.display = "block"
for(let i = 0;i<dataPro.length;i++){
deleteAll.innerHTML = `DeleteAll(${i+1})`

}
deleteAll.addEventListener("click" , function(){
    localStorage.clear()
location.reload()
})


}else{
    deleteAll.style.display = "none"
    

}


}
DeleteAll()

// update function
function Btnupdate(i){
title.value = dataPro[i].title
price.value = dataPro[i].price
taxes.value = dataPro[i].taxes
ads.value = dataPro[i].ads
dis.value = dataPro[i].dis
count.style.display = 'none'
category.value = dataPro[i].category
getTotal()
create.innerHTML = 'update'
state = 'update'
tmp = i;
scroll({
top:0,
behavior:"smooth"
})
}

// search function
let searchMood = 'title'
function searchPro(id){
if(id === 'searchTitle'){
    searchMood = 'title'
    search.placeholder = 'SearchByTitle'
    search.value = ''
    showData()
}else{
    searchMood = 'category'
    search.placeholder = 'SearchByCategory'
    search.value = ''
    showData()
    


}
search.focus()

}
function searchData(value){
    let table = ''
if(searchMood === 'title'){
    
    for(let i = 0;i<dataPro.length;i++){
      if(dataPro[i].title.includes(value.toLowerCase())){

          table+= `
          <tr>
          
          <td>${i+1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].taxes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].dis}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].category}</td>
          <td> <button onclick="Btnupdate(${i})" id="update">update</button> </td>
          <td> <button onclick="Bdelete(${i})" id="delete">delete</button> </td>
          </tr>
          `
          
        }
        }
        
    tbody.innerHTML = table 
    

}else{
    for(let i = 0;i<dataPro.length;i++){
      if(dataPro[i].category.includes(value.toLowerCase())){

          table+= `
          <tr>
          
          <td>${i+1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].taxes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].dis}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].category}</td>
          <td> <button onclick="Btnupdate(${i})" id="update">update</button> </td>
          <td> <button onclick="Bdelete(${i})" id="delete">delete</button> </td>
          </tr>
          `
          
        }
        }
        
    tbody.innerHTML = table 
    


}



}
