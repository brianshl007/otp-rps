function getHumanChoice() {
    const choice = prompt("Choose Rock, Paper, or Scissors");
    
    return choice;
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let play = getRandomInt(3);
    if (play === 0) {
        return "Rock"
    } else if (play === 1) {
        return "Paper"
    } else if (play === 2) {
        return "Scissors"
    }
}