let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

form.addEventListener("submit", function (delts) {
    delts.preventDefault();
    document.querySelector("#email-error").textContent="";
    document.querySelector("#password-error").textContent="";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[^\s]{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passans = passwordRegex.test(password.value);
    let isValid =true;
    if(!emailans){
        document.querySelector("#email-error").textContent="Email is incorrect";
        isValid=false;

    }

    if(!passans){
        document.querySelector("#password-error").textContent="Password is not strong";
        isValid=false;
    }

    if(isValid){
        document.querySelector("#form-message").textContent="Form is created";
    }
});
