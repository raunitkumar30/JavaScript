let form = document.querySelector("form");
let username = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let img = document.querySelector("#photo");
let cardsContainer = document.querySelector("#cards-container");

function createUserCard(user, onRemove) {
    const card = document.createElement("article");
    card.className = "bg-[#1a1b1e] border border-neutral-800 rounded-2xl p-4 flex flex-col items-center text-center gap-1.5";

    const avatar = document.createElement("img");
    avatar.src = user.img;
    avatar.alt = user.username;
    avatar.className = "w-12 h-12 rounded-full object-cover mb-1 border border-neutral-700";

    const name = document.createElement("h2");
    name.className = "text-sm font-semibold text-white";
    name.textContent = user.username;

    const role = document.createElement("p");
    role.className = "text-xs text-neutral-400";
    role.textContent = user.role;

    const bio = document.createElement("p");
    bio.className = "text-xs text-neutral-400/90 leading-relaxed";
    bio.textContent = user.bio;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.className = "mt-2 text-xs text-red-400 hover:text-red-300 cursor-pointer";
    removeBtn.addEventListener("click", () => onRemove(user.id));

    card.append(avatar, name, role, bio, removeBtn);
    return card;
}



const userManager = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitForm.bind(this));
    },
    submitForm: function (e) {
        e.preventDefault();
        this.addUser();
    },
    addUser: function () {
        this.users.push({
            id: Date.now(),
            username: username.value,
            role: role.value,
            bio: bio.value,
            img: img.value,
        });
        form.reset();
        this.renderUI();
    },
    renderUI: function () {
        cardsContainer.innerHTML = "";
        this.users.forEach((user) => {
            cardsContainer.append(createUserCard(user, this.removeUser.bind(this)));
        });
    },
    removeUser: function (id) {
        this.users = this.users.filter((user) => user.id !== id);
        this.renderUI();
    },
}

userManager.init();