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

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        console.log("draw");
    } else if ((humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "rock")) {

        console.log(`You Win!${humanChoice} beat ${computerChoice}`);
        humanScore++;

    } else {
        console.log(`You Lose!${computerChoice} beat ${humanChoice}`);
        computerChoice++;
    }
    console.log(`your score is ${humanScore}`);
    console.log(`computer score is ${computerScore}`);
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);