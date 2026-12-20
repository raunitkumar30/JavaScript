//select all the list items and log them to the console
let listItems = document.querySelectorAll("li");

listItems.forEach(function(item) {
    console.log(item.textContent);
});



console.log("Another way most useful way to select all the list items and log them to the console");
//select all the list items and log them to the console
let listItems2 = document.getElementsByTagName("li");
for (let i = 0; i < listItems2.length; i++) {
    console.log(listItems2[i].textContent);
}


//select a paragraph and change its content with "Hello, World!"

let paragraph = document.querySelectorAll("p");
paragraph[0].innerHTML = "<h2>Hello, World! done by JS</h2>";


//create a new list item and append it to the unordered list
let nl = document.createElement("li");
let ul = document.querySelector("ul");
nl.textContent = "New List Item added by JS";
ul.appendChild(nl);

//create a new image element and set its source to an image of your choice, then append it to the body of the document
let img=document.createElement("img");
let body=document.querySelector("body");
img.setAttribute("src","https://images.unsplash.com/photo-1797499522243-47f5a8fe7585?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
body.appendChild(img);
img.style.width="300px"; //set the width of the image to 300px


