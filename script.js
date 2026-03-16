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

    if (humanScore === 5) {
    console.log('You win!')
} else if (computerScore ===5) {
    console.log('You lose!!')
}

console.log('Final score -You: ' + humanScore + ' Computer: ' + computerScore + ' computerScore');

    }

const rock = document.querySelector('#rock')
rock.addEventListener('click', () => {
   let humanChoice = 'rock'
    playRound(humanChoice, getComputerChoice(3))
})

const paper = document.querySelector('#paper')
paper.addEventListener('click', () => {
   let humanChoice = 'paper'
    playRound(humanChoice, getComputerChoice(3))
})

const scissors = document.querySelector('#scissors')
scissors.addEventListener('click', () => {
   let humanChoice = 'scissors'
    playRound(humanChoice, getComputerChoice(3))
})







       

    
