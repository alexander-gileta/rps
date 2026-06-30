function getComputerChoice() {
    let computerSelection = Math.floor(Math.random() * 3);

    if (computerSelection === 0) {
        return 'rock';
    } else if (computerSelection === 1) {
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice() {
    let humanSelection = prompt('Make your choice');
    return humanSelection;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        switch (humanChoice) {
            case 'rock':
                switch (computerChoice) {
                    case 'scissors':
                        humanScore++;
                        return 'You win! Rock beats scissors';
                        break;
                    case 'paper':
                        computerScore++;
                        return 'You lose! Paper beats Rock';
                        break;
                    case 'rock':
                        return 'Draw! Two opponents made the same choices';
                        break;
                }
                break;
            case 'paper':
                switch (computerChoice) {
                    case 'scissors':
                        computerScore++;
                        return 'You lose! Scissors beat Paper';
                        break;
                    case 'paper':
                        return 'Draw! Two opponents made the same choices';
                        break;
                    case 'rock':
                        humanScore++;
                        return 'You win! Paper beats rock';
                        break;
                }
                break;
            case 'scissors':
                switch (computerChoice) {
                    case 'scissors':
                        return 'Draw! Two opponents made the same choices';
                        break;
                    case 'paper':
                        humanScore++;
                        return 'You win! Scissors beat paper';
                        break;
                    case 'rock':
                        computerScore++;
                        return 'You lose! Rock beats scissors';
                        break;
                }
                break;
        }
    }


    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();

    console.log(playRound(humanSelection, computerSelection));

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection));

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection));

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection));

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection));

    console.log(`Human vs computer score: ${humanScore} : ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer won the game!");
    } else {
        console.log("It's a draw!");
    }
}

playGame();
