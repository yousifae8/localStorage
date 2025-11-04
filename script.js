const parent = document.getElementById("parent");
const addButton = document.getElementById("addButton");
const textBar = document.getElementById("textBar");
const removeButton = document.getElementById("removeButton");
const clearButton = document.getElementById("clear");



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





removeButton.addEventListener("click", remove)
addButton.addEventListener("click", add)
