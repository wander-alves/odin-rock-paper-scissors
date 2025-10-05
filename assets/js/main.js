const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorButton = document.getElementById('scissor');

const resultDisplay = document.getElementById('result');

const humanScoreDisplay = document.getElementById('human-score');
const computerScoreDisplay = document.getElementById('computer-score');

const choices = ["rock", "paper", "scissor"];
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getHumanChoice(choice){
  if(!choices.find((item)=> item.toLowerCase() === choice.toLowerCase())){
    alert('Invalid option');
    getHumanChoice();
  }
  
  return choice;
}

function getMessage(a, b, result){
  let message;
  if(result === undefined){
    message = `We have a tie! You choose ${a} and the computer choose ${b}`;
  }else if(result === true){
    humanScore++;
    message = `You win! ${a} beats ${b}`;
  }else{
    computerScore++;
    message = `You lose! ${b} beats ${a}`;
  }
  return message;
}
function getWinner(a, b){
  const choiceA = a.toLowerCase();
  const choiceB = b.toLowerCase();
  
  switch(true){
    case choiceA === "rock" && choiceB === "paper":
      return false;
    case choiceA === "rock" && choiceB === "scissor":
      return true;
    case choiceA === "paper" && choiceB === "rock":
      return true;
    case choiceA === "paper" && choiceB === "scissor":
      return false;
    case choiceA === "scissor" && choiceB === "paper":
      return true;
    case choiceA === "scissor" && choiceB === "rock":
      return false;
    default: 
      return undefined;
  }
}

function playRound(humanChoice, computerChoice){
  const winner = getWinner(humanChoice, computerChoice);
  const message = getMessage(humanChoice, computerChoice, winner);

  alert(message);
}

function disableButtons(){
  document.querySelectorAll('.controls button').forEach(button=> {
    button.disabled = true;
    button.style.cursor = 'not-allowed';
    button.style.backgroundColor = '#2c2c2c';
  });
}
function enableButtons(){
  document.querySelectorAll('.controls button').forEach(button=> {
    button.disabled = false;
    button.style.cursor = 'pointer';
    button.style.backgroundColor = '#0a44b0';
  });
}

function resetScore(){
  disableButtons();
  humanScore = 0;
  computerScore = 0;
  
  setTimeout(()=>{
    resultDisplay.style.visibility = 'hidden';  
    enableButtons();
  }, 1500)
}

function playGame(choice){
  const humanChoice = getHumanChoice(choice);
  const computerChoice = getComputerChoice();
  
  playRound(humanChoice, computerChoice);
  humanScoreDisplay.innerText = humanScore;
  computerScoreDisplay.innerText = computerScore;
  const winMessage = "You win!!!";
  const loseMessage = "You lose...";
  
  if(humanScore === 5){
    alert(winMessage);
    resultDisplay.style.visibility = 'visible';  
    resultDisplay.innerText = winMessage;
    resetScore();
  }else if(computerScore === 5){
    alert(loseMessage);
    resultDisplay.style.visibility = 'visible';  
    resultDisplay.innerText = loseMessage;
    resetScore();
  }
}

rockButton.addEventListener('click', (e)=> {
  playGame(e.target.innerText)
})
paperButton.addEventListener('click', (e)=> {
  playGame(e.target.innerText)
})
scissorButton.addEventListener('click', (e)=> {
  playGame(e.target.innerText)
})

console.log(paperButton)