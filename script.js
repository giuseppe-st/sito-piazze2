let slides=document.querySelectorAll(".slide")
let index=0

function cambiaSlide(){

slides[index].classList.remove("active")

index++

if(index>=slides.length){
index=0
}

slides[index].classList.add("active")

}

setInterval(cambiaSlide,4000)



let elements=document.querySelectorAll(".fade")

window.addEventListener("scroll",()=>{

elements.forEach(el=>{

let pos=el.getBoundingClientRect().top
let screen=window.innerHeight

if(pos<screen-100){
el.classList.add("show")
}

})

})



function openLightbox(src){

let box=document.getElementById("lightbox")

let img=document.getElementById("lightbox-img")

img.src=src

box.style.display="flex"

}

function closeLightbox(){
document.getElementById("lightbox").style.display="none"
}