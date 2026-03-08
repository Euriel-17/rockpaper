const getComputerChoice = (max) =>{

    const computerChoice = Math.floor(Math.random() * max);

    if (computerChoice=== 0) {
       return 'rock';
    } else if (computerChoice === 1) {
       return 'paper';
    } else {
     return 'scissors';
    }
};



 const getHumanChoice = () =>{
    let humanChoice = prompt('Choose either rock, paper or scissors: ').toLowerCase();
    return humanChoice;
}

function playGame() {

let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log('It is a draw!')
    } else if (humanChoice === 'rock' && computerChoice === 'scissors' || humanChoice === 'paper' && computerChoice === 'rock' || humanChoice == 'scissors' && computerChoice === 'paper') {
        console.log('You win! ' + humanChoice + ' beats ' + computerChoice )
        humanScore++
    } else {
        console.log('You lose! ' + computerChoice + ' beats ' + humanChoice)
        computerScore++
    }
    }

for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice(3);
        playRound(humanSelection, computerSelection);
}
    console.log('Final score -You: ' + humanScore + ' Computer: ' + computerScore + ' computerScore');
    if (humanScore > computerScore) {
        console.log('You win the game!!')
    } else {
        console.log('You lose the game!!')
    }
}
playGame()

