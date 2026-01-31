function getComputerChoice() {
    //Gets a number between 1-3
    let choice = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (choice) {
        case 1:
            console.log("ROCK");
            break;
        case 2:
            console.log("PAPER");
            break;
        case 3:
            console.log("SCISSORS");
            break;
    }
}

function getHumanChoice() {
    let choice = prompt("Enter: rock, paper, or scissors", "(e.g. Paper)");
    choice = choice.toUpperCase();

    //Handles invalid input
    while (choice != "ROCK" && choice != "PAPER" && choice != "SCISSORS") {
        choice = prompt("Invalid Choice. Please enter: rock, paper, scissors", "(e.g. Paper)");
        choice = choice.toUpperCase();
    }

    console.log(choice);
}

getHumanChoice();