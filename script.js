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

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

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

    let i = 0;

    while (i < 5) {
        const humanSelection = getHumanChoice();

        if (humanSelection === null) {
            console.log("Invalid choice! Try again.");
            continue;
        }

        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
        i++;
    }

    console.log("Final Score:");
    console.log("Human: " + humanScore);
    console.log("Computer: " + computerScore);

    if (humanScore > computerScore) {
        console.log("Final Result: You are the winner!");
    } else if (computerScore > humanScore) {
        console.log("Final Result: Computer is the winner!");
    } else {
        console.log("Final Result: Match is a draw!");
    }
}

playGame();