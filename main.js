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

let humanScore = 0;
let computerScore = 0;

function displayScore() {
    console.log("\t\t<----SCORE---->");
    console.log(`Your score: ${humanScore}\tComputer score: ${computerScore}`);
    console.log("\n")
    }

function playGame(computerChoice, humanChoice) {

    //Ends game 
    if (humanScore === 5 || computerScore === 5) {
        console.log("The game is over! Refresh to play again.");
        return; 
    }

    if (computerChoice == "ROCK" && humanChoice == "PAPER") {
        humanScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
        computerScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
        computerScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else if (computerChoice == "PAPER" && humanChoice == "SCISSORS") {
        humanScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else if (computerChoice == "SCISSORS" && humanChoice == "ROCK") {
        humanScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
        computerScore++;
        console.log(`${computerChoice}, ${humanChoice}`);
        displayScore();
    } else {
        console.log("Tie! Try again!");
    }
}

let rockBtn = document.querySelector(".rock")
rockBtn.addEventListener('click', () => playGame(getComputerChoice(), "ROCK"));

let paperBtn = document.querySelector(".paper")
paperBtn.addEventListener('click', () => playGame(getComputerChoice(), "PAPER"));

let scissorsBtn = document.querySelector(".scissors")
scissorsBtn.addEventListener('click', () => playGame(getComputerChoice(), "SCISSORS"));
