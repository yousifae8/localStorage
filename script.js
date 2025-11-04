
let user = localStorage.getItem("username")


const userName = document.getElementById("userName")
const showUserName = document.getElementById("showUserName")
const parent = document.getElementById("parent");
const addButton = document.getElementById("addButton");
const textBar = document.getElementById("textBar");
const removeButton = document.getElementById("removeButton");
const removeLastButton = document.getElementById("removeLast");
const clear = document.getElementById("clear");
// localStorage.clear()

const key = "key";
let array = []

console.log(array)
// for (i in array){
//     parent.appendChild(array[i])
// }

let localStorageValues = localStorage.getItem(key)

if (localStorageValues != null){
    array = localStorageValues.split(",")
}

for (let i = 0; i < array.length; i++){
    console.log(array[i])
    let val = document.createElement("p");
    val.innerHTML = array[i]
    val.className = "items"

    parent.appendChild(val)
  
}




function add(){
    const newItem = document.createElement("p")
    newItem.innerHTML = textBar.value;
    newItem.className = "items"
    
    parent.appendChild(newItem)

    // console.log(newItem.innerText)
    array.push(newItem.innerText)
    console.log(array)
    localStorage.setItem(key,array)

    
    
    // localStorage.setItem(key, )
    
    
    
    
    
    textBar.value = ""



}

function remove(){
    const paragraph = document.getElementsByClassName("items");
    if(paragraph.length > 0){
        parent.removeChild(paragraph[0])
    }
    
}

function removeLast(){
    const paragraph = document.getElementsByClassName("items");
    const len = paragraph.length
    if(paragraph.length > 0){
        parent.removeChild(paragraph[len - 1])
    }
}
function showUser(){
    
    userName.innerHTML = user


}






function clearAll(){
    const item = document.getElementsByClassName("items");
    
    let counter = item.length;
    while (counter > 0){
        parent.removeChild(item[counter -1])
        counter -= 1
    }
    localStorage.removeItem(key)
    array = []
    
    
    
    
    
}






clear.addEventListener("click", clearAll)
showUserName.addEventListener("click", showUser)
removeLastButton.addEventListener("click", removeLast)
removeButton.addEventListener("click", remove)
addButton.addEventListener("click", add)
