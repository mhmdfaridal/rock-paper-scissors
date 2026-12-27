const choices = ["rock", "paper", "scisscor"];
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
let humanScore = 0;
let computerScore = 0;
let isValid = true;

const winningCombination = {
    rock: "scisscor",
    paper: "rock",
    scisscor: "paper"
}

function getComputerChoice() {
    const getChoice = choices[Math.floor(Math.random() * choices.length)];

    return getChoice;
}

function getHumanChoice() {
    let inputChoice = prompt("Masukkan Jawabanmu: ");

    return inputChoice;
}

console.log(getHumanChoice());
console.log(getComputerChoice());

function playRound(humanScore, computerScore) {
    if (humanScore === null) {
        console.log("Jawaban Tidak Boleh Kosong!")
    }

    if (humanScore === computerScore) {
        console.log("Hasilnya Seri!");

    } else if (winningCombination[humanScore] === computerScore) {
        console.log(`Kamu Menang! ${humanScore} mengalahkan ${computerScore}`);
        humanScore++;
        
    } else {
        console.log(`Kamu Kalah! ${computerScore} mengalahkan ${humanScore}`);
        computerScore++;

    }
}
