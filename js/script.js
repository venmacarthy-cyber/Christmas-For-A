
const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const finalQuestionScreen = document.getElementById("finalQuestionScreen");
const unlockedScreen = document.getElementById("unlockedScreen");

const questions = [
    {
        question: "When is our anniversary?",
        answers: ["20 february 2025", "20/02/2025", "20th february 2025"]
    },
    {
        question: 'Who said "I love you" first?',
        answers: ["me", "alfred"]
    },
    {
        question: "Which country do we dream of visiting together?",
        answers: ["italy"]
    },
    {
        question: "What nickname did I create for you?",
        answers: ["alfidel"]
    }
];

let currentQuestion = 0;

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(section => {
        section.classList.remove("active");
    });

    screen.classList.add("active");
}

document.getElementById("startButton").addEventListener("click", function () {
    showScreen(quizScreen);
    displayQuestion();
});

function displayQuestion() {
    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of 5`;

    document.getElementById("questionText").textContent =
        questions[currentQuestion].question;

    document.getElementById("progressBar").style.width =
        `${(currentQuestion + 1) * 20}%`;

    document.getElementById("answerInput").value = "";
    document.getElementById("feedback").textContent = "";
    document.getElementById("answerInput").focus();
}

document.getElementById("submitAnswer").addEventListener("click", checkAnswer);

document.getElementById("answerInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
});

function checkAnswer() {
    const input = document.getElementById("answerInput");

    const userAnswer = input.value
        .trim()
        .toLowerCase()
        .replace(/[.,!?]/g, "")
        .replace(/(\d+)(st|nd|rd|th)/g, "$1");

    const correctAnswers = questions[currentQuestion].answers;

    if (correctAnswers.includes(userAnswer)) {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            displayQuestion();
        } else {
            showScreen(finalQuestionScreen);
        }
    } else {
        document.getElementById("feedback").textContent =
            "Not quite, my love! ❤️ Try again.";

        input.value = "";
        input.focus();
    }
}

// The NO button runs away!
const noButton = document.getElementById("noButton");
const choiceArea = document.getElementById("choiceArea");

function moveNoButton() {
    const maxX = choiceArea.clientWidth - noButton.offsetWidth;
    const maxY = choiceArea.clientHeight - noButton.offsetHeight;

    const randomX = Math.max(0, Math.random() * maxX);
    const randomY = Math.max(0, Math.random() * maxY);

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
}

noButton.addEventListener("pointerenter", moveNoButton);

noButton.addEventListener("click", function(event) {
    event.preventDefault();
    moveNoButton();
});

document.getElementById("yesButton").addEventListener("click", function() {
    showScreen(unlockedScreen);
});

// Reveal the Christmas message
document.getElementById("revealButton").addEventListener("click", function() {

    document.getElementById("giftMessage").classList.remove("hidden");

    document.querySelector(".memory-gallery").classList.remove("hidden");
document.querySelector(".christmas-tree-section").classList.remove("hidden");
   document.querySelector(".future-section").classList.remove("hidden");
document.querySelector(".hidden-wish-section").classList.remove("hidden");
   document.querySelector(".video-section").classList.remove("hidden");
document.querySelector(".final-message-section").classList.remove("hidden");
   this.textContent = "Your gift is open ❤️";
    this.disabled = true;

});

const treeButton = document.getElementById("treeButton");
const treeMessage = document.getElementById("treeMessage");
const christmasTree = document.getElementById("christmasTree");

treeButton.addEventListener("click", function () {

    treeMessage.classList.remove("hidden");

    christmasTree.textContent = "🎄✨";

    treeButton.textContent = "Our Christmas is magical ❤️";

    treeButton.disabled = true;

});
const futureButton = document.getElementById("futureButton");
const futureMessage = document.getElementById("futureMessage");

futureButton.addEventListener("click", function () {

    futureMessage.classList.remove("hidden");

    futureButton.textContent = "Forever, my love ❤️";

    futureButton.disabled = true;

});

// Christmas countdown using each visitor's local time

function updateCountdown() {
    const now = new Date();

    let christmasYear = now.getFullYear();

    let christmas = new Date(christmasYear, 11, 25, 0, 0, 0);

    if (now >= christmas) {
        christmasYear++;
        christmas = new Date(christmasYear, 11, 25, 0, 0, 0);
    }

    const countdown = document.getElementById("countdown");

    // Christmas Day greeting
    if (
        now.getMonth() === 11 &&
        now.getDate() === 25
    ) {
        countdown.classList.add("christmas-day");

countdown.innerHTML =
    "🎄 Merry Christmas, my love! ❤️<br>" +
    "Today is our special day! 💝";
        return;
    }

    const difference = christmas - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    countdown.textContent =
        `${days} days ${hours} hours ${minutes} minutes ${seconds} seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");
const wishStar = document.getElementById("wishStar");

wishButton.addEventListener("click", function () {

    wishMessage.classList.remove("hidden");

    wishStar.textContent = "🌟✨";

    wishButton.textContent = "My Wish Is for Us ❤️";

    wishButton.disabled = true;

});const christmasMusic = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (christmasMusic.paused) {
        christmasMusic.play();

        musicButton.textContent = "⏸ Pause Our Christmas Music";
    } else {
        christmasMusic.pause();

        musicButton.textContent = "🎵 Play Our Christmas Music";
    }

});
const finalButton = document.getElementById("finalButton");
const finalButtonMessage = document.getElementById("finalButtonMessage");

finalButton.addEventListener("click", function () {
    finalButtonMessage.classList.remove("hidden");
    finalButton.textContent = "I Choose You, Always ❤️";
    finalButton.disabled = true;
});