const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

rockBtn.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("rock", computerChoice);
});

paperBtn.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("paper", computerChoice);
});

scissorsBtn.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("scissors", computerChoice);
});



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

    const resultsDiv = document.getElementById("results");
    let roundResult = '';


  if (humanChoice === "rock") {
    if (computerChoice === "rock") {
        roundResult = "Tied! You both played Rock";
    } else if (computerChoice === "paper") {
        roundResult = "You lose! Paper beats Rock";
        computerScore++;
    } else if (computerChoice === "scissors") {
        roundResult = "You win! Rock beats scissors";
        humanScore++;
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "rock") {
        roundResult = "You win! Paper beats Rock";
        humanScore++;
    } else if (computerChoice === "paper") {
        roundResult = "Tied! You both played Paper";
    } else if (computerChoice === "scissors") {
        roundResult = "You lose! Scissors beats paper";
        computerScore++;
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
        roundResult = "You lose! Rock beats scissors";
        computerScore++;
    } else if (computerChoice === "paper") {
        roundResult = "You win! Scissors beats paper";
        humanScore++;
    } else if (computerChoice === "scissors") {
        roundResult = "Tied! You both played scissors";
    }
  }


  resultsDiv.textContent = roundResult + ` | Score - You: ${humanScore}, Computer: ${computerScore}`;


  if (humanScore === 5) {
    resultsDiv.textContent = "Congratulations! You've won the game!";
  } else if (computerScore === 5) {
    resultsDiv.textContent = "Game Over! You lose!";
  }
}

function playGame() {
    /*for (let i = 0; i < 5; i++) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }*/

    console.log("Final Score - Player: " + humanScore + " Computer: " + computerScore)
    if (humanScore > computerScore) {
        console.log("You win!");
    } else if (computerScore > humanScore) {
        console.log("You lose!");
    } else {
        console.log("It's a tie!");
    }
}

playGame();


const arr = [1,2,3,4,5]

function isEven(num) {
    return num % 2 === 0;
}
const evenNum = arr.filter(isEven);
const tripled = evenNum.map((num) => num * 3);
const totalSum = tripled.reduce((total, currentItem) => {return total += currentItem})

console.log(totalSum);

function sumTriple(array) {
    return array
        .filter((num) => num % 2 === 0)
        .map((num) => num * 3)
        .reduce((acc, curr) => acc + curr)
}

function sumOfTripledEvens(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    // Step 1: If the element is an even number
    if (array[i] % 2 === 0) {
      // Step 2: Multiply this number by three
      const tripleEvenNumber = array[i] * 3;

      // Step 3: Add the new number to the total
      sum += tripleEvenNumber;
    }
  }
  return sum;
}


//arr = [5, 1, 4, 2, 3];

arr.sort((a, b) => b - a);