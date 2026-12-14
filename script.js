const btn = document.querySelector(".primary-btn");

btn.addEventListener("click", () => {
    btn.textContent = "Clicked!";
})

/***** Lab 3.2 ******/

const form = document.querySelector("form");
const nameInput = document.querySelector("#username");
const greetingMsg = document.querySelector("#greeting-msg");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userName = nameInput.value;
    greetingMsg.textContent = `Welcome to Full Stack course, ${userName}!`;
})

/** Lab 3.3 **/
const firstCard = document.querySelector(".card");

firstCard.addEventListener("click", () => {
    firstCard.classList.toggle("highlight");
})

const thirdCard = document.querySelector(".card");

thirdCard.addEventListener("click", () => {
    thirdCard.classList.toggle("highlight2");
    })