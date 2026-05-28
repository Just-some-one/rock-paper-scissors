let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {

    let choice = Math.random() * 30;

    if (choice <= 10) {
        return "rock";
    } else if (choice <= 20) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {

    return window.prompt("what is your choice : rock - paper - scissors?");
}

