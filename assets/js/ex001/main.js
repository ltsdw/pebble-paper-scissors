/**
 * Returns a random value between `min` e `max`.
 *
 * @param {number} min - Minimum value.
 * @param {number} max - Maximum value.
 * @returns {number} Random value.
 */
const getRandomInt = (min, max) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Instructs the pseudo-random machine to choose a move.
 *
 * @param {Element} aiChoice - Div field for the ai move.
 * @param {Element} aiRock - Image of the pebble.
 * @param {Element} aiPaper - Image of the paper.
 * @param {Element} aiScissors - Image of the scissors.
 * @returns {string} A string representing the pseudo-random move chosen.
 */
const aiPlayMove = (aiChoice, aiRock, aiPaper, aiScissors) => {
    /** @type {string[]} */
    const choices = ["rock", "paper", "scissors"];
    const choice = choices[getRandomInt(0, choices.length - 1)];

    while (aiChoice.firstChild) {
        aiChoice.removeChild(aiChoice.firstChild);
    }

    if (choice === "rock") {
        aiChoice.appendChild(aiRock);
    } else if (choice === "paper") {
        aiChoice.appendChild(aiPaper);
    } else {
        aiChoice.appendChild(aiScissors);
    }

    return choice;
};

/**
 * Instructs the pseudo-random machine to choose a move.
 *
 * @param {Element} gameOverlay - Div element for the game screen section.
 * @param {Element} resultOverlay - Div element for the result screen section.
 * @param {Element} textMessage - Div element for the text placement.
 * @param {string} text - Text with the result of the match.
 */
const showResultMessage = (gameOverlay, resultOverlay, textMessage, text) => {
    gameOverlay.classList.add("blurred");
    textMessage.textContent = text;
    resultOverlay.classList.add("visible");
};

/**
 * Decides whether the player or the machine won.
 *
 * @param {string} aiChoice - String representing the machine move.
 * @param {string} playerChoice - String representing the player move.
 * @return {"draw" | "ai" | "player"} - The winner (either "ai", "player" or "draw").
 */
const getWinner = (aiChoice, playerChoice) => {
    if (aiChoice === playerChoice) {
        return "draw";
    } else if (aiChoice === "rock" && playerChoice === "scissors") {
        return "ai";
    } else if (aiChoice === "scissors" && playerChoice === "paper") {
        return "ai";
    } else if (aiChoice === "paper" && playerChoice === "rock") {
        return "ai";
    } else {
        return "player";
    }
};

/**
 * Decides whether the player or the machine won.
 *
 * @param {Element} gameOverlay - Div element for the game screen section.
 * @param {Element} resultOverlay - Div element for the result screen section.
 * @param {Element} textMessage - Div element for the text placement.
 * @param {string} playerChoice - String representing the player move.
 * @param {Element} aiChoice - Div field for the ai move.
 * @param {Element} aiRock - Image of the pebble.
 * @param {Element} aiPaper - Image of the paper.
 * @param {Element} aiScissors - Image of the scissors.
 */
const drawWinner = (
    gameOverlay,
    resultOverlay,
    textMessage,
    playerChoice,
    aiChoice,
    aiRock,
    aiPaper,
    aiScissors,
) => {
    const aiChoiceText = aiPlayMove(aiChoice, aiRock, aiPaper, aiScissors);
    const winner = getWinner(aiChoiceText, playerChoice);

    if (winner === "player") {
        showResultMessage(gameOverlay, resultOverlay, textMessage, "YOU WIN!");
    } else if (winner === "draw") {
        showResultMessage(gameOverlay, resultOverlay, textMessage, "DRAW!");
    } else {
        showResultMessage(gameOverlay, resultOverlay, textMessage, "YOU LOST!");
    }
};

/**
 * Connects the events related to the player interaction.
 *
 * @param {Element} gameOverlay - Div element for the game screen section.
 * @param {Element} resultOverlay - Div element for the result screen section.
 * @param {Element} textMessage - Div element for the text placement.
 * @param {Element} playerChoice - Div element for the player move.
 * @param {Element} playerRock - Image of the pebble.
 * @param {Element} playerPaper - Image of the paper.
 * @param {Element} playerScissors - Image of the scissors.
 * @param {Element} aiChoice - Div field for the ai move.
 * @param {Element} aiRock - Image of the pebble.
 * @param {Element} aiPaper - Image of the paper.
 * @param {Element} aiScissors - Image of the scissors.
 */
const connectPlayerEvents = (
    gameOverlay,
    resultOverlay,
    textMessage,
    playerChoice,
    playerRock,
    playerPaper,
    playerScissors,
    aiChoice,
    aiRock,
    aiPaper,
    aiScissors,
) => {
    playerRock.addEventListener("click", (event) => {
        playerChoice.appendChild(event.target);

        drawWinner(
            gameOverlay,
            resultOverlay,
            textMessage,
            "rock",
            aiChoice,
            aiRock,
            aiPaper,
            aiScissors,
        );
    });
    playerPaper.addEventListener("click", (event) => {
        playerChoice.appendChild(event.target);
        drawWinner(
            gameOverlay,
            resultOverlay,
            textMessage,
            "paper",
            aiChoice,
            aiRock,
            aiPaper,
            aiScissors,
        );
    });
    playerScissors.addEventListener("click", (event) => {
        playerChoice.appendChild(event.target);

        drawWinner(
            gameOverlay,
            resultOverlay,
            textMessage,
            "scissors",
            aiChoice,
            aiRock,
            aiPaper,
            aiScissors,
        );
    });
};

