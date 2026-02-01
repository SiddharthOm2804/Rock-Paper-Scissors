let Human = 0;
let Ai = 0;
let Total = 0;

const Choice = ["Rock","Paper","Scissors"];
const emoji = ["✊","✋","✌"];

function play(HChoice){
    let random = Math.floor(Math.random()*3);
    let AChoice = Choice[random];
    let EChoice = emoji[random];
    if(HChoice=="Rock")document.getElementById("Hemoji").innerText = "✊";
    else if(HChoice=="Paper")document.getElementById("Hemoji").innerText = "✋";
    else document.getElementById("Hemoji").innerText = "✌";
    document.getElementById("Aemoji").innerText = EChoice;
    document.getElementById
    Total++;
    if(HChoice==AChoice){
        document.getElementById("display").style.color ="#333";
        document.getElementById("display").innerText = "Draw";
    }
    else if((HChoice=="Rock" && AChoice=="Scissors")||(HChoice=="Scissors"&&AChoice=="Paper")||(HChoice=="Paper"&&AChoice=="Rock")){
        Human++;
        document.getElementById("display").style.color = "green";
        document.getElementById("display").innerText = "You Win";
        document.getElementById("humanScore").innerText = Human;
    }
    else{
        Ai++;
        document.getElementById("display").style.color = "Red";
        document.getElementById("display").innerText = "You Lose";
        document.getElementById("aiScore").innerText = Ai;
    }
    document.getElementById("totalGames").innerText = Total;
}

function resetGame(){
    Human=0;
    Ai = 0;
    Total = 0;
    document.getElementById("humanScore").innerText = 0;
    document.getElementById("aiScore").innerText = 0;
    document.getElementById("totalGames").innerText = 0;
    document.getElementById("display").style.color ="#333";
    document.getElementById("display").innerText = "Start Game";
}