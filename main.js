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


    function displayScore() {
        console.log("<----SCORE---->");
        console.log(`Your score: ${humanScore}\tComputer score: ${computerScore}`);
        console.log("\n")
    }

    function displayResults(computerChoice, humanChoice) {
        formattedComputerChoice = computerChoice.slice(0,1) + computerChoice.slice(1).toLowerCase();
        formattedHumanChoice = humanChoice.slice(0,1) + humanChoice.slice(1).toLowerCase();

       console.log("<----RESULTS---->");

        if (humanScore++) {
            console.log(`You win! ${formattedHumanChoice} beats ${formattedComputerChoice}!`);
        } else {
            console.log(`You lose! ${formattedComputerChoice} beats ${formattedHumanChoice}!`);
        }
    }

    function playRound(computerChoice, humanChoice) {
        if (computerChoice == "ROCK" && humanChoice == "PAPER") {
            humanScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
            computerScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
            computerScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else if (computerChoice == "PAPER" && humanChoice == "SCISSORS") {
            humanScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else if (computerChoice == "SCISSORS" && humanChoice == "ROCK") {
            humanScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
            computerScore++;
            displayResults(computerChoice, humanChoice);
            displayScore();
        } else {
            console.log("Tie! Try again!");
        }
    }

    for (let i = 1; i <= 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(computerChoice, humanChoice);
    }

    function displayFinalScore() {
        console.log("<----FINAL SCORE---->");
        console.log(`Your score: ${humanScore}\tComputer score: ${computerScore}`);
    }

    displayFinalScore();
}

playGame();