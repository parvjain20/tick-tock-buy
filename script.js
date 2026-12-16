let itemlist = document.getElementById("itemInput")
let add  =  document.getElementById("addBtn")
let list = document.getElementById("shoppingList")
let wrong = document.getElementById("wrong")
let remain = document.getElementById("remain")
let search = document.getElementById("searchInput")
let items = []
add.addEventListener("click",function() {
    
    let text = itemlist.value.trim()  
    if (text === "") {
        wrong.innerText = "List is empty"
    }
     else {
        wrong.innerText = ""
        items.push({
            name : text ,
            purchased : false
        })
        renderItems()
        localStorage.setItem("shoppingItems", JSON.stringify(items));
     }
     itemlist.value = ""
     
})
itemlist.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        add.click()
    }
})
function renderItems(displayitem = items) {
    list.innerHTML = ""
   
    displayitem.forEach(function(item) {
        let li = document.createElement("li")
        let delbtn = document.createElement("button")
        let check = document.createElement("input")
         check.type = "checkbox"
        delbtn.innerText = "Remove"
        delbtn.addEventListener("click",function() {
         items = items.filter(function(currentitem) {
            return currentitem !== item 
        })
        localStorage.setItem("shoppingItems", JSON.stringify(items))
        renderItems()
        })
        li.innerText = item.name
        check.checked = item.purchased
        check.addEventListener("change", function() {
        item.purchased = check.checked
        localStorage.setItem("shoppingItems", JSON.stringify(items))
    })
        li.appendChild(check)
        li.appendChild(delbtn)
        list.appendChild(li)
    })
    
}
search.addEventListener("input",function(){
     let stext = search.value.trim().toLowerCase()
     let filterd = items.filter(function(item){
        return item.name.includes(stext)
     })
     renderItems(filterd)
})
  
let savingit = localStorage.getItem("shoppingItems")
if (savingit) {
    items = JSON.parse(savingit)
    renderItems()
}