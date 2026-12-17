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

const cards = document.querySelectorAll(".card");

secondCard = cards[2];

secondCard.addEventListener("click", () => {
    secondCard.classList.toggle("highlight2");
})

/** Lab 3.4 **/

let count = 0;

const incBtn = document.querySelector("#inc-btn");
const resetBtn = document.querySelector("#reset-btn");
const countDisplay =document.querySelector("#count-display");

incBtn.addEventListener("click", () => {
    count = count + 1;
    countDisplay.textContent = count;

    if (count >= 5) {
        countDisplay.style.color = "#0f766e";
    }
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
    countDisplay.style.color = "#222222";
});


/** Lab 3.5 **/

const topics = ["html", "css", "javascript"];

const topicInput = document.querySelector("#topic-input");
const topicBtn = document.querySelector("#add-topic-btn");
const topicList = document.querySelector("#topic-list");

function renderTopics() {
    topicList.innerHTML = "";

    for (let i = 0; i < topics.length; i++) {
        const li = document.createElement("li");
        li.textContent = topics[i];
        topicList.appendChild(li);
    }
}

renderTopics();

topicBtn.addEventListener("click", () => {
    const newTopic = topicInput.value.trim();

    if (newTopic !== "") {
        topics.push(newTopic);
        topicInput.value = "";
        renderTopics();
}
})


/*****   Lab 3.6   ******/

const course = {
    title: "JavaScript Basics",
    phase: 3,
    completed: false
};