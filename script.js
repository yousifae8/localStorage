let lorem = document.getElementById("lorem");
let butTon = document.getElementById("butTon");
let text = document.getElementById("text");


function change(){
    lorem.innerHTML = text.value;
}

butTon.addEventListener("click", change)

let parrent = document.getElementById("parrent");
let Two = document.getElementById("Two");

function chan(){
    const newpara = document.createElement("p");
    newpara.innerHTML = textBox.value;
    parrent.appendChild(newpara)
    parrent.className = "child"
}
Two.addEventListener("click", chan)