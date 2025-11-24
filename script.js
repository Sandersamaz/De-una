const btnRandom = document.querySelector("#random-btn")

function moverAleratoriamente(btn) {
    btn.style.fontWeight = "bolder"
    btn.style.fontWeight = "bolder";
    btn.style.top = Math.floor(Math.random() * 90 + 5) + "%"
    btn.style.left = Math.floor(Math.random() * 90 + 5) + "%"
} 

btnRandom.addEventListener("mouseenter", function (e){
    moverAleratoriamente(e.target)
} )