// Parent (base) class
class User {
    constructor(name, address, username, email) {
        this.name = name;
        this.address = address;
        this.username = username;
        this.email = email;
    }

    // Method available to all User instances (and subclasses like Admin)
    write(text) {
        let h1 = document.createElement("h1");
        h1.textContent = `${this.name} : ${text}`;
        document.body.appendChild(h1);
    }
}

// Child (subclass) inheriting properties and methods from User
class Admin extends User {
    constructor(name, address, username, email) {
        // Call the parent User constructor first before accessing `this`
        super(name, address, username, email);
        this.role = "admin"; // Extra property specific to Admin
    }

    // Method specific to Admin instances (not available on regular User)
    remove() {
        document.querySelectorAll("h1").forEach(function (elem) {
            elem.remove();
        });
    }
}

// Create regular User instances (have write(), no remove())
let u1 = new User("Harsh", "Bhopal", "async123", "hey@heyehey.com");
let u2 = new User("Harshita", "Delhi", "harshiiiiitaaa", "hey2@heyehey.com");

// Create an Admin instance (inherits write() from User and has remove())
let a1 = new Admin("admin1", "India", "admin", "a@a.a");