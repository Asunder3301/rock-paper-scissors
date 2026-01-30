//getComputerChoice
//store that number in a variable
//switch statement 

function getComputerChoice() {
    let a = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (a) {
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

for(let i = 0; i < 10; i++) {
    getComputerChoice();
}