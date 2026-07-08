const emojis = [
"🍎","🍎",
"🚗","🚗",
"🐶","🐶",
"🎈","🎈",
"🍕","🍕",
"⚽","⚽",
"🌸","🌸",
"🎮","🎮"
];

let board=document.getElementById("gameBoard");
let movesDisplay=document.getElementById("moves");

let firstCard=null;
let secondCard=null;
let lock=false;
let moves=0;

function shuffle(array){

for(let i=array.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];
}

}

function createBoard(){

board.innerHTML="";

shuffle(emojis);

emojis.forEach((emoji)=>{

let card=document.createElement("div");

card.classList.add("card","hidden");

card.innerHTML=emoji;

card.addEventListener("click",flipCard);

board.appendChild(card);

});

}

function flipCard(){

if(lock) return;

if(this===firstCard) return;

this.classList.remove("hidden");

if(!firstCard){

firstCard=this;

return;

}

secondCard=this;

moves++;

movesDisplay.innerHTML=moves;

checkMatch();

}

function checkMatch(){

if(firstCard.innerHTML===secondCard.innerHTML){

firstCard.classList.add("matched");

secondCard.classList.add("matched");

resetTurn();

checkWin();

}
else{

lock=true;

setTimeout(()=>{

firstCard.classList.add("hidden");

secondCard.classList.add("hidden");

resetTurn();

},800);

}

}

function resetTurn(){

[firstCard,secondCard,lock]=[null,null,false];

}

function checkWin(){

let matched=document.querySelectorAll(".matched");

if(matched.length===16){

setTimeout(()=>{

alert("🎉 Congratulations! You Won in "+moves+" moves!");

},300);

}

}

function restartGame(){

moves=0;

movesDisplay.innerHTML=0;

firstCard=null;

secondCard=null;

lock=false;

createBoard();

}

createBoard();