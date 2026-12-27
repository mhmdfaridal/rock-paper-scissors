const choices = ["rock", "paper", "scisscor"];

function getComputerChoice() {
    const getChoice = choices[Math.floor(Math.random() * choices.length)];

    return getChoice;
}

function getHumanChoice() {
    let inputChoice = prompt("Masukkan Jawabanmu: ");

    if (inputChoice === null) {
        console.log("Oke, mungkin lain kali.");
    } else if (inputChoice.toLowerCase() === "") {
        console.log("");
    } else if (!choices.includes(inputChoice)) {
        console.log("Pilihan tidak valid! Hanya boleh rock, paper, atau scissors.");
    }

    return inputChoice;
}

console.log(getHumanChoice());
console.log(getComputerChoice());