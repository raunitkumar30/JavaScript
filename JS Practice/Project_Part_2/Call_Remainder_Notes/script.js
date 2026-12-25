//selecting elems
let addNote = document.querySelector("#add-note");
let formModal = document.querySelector("#form-modal");
let closeForm = document.querySelector("#close-form");
let form = document.querySelector("#call-form");
let stack = document.querySelector("#stack");
let upbtn = document.querySelector("#up-btn");
let dwnbtn = document.querySelector("#down-btn");
let dots = document.querySelectorAll(".dot");
let activeCategory = null;

//modal handling
function hideForm() {
    formModal.classList.add("hidden");
}

addNote.addEventListener("click", function () {
    formModal.classList.remove("hidden");
});

closeForm.addEventListener("click", hideForm);

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hideForm();
    }
});


//image validate
function isValidImageUrl(url) {
    try {
        const parsed = new URL(url);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
}
//form handling
function validateForm(details) {
    if (!details.name) {
        alert("Enter your full name.");
        return false;
    }

    if (!details.hometown) {
        alert("Enter your home town.");
        return false;
    }

    if (!details.purpose) {
        alert("Enter the purpose of the call.");
        return false;
    }

    if (!details.category) {
        alert("Select a category.");
        return false;
    }
    if (!isValidImageUrl(details.avatar)) {
        alert("Enter a valid image URL.");
        return false;
    }

    return true;
}

//save to local storage
function saveToLocalStorage(obj) {
    if (localStorage.getItem("tasks") === null) {
        let oldTask = [];
        oldTask.unshift(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTask));
    }
    else {
        let oldTasks = localStorage.getItem("tasks");
        oldTasks = JSON.parse(oldTasks);
        oldTasks.unshift(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTasks));
    }
}


//create dynamically cards
function createCard(note) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.dataset.category = note.category;

    // Avatar
    const img = document.createElement("img");
    img.classList.add("avatar");
    img.src = note.avatar;
    img.alt = note.name;

    // Name
    const name = document.createElement("h3");
    name.textContent = note.name;

    // Card details
    const details = document.createElement("div");
    details.classList.add("card-details");

    // Home town
    const hometownRow = document.createElement("div");
    hometownRow.classList.add("info-row");

    const hometownLabel = document.createElement("span");
    hometownLabel.textContent = "Home town";

    const hometown = document.createElement("p");
    hometown.classList.add("hometown");
    hometown.textContent = note.hometown;

    hometownRow.append(hometownLabel, hometown);

    // Bookings
    const purposeRow = document.createElement("div");
    purposeRow.classList.add("info-row");

    const purposeLabel = document.createElement("span");
    purposeLabel.textContent = "Bookings";

    const purpose = document.createElement("p");
    purpose.classList.add("purpose");
    purpose.textContent = note.purpose;

    purposeRow.append(purposeLabel, purpose);

    details.append(hometownRow, purposeRow);

    // Card actions
    const actions = document.createElement("div");
    actions.classList.add("card-actions");

    const callBtn = document.createElement("button");
    callBtn.classList.add("call-btn");
    callBtn.type = "button";
    callBtn.textContent = "Call";

    const messageBtn = document.createElement("button");
    messageBtn.classList.add("message-btn");
    messageBtn.type = "button";
    messageBtn.textContent = "Message";

    actions.append(callBtn, messageBtn);

    // Combine all elements
    card.append(img, name, details, actions);

    return card;
}


form.addEventListener('submit', function (delts) {
    delts.preventDefault();

    //extract data of the form
    let details = {
        id: Date.now(),
        avatar: form.elements.imageUrl.value.trim(),
        name: form.elements.fullName.value.trim(),
        hometown: form.elements.homeTown.value.trim(),
        purpose: form.elements.purpose.value.trim(),
        category: form.elements.category.value,
    }

    if (!validateForm(details)) return;
    saveToLocalStorage(details);
    stack.prepend(createCard(details));
    form.reset();
    hideForm();
});

//load cards
function loadCards(category = null) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
    const filtered = category
        ? tasks.filter(task => task.category === category)
        : tasks;

    stack.innerHTML = "";

    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("empty-message");
        empty.textContent = category
            ? `No "${category}" reminders found.`
            : "No call reminders yet.";
        stack.append(empty);
        return;
    }

    filtered.forEach(task => stack.append(createCard(task)));
}

loadCards();

upbtn.addEventListener('click', function () {
    if (stack.children.length <= 1) {
        return;
    }
    else {
        stack.append(stack.firstElementChild);
    }
})

dwnbtn.addEventListener('click', function () {
    if (stack.children.length <= 1) {
        return;
    }
    else {
        stack.prepend(stack.lastElementChild);
    }
})


//dot click listeners
dots.forEach(dot => {
    dot.addEventListener("click", () => {
        const category = dot.dataset.category;
        dots.forEach(d => d.classList.remove("active"));

        if (activeCategory === category) {
            activeCategory = null;
        } else {
            activeCategory = category;
            dot.classList.add("active");
        }

        loadCards(activeCategory);
    });
});

