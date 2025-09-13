//selecting "addpopupbutton" "overlay" "popup"
var addpopupbutton = document.getElementById("addpopupbutton")
var popoverlay = document.querySelector(".overlay")
var popup = document.querySelector(".popup")

addpopupbutton.addEventListener("click",function(){
   popoverlay.style.display="block";
   popup.style.display="block";
}) 

var cancelpopup = document.getElementById("cancelpopup")

cancelpopup.addEventListener("click",function(event){
   event.preventDefault()
   popoverlay.style.display="none";
   popup.style.display="none";
})

//selecting "box" "addpopup" "booktitle input" "bookauthor input"

var booktitle = document.getElementById("booktitle-input")
var bookauthor = document.getElementById("bookauthor-input")
var box = document.getElementById("box")
var addpopup = document.getElementById("addpopup")
var description = document.getElementById("description")

addpopup.addEventListener("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","box-container")
    div.innerHTML =`<h2>${booktitle.value}</h2>
    <h4>${bookauthor.value}</h4>
    <p>${description.value}</p>
    <button onclick="canxel(event)">Delete</button>`
    box.append(div)
    popoverlay.style.display="none";
    popup.style.display="none";    
})

function canxel(event){
   event.target.parentElement.remove()
}
