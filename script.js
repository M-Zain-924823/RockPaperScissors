let moves = document.querySelector("#moves");
let playerScore = document.querySelector("#player-score");
let computerScore = document.querySelector("#computer-score");
let winner = document.querySelector("#winner");
let buttons = document.querySelector(".buttons");
let playerChoice;
let computerChoice;
let toggle = document.querySelector(".second-section");
let winnerScreen = document.createElement("div");
let restartBtn = document.createElement("button");
let winText = document.createElement("p");
let h2 = document.createElement("h2");
let gameover = document.querySelector(".gameover");
restartBtn.textContent = "Restart";
h2.textContent = "Game Over!!";
winText.style.fontSize = "1.5rem";
winnerScreen.classList.add("winner");

buttons.addEventListener("click", (e) => {
    let button = e.target;
    playerChoice = button.id;
    computerChoice = computer();
    roundWinner();
    if(+moves.textContent > 1)
        moves.textContent = (+moves.textContent) - 1;
    else {
        let p = +(playerScore.textContent);
        let c = +(computerScore.textContent);
        if(c > p) gameWinner("computer");
        else if (p > c) gameWinner("player");
        else gameWinner("draw");
    }
});

function computer() {
    let num = random();
    switch(num) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

function random(number) {
  return Math.floor(Math.random() * 3);
}

function roundWinner(){
    let p = playerChoice, c = computerChoice;
    let ch = ["rock", "paper", "scissors"];
    if(p === c) { 
        winner.textContent = "Tie";
    } else if (p===ch[0]&&c===ch[2] || p===ch[1]&&c===ch[0] || p===ch[2]&&c===ch[1]) {
        winner.textContent = "Player Won";
        let score = +(playerScore.textContent);
        if (score < 4) {
            playerScore.textContent = ++score;
        } else {
            playerScore.textContent = ++score;
            gameWinner("player");
        }
    } else {
        winner.textContent = "Computer Won";
        let score = +(computerScore.textContent);
        if (score < 4) {
            computerScore.textContent = ++score;
        } else {
            computerScore.textContent = ++score;
            gameWinner("computer");
        }
    }
}

function gameWinner(status) {
    switch (status) {
        case "player": 
            winText.textContent = "You Won The Game";
            winText.style.color = "green";
            break;
        case "computer":
            winText.textContent = "You Lose The Game";
            winText.style.color = "red";
            break;
        default: 
            winText.textContent = "It's a Tie!!";
            winText.style.color = "yellow";
    }
    winnerScreen.appendChild(h2);
    winnerScreen.appendChild(winText);
    winnerScreen.appendChild(restartBtn);

    gameover.appendChild(winnerScreen);
    toggle.classList.toggle("toggle");
    gameover.classList.toggle("toggle");
}

restartBtn.addEventListener("click", () => {
    playerScore.textContent = computerScore.textContent = "0";
    moves.textContent = "10";
    toggle.classList.toggle("toggle");
    gameover.classList.toggle("toggle");    
});