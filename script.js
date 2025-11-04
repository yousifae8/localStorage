localStorage.setItem("username", "joe")

let user = localStorage.getItem("username")

const userName = document.getElementById("userName")
const showUserName = document.getElementById("showUserName")
const parent = document.getElementById("parent");
const addButton = document.getElementById("addButton");
const textBar = document.getElementById("textBar");
const removeButton = document.getElementById("removeButton");
const removeLastButton = document.getElementById("removeLast");



function add(){
    const newItem = document.createElement("p")
    newItem.innerHTML = textBar.value;
    newItem.className = "items"
    parent.appendChild(newItem)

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



showUserName.addEventListener("click", showUser)
removeLastButton.addEventListener("click", removeLast)
removeButton.addEventListener("click", remove)
addButton.addEventListener("click", add)
