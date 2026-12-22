let keyDisplay = document.querySelector("h1");

window.addEventListener("keydown", function(event) {
    if(keyDisplay.textContent === " ") {
        keyDisplay.textContent = "Space";
    }
    else{
        keyDisplay.textContent = event.key;
    }
})