document.addEventListener("DOMContentLoaded", () => {
    const wordList = ["dairy", "kneel", "sneer", "spicy", "fairy","happy","still","aroma","aloha","cobra","ninja","mocha","pasta","salsa","zebra","scuba","sauna","quota","sauce","polka","pizza","extra","alpha","tense","dense","fence","heart","frisk","radio","arrow","ghost","alone","above","april","brain","ferry","woozy","evict","edict","truck","salad","scram","shirt","skill","santa","onion","block","train","cross","wrist","jesus","north","south","saint"];
    let word = "";
    let guessedWords = [[]];
    let availableSpace = 1;
    let guessedWordCount = 0;
    let isGameOver = false;

    const keys = document.querySelectorAll(".keyboard-row button");
    const winStatement = document.querySelector(".win-statement");

    createSquares();
    getNewWord();

function getNewWord() {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    word = wordList[randomIndex];
}

function getCurrentWordArr() {
    const numberOfGuessedWords = guessedWords.length;
    return guessedWords[numberOfGuessedWords - 1];
}

function updateGuessedWords(letter) {
    if (isGameOver) return;
    const currentWordArr = getCurrentWordArr();

    if (currentWordArr && currentWordArr.length < 5) {
        currentWordArr.push(letter);

        const availableSpaceEl = document.getElementById(String(availableSpace));
        availableSpace = availableSpace + 1;

        availableSpaceEl.innerText = letter;
        winStatement.innerText = ""; // Clear any previous warning messages
    }
}

function getTileColor(letter, index) {
    const isCorrectLetter = word.includes(letter);

    if (!isCorrectLetter) {
        return "rgb(58, 58, 60)";
    }

    const letterInThatPosition = word.charAt(index);
    const isCorrectPosition = letter === letterInThatPosition;

    if (isCorrectPosition) {
        return "rgb(83, 141, 78)";
    }

    return "rgb(181, 159, 59)";
}

  // NEW FUNCTION: Updates the keyboard button color while preserving higher-priority colors
function updateKeyColor(letter, newColor) {
    const keyEl = document.querySelector(`.keyboard-row button[data-key="${letter}"]`);
    if (!keyEl) return;

    const currentColor = keyEl.style.backgroundColor;
    const green = "rgb(83, 141, 78)";
    const yellow = "rgb(181, 159, 59)";

    // Never downgrade a green key
    if (currentColor === green) return;

    // Never downgrade a yellow key to gray
    if (currentColor === yellow && newColor !== green) return;

    keyEl.style.backgroundColor = newColor;
    keyEl.style.borderColor = newColor;
}

function handleSubmitWord() {
    if (isGameOver) return;
    const currentWordArr = getCurrentWordArr();
    if (currentWordArr.length !== 5) {
        winStatement.innerText = "Word must be five letters";
        return;
    }

    const currentWord = currentWordArr.join("");

    const firstLetterId = guessedWordCount * 5 + 1;
    const interval = 200;
    currentWordArr.forEach((letter, index) => {
        setTimeout(() => {
        const tileColor = getTileColor(letter, index);

        const letterId = firstLetterId + index;
        const letterEl = document.getElementById(letterId);
        letterEl.classList.add("animate__flipInX");
        letterEl.style = `background-color:${tileColor};border-color:${tileColor}`;

        // Update the corresponding keyboard key at the same time as the tile flip
        updateKeyColor(letter, tileColor);
      }, interval * index);
    });

    guessedWordCount += 1;

    if (currentWord === word) {
        winStatement.innerText = "Congratulations! You Win!";
        isGameOver = true;
        return;
    }

    if (guessedWords.length === 6) {
        winStatement.innerText = `Sorry! Out of guesses! The word is ${word.toUpperCase()}!`;
        isGameOver = true;
        return;
    }

    guessedWords.push([]);
}

function createSquares() {
    const gameBoard = document.getElementById("board");

    for (let index = 0; index < 30; index++) {
        let square = document.createElement("div");
        square.classList.add("square");
        square.classList.add("animate__animated");
        square.setAttribute("id", index + 1);
        gameBoard.appendChild(square);
    }
}

function handleDeleteLetter() {
    if (isGameOver) return;
    const currentWordArr = getCurrentWordArr();
    if (currentWordArr.length === 0) return;

    currentWordArr.pop();
    guessedWords[guessedWords.length - 1] = currentWordArr;

    const lastLetterEl = document.getElementById(String(availableSpace - 1));
    lastLetterEl.textContent = "";
    availableSpace = availableSpace - 1;
}

  // On-screen keyboard clicks
    for (let i = 0; i < keys.length; i++) {
        keys[i].onclick = ({ target }) => {
        const letter = target.getAttribute("data-key");

        if (letter === "enter") {
            handleSubmitWord();
            return;
        }

        if (letter === "del") {
            handleDeleteLetter();
            return;
        }

        updateGuessedWords(letter);
        };
    }

  // Physical keyboard support
document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();

    if (key === "enter") {
        handleSubmitWord();
    } else if (key === "backspace" || key === "delete") {
        handleDeleteLetter();
    } else if (/^[a-z]$/.test(key)) {
        updateGuessedWords(key);
    }
    });
});
