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

function displayChoice(computerChoice, humanChoice) {
    let choices = document.querySelector(".choices");
    choices.textContent = `Your Choice: ${humanChoice} ---- Computer Choice: ${computerChoice}`;
}

function displayWinner(num) {
    let winnerText = document.querySelector(".winner");

    if(num === 1) {
        winnerText.textContent = "You Win The Round!";
    } else if (num === 2) {
        winnerText.textContent = "You Lose the Round!";
    } else {
        winnerText.textContent = "Tie! Try again!"
    }
}

function displayScore() {
    let scoreText = document.querySelector(".score");
    scoreText.textContent = `Your Score: ${humanScore} ---- Computer Score: ${computerScore}`;
    }

function playGame(computerChoice, humanChoice) {

    //Ends game 
    if (humanScore === 5 || computerScore === 5) {
        console.log("The game is over! Refresh to play again.");
        return; 
    }

    if (computerChoice == "ROCK" && humanChoice == "PAPER") {
        humanScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(1);
    } else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
        computerScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(2);
    } else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
        computerScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(2);
    } else if (computerChoice == "PAPER" && humanChoice == "SCISSORS") {
        humanScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(1);
    } else if (computerChoice == "SCISSORS" && humanChoice == "ROCK") {
        humanScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(1);
    } else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
        computerScore++;
        displayChoice(computerChoice, humanChoice);
        displayScore();
        displayWinner(2);
    } else {
        displayWinner();
    }
}

let humanScore = 0;
let computerScore = 0;

let rockBtn = document.querySelector(".rock")
rockBtn.addEventListener('click', () => playGame(getComputerChoice(), "ROCK"));

let paperBtn = document.querySelector(".paper")
paperBtn.addEventListener('click', () => playGame(getComputerChoice(), "PAPER"));

let scissorsBtn = document.querySelector(".scissors")
scissorsBtn.addEventListener('click', () => playGame(getComputerChoice(), "SCISSORS"));
