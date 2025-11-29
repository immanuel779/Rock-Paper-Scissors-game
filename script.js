let playerScore = 0;
let computerScore = 0;
const choices = ["rock", "paper", "scissors"];

// Function to handle the main game logic when a player makes a choice
function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    updateScore(result);
    displayResult(playerChoice, computerChoice, result);
    checkGameOver();
}

// Function to get a random choice for the computer
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Function to determine the winner of a single round
function determineWinner(player, computer) {
    if (player === computer) {
        return "tie";
    } else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    } else {
        return "lose";
    }
}

// Function to update the scores and display
function updateScore(result) {
    if (result === "win") {
        playerScore++;
    } else if (result === "lose") {
        computerScore++;
    }
    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("computer-score").textContent = computerScore;
}

// Function to display the result message to the user
function displayResult(player, computer, result) {
    const resultMsg = document.getElementById("results-msg");
    let message = "";

    if (result === "tie") {
        message = `It's a tie! Both chose ${player}.`;
    } else if (result === "win") {
        message = `You win! ${player} beats ${computer}.`;
    } else {
        message = `You lose! ${computer} beats ${player}.`;
    }
    resultMsg.textContent = message;
}

// Function to check if the game has reached a winning score (e.g., first to 5)
function checkGameOver() {
    if (playerScore === 5 || computerScore === 5) {
        const finalWinner = playerScore === 5 ? "You" : "Computer";
        document.getElementById("results-msg").textContent = `${finalWinner} won the game!`;
        disableOptions();
        document.querySelector(".reset-btn").style.display = "inline-block";
    }
}

// Function to disable game buttons after game over
function disableOptions() {
    const buttons = document.querySelectorAll(".options button");
    buttons.forEach(button => {
        button.disabled = true;
        button.style.cursor = "not-allowed";
    });
}

// Function to reset the game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("computer-score").textContent = computerScore;
    document.getElementById("results-msg").textContent = "Make your choice to start the game!";
    document.querySelector(".reset-btn").style.display = "none";
    
    const buttons = document.querySelectorAll(".options button");
    buttons.forEach(button => {
        button.disabled = false;
        button.style.cursor = "pointer";
    });
}
