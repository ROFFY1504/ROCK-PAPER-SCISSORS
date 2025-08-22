
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    const choices = ["rock", "paper", "scissors"];
    const emojis = {
        rock: "👊",
        paper: "🤚",
        scissors: "✌"
    };

    const computerChoice  = choices[Math.floor(Math.random() * 3)];

    const UserElem = document.getElementById("user-choice");
    const compElem = document.getElementById("computer-choice");
    const resultElem = document.getElementById("result");

    // Reset styles
    UserElem.className = "choice-icon";
    compElem.className = "choice-icon";
    resultElem.className = "result";

    // Show icons
    UserElem.textContent = emojis[playerChoice];
    compElem.textContent = emojis[computerChoice];

    let result = "";
    let outcome = "draw";

    if (playerChoice === computerChoice) {
        result = "It's a draw!";
        outcome = "draw";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        result = 'You Win! ${playerChoice} beats ${computerChoice}';
        outcome = "win";
    } else {
        computerScore++;
        result = 'You Lose! ${computerChoice} beats ${playerChoice}';
        outcome = "lose";
    }

    // Apply effect 
    if (outcome === "win") {
        UserElem.classList.add("win-glow");
        compElem.classList.add("lose-shake");
        resultElem.classList.add("win");
    } else if (outcome === "lose") {
        compElem.classList.add("win-glow");
        UserElem.classList.add("lose-shake");
        resultElem.classList.add("lose");
    } else {
        resultElem.classList.add("draw");
    }

    resultElem.textContent = result;
    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("computer-score").textContent = computerScore;
}