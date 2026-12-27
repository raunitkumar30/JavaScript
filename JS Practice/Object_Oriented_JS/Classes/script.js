// Blueprint for creating Pencil objects
class CreatePencil {
    // Runs automatically when a new instance is created with `new`
    constructor(name, company, price, color) {
        this.name = name;       // Pencil name
        this.company = company; // Brand / manufacturer
        this.price = price;     // Price of the pencil
        this.color = color;     // Ink / text color used when writing
    }

    // Prototype method shared by all CreatePencil instances
    write(text) {
        let h1 = document.createElement("h1"); // Create an <h1> element
        h1.textContent = text;                 // Set the text to display
        h1.style.color = this.color;           // Use this pencil's color
        document.body.appendChild(h1);         // Add the heading to the page
    }
    
    erase() {
        document.body.querySelectorAll("h1").forEach((elem) => {
            if (elem.style.color === this.color) {
                elem.remove();
            }
        });
    }
}

// Create two separate pencil instances
let p1 = new CreatePencil("nataraj", "nataraj", 10, "black");
let p2 = new CreatePencil("apsara", "apsara", 10, "blue");