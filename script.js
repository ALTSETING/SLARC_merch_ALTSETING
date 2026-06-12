console.log("WELCOME TO #!&?");

document
.querySelectorAll(
"button"
)

.forEach(

button=>{

button.onclick=()=>{

button.style.transform=

"scale(.95)";

setTimeout(

()=>{

button.style.transform="";

},

150

)

}

}
)
