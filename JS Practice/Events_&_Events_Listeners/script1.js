let paragraph = document.querySelector("p");
let origText=paragraph.textContent;
function clickHandler() {
    paragraph.textContent = "You clicked the paragraph!";
    paragraph.setAttribute("style", "color: red; font-size: 20px;");
}
paragraph.addEventListener("click", clickHandler);
paragraph.removeEventListener("click", clickHandler); //removes the click event listener from the paragraph element
paragraph.addEventListener("click", clickHandler);

// paragraph.addEventListener("click", function() {
//     let newText = "Hello, World! done by JS";
//     if (paragraph.textContent === origText) {
//         paragraph.textContent = newText;
//     } else {
//         paragraph.textContent = origText;
//     }
// });

let sel = document.querySelector("#name");
sel.addEventListener("input", function(event) {
    console.log("You entered: " + event.target.value);
});


let dev = document.querySelector("#device");
let op = document.querySelector("select");
// op.addEventListener("change", function(dets) {
//     console.dir(dets.target.value);
//     console.log("You selected: " + dets.target.value);
// }); 


op.addEventListener("change", function () {
  dev.textContent = "Device selected";
});



let form=document.querySelector(".form form")
let form_input=form.querySelectorAll('input')


form.addEventListener("submit",function(detls){
    detls.preventDefault();
    for(let i=0;i<form_input.length;i++){
        console.log(form_input[i].value);
    }
})



let abcd = document.querySelector(".abcd");
window.addEventListener("mousemove",function(dets){
    abcd.style.top= dets.clientY + "px";
    abcd.style.left= dets.clientX + "px";
})