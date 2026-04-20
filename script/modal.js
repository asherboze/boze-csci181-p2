let buttons = document.querySelectorAll(".project-card-button");
let modal = document.querySelector(".hidden-modal");
let undo = document.querySelector(".undo");


const messages = [
    "For this project, I coded an algorithm that Captain Jack Sparrow now uses to navigate his ship.",
    "For this project, I tested myself by coding an entire website while I was skydiving.",
    "For this project, I coded a website for my school.",
    "For this project, I did the moonwalk, forwards, and represented it with coding.",
    "This project is special, because this is the only class where I had to use the complex mathematical functions I learned in CSCI 151. The subject of the project was...",
    "This is the last button, and I'm tired of typing soooo..."
];

for (let x = 0; x < buttons.length; x++) {
    buttons[x].addEventListener("click", () => openModal(buttons[x], messages[x]));
}

function openModal(theClicked, whatItOozes) {
    let ogMessage = document.getElementById("ogMessage");
    ogMessage.textContent = whatItOozes
    modal.classList.add("unhidden");
}

function closeModal() {
    modal.classList.remove("unhidden");
}

undo.addEventListener("click", closeModal);

