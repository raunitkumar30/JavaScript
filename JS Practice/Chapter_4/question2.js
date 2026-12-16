//Rock-paper-scissors:

function playGame(playerChoice1,playerChoice2) {
    if (playerChoice1 === playerChoice2) {
        return "It's a tie!";
    }
    else if ((playerChoice1 === "rock" && playerChoice2 === "scissors") ||
             (playerChoice1 === "scissors" && playerChoice2 === "paper") ||
             (playerChoice1 === "paper" && playerChoice2 === "rock")) {
        return "Player 1 wins!";
    }
    else {
        return "Player 2 wins!";
    }
}

// Example usage:
console.log(playGame("rock", "scissors")); // Player 1 wins!
console.log(playGame("paper", "rock"));    // Player 1 wins!
console.log(playGame("scissors", "paper")); // Player 1 wins!
console.log(playGame("rock", "rock"));      // It's a tie!
console.log(playGame("paper", "scissors")); // Player 2 wins!
    