//Guess number game – use while to ask until correct

const correctNumber = 7;
let guess;

while (guess !== correctNumber) {
    const input = prompt("Guess a number between 1 and 10:");

    if (input === null) {
        console.log("Game cancelled.");
        break;
    }

    if (input.trim() === "") {
        console.log("Please enter a number, not an empty value.");
        continue;
    }

    guess = Number(input);

    if (Number.isNaN(guess)) {
        console.log("That is not a valid number. Try again!");
    } else if (guess !== correctNumber) {
        console.log("Wrong guess, try again!");
    } else {
        console.log("Congratulations! You guessed the correct number.");
    }
}