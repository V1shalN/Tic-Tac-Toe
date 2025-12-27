let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#Reset-btn");
let newGameBtn = document.querySelector("#New-Game");
let annuncement = document.querySelector(".annuncement");
let msg = document.querySelector("#vkn");
let turnO = true;//player x and Player Y



// SOUND EFFECTS

let clicksound = new Audio("click.mp3");
let winsound = new Audio("win.mp3");
let GameSound = new Audio("game.mp3");
GameSound.loop = true;
let GameStartSound = new Audio("start.mp3");
let drawsound = new Audio("draw.mp3");
GameStartSound.play();
setTimeout(() => {
    GameSound.play();
}, 1000);



const winPatterns =[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
    [2, 4, 6],
];



boxes.forEach((box) => {
    box.addEventListener("click", () =>  {

        clicksound.play(); // CLICK SOUND

        if(turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;

        checkwinner();
    });
});


const checkwinner = () => {
    let filledBoxes = 0;
    let winnerFound = false;

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {

                winnerFound = true;
                showWinner(pos1Val);
                return;
            }
        }
    }

    // Count filled boxes
    boxes.forEach((box) => {
        if (box.innerText !== "") {
            filledBoxes++;
        }
    });

    if (filledBoxes === 9 && !winnerFound) {
        showDraw();
    }
};


const showDraw = () => {
    msg.innerText = "😐 Match Draw!";
    annuncement.classList.remove("hide");
    disabledboxes();
    drawsound.play();
};



const showWinner = (winner) => {
    msg.innerText = `🎉 Congratulations! 🎉
    Winner is ${winner}`;
    annuncement.classList.remove("hide");
    disabledboxes();

    winsound.play(); 
};

const disabledboxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
};

const enableboxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";

    }
};

const Resetbtn = () => {
    turnO = true;
    enableboxes();
    annuncement.classList.add("hide");

    
    GameStartSound.currentTime = 0;
    GameStartSound.play();

    GameSound.currentTime = 0;
    GameSound.play();
};



newGameBtn.addEventListener("click", Resetbtn);
resetbtn.addEventListener("click", Resetbtn);

