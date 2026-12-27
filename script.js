const choices = ["rock", "paper", "scissors"];
let humanScore = 0;
let computerScore = 0;

const winningCombination = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
}

function getComputerChoice() {
    const getChoice = choices[Math.floor(Math.random() * choices.length)];

    return getChoice;
}

function getHumanChoice(round) {
    let inputChoice = prompt(`Ronde ${round} - Pilih: rock, paper, atau scissors\nTekan fn + f12 untuk melihat console`);

    if (inputChoice === null || inputChoice.trim() === "") {
        return null;
    }

    const choice = inputChoice.trim().toLowerCase();

    if (!choices.includes(choice)) {
        throw new Error(`"${choice}" bukan pilihan yang valid! Tekan Refresh atau F5 untuk ulangi!`);
    }

    return choice;
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === null || humanChoice.trim() === "") {
        throw new Error("Jawaban Tidak Boleh Kosong! Tekan Refresh atau F5 untuk ulangi!");
    }

    if (humanChoice === computerChoice) {
        console.log("Hasilnya Seri!");
        console.log(`Kamu memilih ${humanChoice}`)

    } else if (winningCombination[humanChoice] === computerChoice) {
        console.log(`Kamu Menang! ${humanChoice} mengalahkan ${computerChoice}`);
        console.log(`Kamu memilih ${humanChoice}`)
        humanScore++;
        
    } else {
        console.log(`Kamu Kalah! ${computerChoice} mengalahkan ${humanChoice}`);
        console.log(`Kamu memilih ${humanChoice}`)
        computerScore++;

    }

    console.log(`Skor sementara: Kamu ${humanScore} | Komputer ${computerScore}`);
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const roundNumber = i + 1;

        const humanSelection = getHumanChoice(roundNumber);
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
    }

}

try {
    playGame()

    console.log("Hasil Akhir");
    if (humanScore > computerScore) {
        console.log(`Kamu memenangkan permainan! (Kamu: ${humanScore} - Komputer: ${computerScore})`);
    } else if (computerScore > humanScore) {
        console.log(`Kamu kalah dalam permainan ini. (Kamu: ${humanScore} - Komputer: ${computerScore})`);
    } else {
        console.log(`Permainan berakhir seri! (Kamu: ${humanScore} | Komputer: ${computerScore})`);
    }
} catch (e) {
    console.error(e.message);
}