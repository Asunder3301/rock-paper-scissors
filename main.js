function getComputerChoice() {
    //Gets a number between 1-3
    let choice = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (choice) {
        case 1:
            console.log("Rock!");
            break;
        case 2:
            console.log("Paper!");
            break;
        case 3:
            console.log("Scissors!");
            break;
    }
}

function getHumanChoice() {
    let choice = prompt("Please enter: rock, paper, or scissors", "(e.g. Paper)");
    choice = choice.toUpperCase();

    console.log(choice);
}

getHumanChoice();