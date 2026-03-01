let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newBtn = document.querySelector("#new");
let msg = document.querySelector("#msg");
let msg_container = document.querySelector(".msg-container");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msg_container.classList.add("hide");
    cnt=0;
}

let cnt=0;
boxes.forEach((box) => {
    box.addEventListener("click" ,() => {
        box.innerText = turnO ? "O" : "X";
        turnO = !turnO;
        box.disabled = true;

        cnt++;
        checkWinner(cnt);
    })
})

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    console.log("SHOW WINNER FUNCTION RAN");
    msg.innerText = `Congratulations , Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disableBoxes();
};

const showDraw = () => {
    msg.innerText = `Oops , Its a Draw`;
    msg_container.classList.remove("hide");
    disableBoxes();
};

const checkWinner = (cnt) => {
    for(let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val == pos2val && pos2val == pos3val){
                showWinner(pos1val);
            }
        }

        if(cnt === 9){
            showDraw();
        }
    }
}

newBtn.addEventListener("click" , resetGame);
reset.addEventListener("click" , resetGame);