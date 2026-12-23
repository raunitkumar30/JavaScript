let form = document.querySelector("form");
let nm =document.querySelector("#name");
let email =document.querySelector("#email");
let pass=document.querySelector("#pass");
let gender=document.querySelector("#gender");
let about=document.querySelector("#about");

form.addEventListener("submit",function(delts){
    delts.preventDefault();

    if(nm.value.length <= 2){
        document.querySelector("#hide").style.display = "initial";
    }else{
        document.querySelector("#hide").style.display = "none";
    }
})
