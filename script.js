const screens = document.querySelectorAll(".screen");

const words = {
    easy: [
        "apple","chair","river","bread","plant","mouse","clock","phone","table","water",
        "stone","grass","cloud","fruit","paper","music","beach","green","sweet","earth"
    ],
    medium: [
        "computer","internet","function","variable","database","language","network",
        "developer","algorithm","software","hardware","terminal","compiler","browser"
    ],
    hard: [
        "cryptography","virtualization","microservices","authentication",
        "polymorphism","encapsulation","inheritance","normalization",
        "synchronization","multithreading"
    ]
};

let currentWord = "";
let level = "";
let score = 0;
let timer;
let timeLeft = 30;

/* Screen control */
function showScreen(id) {
    screens.forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* Start game */
function startGame(selectedLevel) {
    level = selectedLevel;
    score = 0;
    document.getElementById("score").innerText = score;
    document.getElementById("levelTitle").innerText =
        selectedLevel.toUpperCase() + " LEVEL";
    showScreen("game");
    nextWord();
}

/* Go back to levels */
function goToLevels() {
    clearInterval(timer);
    showScreen("levels");
}

/* Scramble logic */
function scramble(word) {
    let arr = word.split("");
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join("");
}

/* Next word */
function nextWord() {
    clearInterval(timer);
    timeLeft = 30;
    document.getElementById("time").innerText = timeLeft;
    document.getElementById("userInput").value = "";

    currentWord = words[level][Math.floor(Math.random() * words[level].length)];
    document.getElementById("scrambledWord").innerText =
        scramble(currentWord);

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;
        if (timeLeft === 0) endGame();
    }, 1000);
}

/* Check answer */
function checkWord() {
    const input = document.getElementById("userInput").value.toLowerCase();
    if (input === currentWord) {
        score++;
        document.getElementById("score").innerText = score;
        nextWord();
    }
}

/* End game */
function endGame() {
    clearInterval(timer);
    document.getElementById("finalScore").innerText = score;
    showScreen("result");
}

let attempts = 0;
let correct = 0;
let paused = false;

/* Pause */
function pauseGame() {
    clearInterval(timer);
    paused = true;
    showScreen("pause");
}

/* Resume */
function resumeGame() {
    paused = false;
    showScreen("game");
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;
        if (timeLeft === 0) endGame();
    }, 1000);
}

/* Override checkWord */
function checkWord() {
    const input = document.getElementById("userInput").value.toLowerCase();
    attempts++;

    if (input === currentWord) {
        correct++;
        score++;
        document.getElementById("score").innerText = score;
        nextWord();
    }
}

/* Override endGame */
function endGame() {
    clearInterval(timer);

    document.getElementById("attempts").innerText = attempts;
    document.getElementById("correct").innerText = correct;
    document.getElementById("accuracy").innerText =
        attempts === 0 ? 0 : Math.round((correct / attempts) * 100);

    document.getElementById("finalScore").innerText = score;
    showScreen("stats");
}
