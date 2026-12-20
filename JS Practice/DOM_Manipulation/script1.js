let topic = document.querySelector("h1");

topic.textContent = "DOM Manipulation is fun!";

let anchor = document.querySelector("a");
anchor.setAttribute("href", "https://www.google.com");
console.dir(anchor);


let h2=document.createElement("h2");
h2.textContent="This is a new h2 element";
document.body.prepend(h2);