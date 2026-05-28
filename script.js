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
