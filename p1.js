let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn =document.querySelector("#new-btn");
let newmsg =document.querySelector(".msg");
let msg = document.querySelector("#msg");


let turnO = true;

let winptr =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>{
    turnO =true;
    enableBoxes();
    newmsg.classList.add("hide");


};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clickes");
        if(turnO){
            box.innerText ="o";
            turnO = false;
        }else{
            box.innerText = "x";
            turnO = true;
         }
     box.disabled = true;  
     checkWinner();
    });
});

const disableBoxes =() => {
    for(let box of boxes){
        box.disabled =true;
    }
};
const enableBoxes =() => {
    for(let box of boxes){
        box.disabled =false;
        box.innerText = "";
        box.style.backgroundColor = "cyan";
        box.classList.remove("winner-box");

    }
};

const showWinner =(winner) => {
    msg.innerText =`congratulations, winner is ${winner}`;
    newmsg.classList.remove("hide");
    disableBoxes();
}; 

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    newmsg.classList.remove("hide");
    disableBoxes();
};

const highlightWinner = (p1, p2, p3) => {
    boxes[p1].classList.add("winner-box");
    boxes[p2].classList.add("winner-box");
    boxes[p3].classList.add("winner-box");
};



const checkWinner = () => {
    let isDraw = true; 

    for (let pattern of winptr) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

      if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
    if (pos1 === pos2 && pos2 === pos3) {

       
        highlightWinner(pattern[0], pattern[1], pattern[2]);

        
        showWinner(pos1);
        return; 
    }
}
 
    }

    
    boxes.forEach((box) => {
        if (box.innerText === "") {
            isDraw = false;  
        }
    });

    if (isDraw) {
        showDraw();
    }
};

newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);