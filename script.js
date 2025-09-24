let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
    const choice = prompt("Choose Rock, Paper, or Scissors").toLowerCase();

    return choice;
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let play = getRandomInt(3);
    if (play === 0) {
        return "rock"
    } else if (play === 1) {
        return "paper"
    } else if (play === 2) {
        return "scissors"
    }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "rock") {
    if (computerChoice === "rock") {
        console.log("Tied! You both played Rock");
    } else if (computerChoice === "paper") {
        console.log("You lose! Paper beats Rock");
        computerScore++;
    } else if (computerChoice === "scissors") {
        console.log("You win! Rock beats scissors");
        humanScore++;
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "rock") {
        console.log("You win! Paper beats Rock");
        humanScore++;
    } else if (computerChoice === "paper") {
        console.log("Tied! You both played Paper");
    } else if (computerChoice === "scissors") {
        console.log("You lose! Scissors beats paper");
        computerScore++;
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
        console.log("You lose! Rock beats scissors");
        computerScore++;
    } else if (computerChoice === "paper") {
        console.log("You win! Scissors beats paper");
        humanScore++;
    } else if (computerChoice === "scissors") {
        console.log("Tied! You both played scissors");
    }
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
