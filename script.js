
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);

    if (num === 0) {
        return "rock";
    } else if (num === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let input = prompt("Choose: rock, paper, or scissors");

    if (input === null) {
        return null;
    }

    input = input.toLowerCase();

    if (input === "rock" || input === "paper" || input === "scissors") {
        return input;
    } else {
        return null;
    }
}

function playRound(humanChoice, computerChoice) {

    console.log("You chose: " + humanChoice);
    console.log("Computer chose: " + computerChoice);

    if (humanChoice === computerChoice) {
        console.log("It's a draw!");

    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log("You won!");

    } else {
        computerScore++;
        console.log("Computer won!");
    }

    console.log("Human Score: " + humanScore);
    console.log("Computer Score: " + computerScore);
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

if (humanSelection !== null) {
    playRound(humanSelection, computerSelection);
} else {
    console.log("Invalid choice!");
}
