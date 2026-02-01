function getComputerChoice() {
    //Gets a number between 1-3
    let choice = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (choice) {
        case 1:
            choice = "ROCK";
            // console.log("ROCK");
            break;
        case 2:
            choice = "PAPER";
            // console.log("PAPER");
            break;
        case 3:
            choice = "SCISSORS";
            // console.log("SCISSORS");
            break;
    }

    return choice;
}

function getHumanChoice() {
    let choice = prompt("Enter: rock, paper, or scissors", "(e.g. Paper)");
    choice = choice.toUpperCase();

    //Handles invalid input
    while (choice != "ROCK" && choice != "PAPER" && choice != "SCISSORS") {
        choice = prompt("Invalid Choice. Please enter: rock, paper, scissors", "(e.g. Paper)");
        choice = choice.toUpperCase();
    }

    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(computerChoice, humanChoice) {
        if (computerChoice == "ROCK" && humanChoice == "PAPER") {
            humanScore++;
            console.log("You Win! Paper beats Rock!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
            computerScore++;
            console.log("You lose! Rock beats Scissors!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
            computerScore++;
            console.log("You lose! Paper beats Rock!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else if (computerChoice == "PAPER" && humanChoice == "SCISSORS") {
            humanScore++;
            console.log("You Win! Scissors beats Paper!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else if (computerChoice == "SCISSORS" && humanChoice == "ROCK") {
            humanScore++;
            console.log("You Win! Rock beats Scissors!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
            computerScore++;
            console.log("You lose! Scissors beats Paper!");
            console.log(`Compuer's score: ${computerScore}`);
            console.log(`Your score: ${humanScore}`);
        } else {
            console.log("Tie! Try again!");
        }
    }

    for (let i = 1; i <= 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(computerChoice, humanChoice);
    }

    console.log("Final Score");
    console.log(`Your score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
}

playGame();