/**
 * Resets the machine moves for a new game.
 *
 * @param {Element} aiChoice - Div field for the ai move.
 * @param {Element} aiRockDiv - Div for the rock image.
 * @param {Element} aiRock - Image of the pebble.
 * @param {Element} aiPaperDiv - Div for the paper image.
 * @param {Element} aiPaper - Image of the paper.
 * @param {Element} aiScissorsDiv - Div for the scissors image.
 * @param {Element} aiScissors - Image of the scissors.
 */

const resetAiFields = (
    aiChoice,
    aiRockDiv,
    aiRock,
    aiPaperDiv,
    aiPaper,
    aiScissorsDiv,
    aiScissors,
) => {
    while (aiChoice.firstChild) {
        aiChoice.removeChild(aiChoice.firstChild);
    }

    if (aiRockDiv.children.length === 0) {
        aiRockDiv.appendChild(aiRock);
    }
    if (aiPaperDiv.children.length === 0) {
        aiPaperDiv.appendChild(aiPaper);
    }
    if (aiScissorsDiv.children.length === 0) {
        aiScissorsDiv.appendChild(aiScissors);
    }
};

/**
 * Resets the player moves to start a new game.
 *
 * @param {Element} gameOverlay - Div element for the game screen section.
 * @param {Element} resultOverlay - Div element for the result screen section.
 * @param {Element} playerChoice - Div element for the player move.
 * @param {Element} playerRockDiv - Div for the pebble image.
 * @param {Element} playerRock - Image of the pebble.
 * @param {Element} playerPaperDiv - Div for the paper image.
 * @param {Element} playerPaper - Image of the paper.
 * @param {Element} playerScissorsDiv - Div for the scissors image.
 * @param {Element} playerScissors - Image of the scissors.
 */
const resetGame = (
    gameOverlay,
    resultOverlay,
    playerChoice,
    playerRockDiv,
    playerRock,
    playerPaperDiv,
    playerPaper,
    playerScissorsDiv,
    playerScissors,
) => {
    while (playerChoice.firstChild) {
        playerChoice.removeChild(playerChoice.firstChild);
    }

    if (playerRockDiv.children.length === 0) {
        playerRockDiv.appendChild(playerRock);
    }
    if (playerPaperDiv.children.length === 0) {
        playerPaperDiv.appendChild(playerPaper);
    }
    if (playerScissorsDiv.children.length === 0) {
        playerScissorsDiv.appendChild(playerScissors);
    }

    resultOverlay.classList.remove("visible");
    gameOverlay.classList.remove("blurred");
};

/*
 *
 * Main Function
 *
 */
(() => {
    window.addEventListener("load", () => {
        /** @type {Element | null} */
        const gameOverlay = window.document.querySelector("div#game_overlay");
        /** @type {Element | null} */
        const resultOverlay =
            window.document.querySelector("div#result_overlay");
        /** @type {Element | null} */
        const textMessage = window.document.querySelector("div#text_message");
        /** @type {Element | null} */
        const playerRockDiv = window.document.querySelector(
            "div#player_rock_div",
        );
        /** @type {Element | null} */
        const playerPaperDiv = window.document.querySelector(
            "div#player_paper_div",
        );
        /** @type {Element | null} */
        const playerScissorsDiv = window.document.querySelector(
            "div#player_scissors_div",
        );
        /** @type {Element | null} */
        const playerRock = window.document.querySelector("img#player_rock");
        /** @type {Element | null} */
        const playerPaper = window.document.querySelector("img#player_paper");
        /** @type {Element | null} */
        const playerScissors = window.document.querySelector(
            "img#player_scissors",
        );
        /** @type {Element | null} */
        const playerChoice = window.document.querySelector("div#player_choice");

        /** @type {Element | null} */
        const aiRockDiv = window.document.querySelector("div#ai_rock_div");
        /** @type {Element | null} */
        const aiPaperDiv = window.document.querySelector("div#ai_paper_div");
        /** @type {Element | null} */
        const aiScissorsDiv = window.document.querySelector(
            "div#ai_scissors_div",
        );
        /** @type {Element | null} */
        const aiRock = window.document.querySelector("img#ai_rock");
        /** @type {Element | null} */
        const aiPaper = window.document.querySelector("img#ai_paper");
        /** @type {Element | null} */
        const aiScissors = window.document.querySelector("img#ai_scissors");
        /** @type {Element | null} */
        const aiChoice = window.document.querySelector("div#ai_choice");

        resultOverlay.addEventListener("click", (_) => {
            resetGame(
                gameOverlay,
                resultOverlay,
                playerChoice,
                playerRockDiv,
                playerRock,
                playerPaperDiv,
                playerPaper,
                playerScissorsDiv,
                playerScissors,
            );
            resetAiFields(
                aiChoice,
                aiRockDiv,
                aiRock,
                aiPaperDiv,
                aiPaper,
                aiScissorsDiv,
                aiScissors,
            );
        });

        connectPlayerEvents(
            gameOverlay,
            resultOverlay,
            textMessage,
            playerChoice,
            playerRock,
            playerPaper,
            playerScissors,
            aiChoice,
            aiRock,
            aiPaper,
            aiScissors,
        );
    });
})();
