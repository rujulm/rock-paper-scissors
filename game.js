function getComputerChoice() {
    let choice = Math.floor(Math.random()*3);

    switch (choice) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice() {
    let input = prompt("Please enter your choice [rock / paper / scissors]: ")
    return input.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            return "It's a draw!"
        } 
        else if (humanChoice === "paper" && computerChoice === "rock" || humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        }
        else {
            computerScore++;
            return `You lose! ${computerChoice} beats ${humanChoice}.`;
        }
    }

    let round = 0
    while (round<5) {
        console.log("Round: "+ (round+1))
        
        const humanSelection = getHumanChoice();
        console.log("You chose: " + humanSelection);

        const computerSelection = getComputerChoice();
        console.log("Computer chose: " + computerSelection);

        console.log(playRound(humanSelection,computerSelection)); 
        console.log("Your score: " + humanScore + " , Computer score: " + computerScore);
        round++;
    }

    if (humanScore > computerScore) {
        return "Final result: Congratulations! You have won the game!";
    } else if (computerScore > humanScore) {
        return "Final result: The computer has won the game!";
    } else {
        return "Final result: It's a draw!";
    }
}

console.log(playGame());



