let form=document.querySelector(".form form")
let form_input=form.querySelectorAll('input')


form.addEventListener("submit",function(detls){
    detls.preventDefault();
    // console.log(form_input[0].value);
    
    let card =document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let h3= document.createElement("h3");
    h3.textContent=form_input[0].value;

    let h5=document.createElement("h5");
    h5.textContent=form_input[1].value;

    let p=document.createElement("p");
    p.textContent=form_input[2].value;

    let img= document.createElement("img");
    img.setAttribute(
        "src",
        form_input[3].value
    );

    profile.appendChild(img);

    card.appendChild(profile);
    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    form.parentElement.appendChild(card);

    form.reset();
})

