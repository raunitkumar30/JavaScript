//Login message:

// let isLoggedIn = true;
// let isAdmin = false;
// Show different messages based on combination


let isLoggedIn = true;
let isAdmin = false;

function loginMessage(isLoggedIn, isAdmin) {
    if (isLoggedIn && isAdmin) {
        console.log("Welcome Admin");
    } else if (isLoggedIn && !isAdmin) {
        console.log("Welcome User");
    } else {
        console.log("Please log in");
    }
}

loginMessage(isLoggedIn, isAdmin); // Output: Welcome User