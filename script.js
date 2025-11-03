let lorem = document.getElementById("lorem");
let butTon = document.getElementById("butTon");
let text = document.getElementById("text");


function change(){
    lorem.innerHTML = text.value;
}

butTon.addEventListener("click", change)