function getComputerChoice() {
    //Gets a number between 1-3
    let choice = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (choice) {
        case 1:
            choice = "ROCK";
            break;
        case 2:
            choice = "PAPER";
            break;
        case 3:
            choice = "SCISSORS";
            break;
    }

    return choice;
}

function renderRound(message, computerChoice, humanChoice, showFullDetails) {
    const container = document.querySelector(".text-container");
    container.textContent = "";

    if (showFullDetails === true) {
        const choice = document.createElement("p");
        choice.textContent = `Your Choice: ${humanChoice} ---- Computer Choice: ${computerChoice}`

        const score = document.createElement("p");
        score.textContent = `Your Score: ${humanScore} ---- Computer Score: ${computerScore}`;

        container.append(choice, score)
    }

    const results = document.createElement("p");
    results.textContent = message;
    container.appendChild(results);
}

function playGame(computerChoice, humanChoice) {
    //Ends game 
    if (humanScore === 5 || computerScore === 5) {
        renderRound("The game is over! Refresh to play again!", false);
        return; 
    }

    let resultsMessage = "";
    let showFullDetails = true;

    if (computerChoice == "ROCK" && humanChoice == "PAPER") {
        humanScore++;
        resultsMessage = "You Win The Round!";
    } else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
        computerScore++;
        resultsMessage = "You Lose the Round!";
    } else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
        computerScore++;
        resultsMessage = "You Lose the Round!";
    } else if (computerChoice == "PAPER" && humanChoice == "SCISSORS") {
        humanScore++;
        resultsMessage = "You Win The Round!";
    } else if (computerChoice == "SCISSORS" && humanChoice == "ROCK") {
        humanScore++;
        resultsMessage = "You Win The Round!";
    } else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
        computerScore++;
        resultsMessage = "You Lose the Round!";
    } else {
        resultsMessage = "Tie! Try again!";
        showFullDetails = false;
    }

    renderRound(resultsMessage, computerChoice, humanChoice, showFullDetails);
}

let humanScore = 0;
let computerScore = 0;

let rockBtn = document.querySelector(".rock")
rockBtn.addEventListener('click', () => playGame(getComputerChoice(), "ROCK"));

let paperBtn = document.querySelector(".paper")
paperBtn.addEventListener('click', () => playGame(getComputerChoice(), "PAPER"));

let scissorsBtn = document.querySelector(".scissors")
scissorsBtn.addEventListener('click', () => playGame(getComputerChoice(), "SCISSORS"));
