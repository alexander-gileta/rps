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

function getHumanChoice(buttonElement) {
    switch (buttonElement.classList[0]) {
        case 'user-choice-btn-scissors':
            return 'scissors';
        case 'user-choice-btn-paper':
            return 'paper';
        case 'user-choice-btn-rock':
            return 'rock';
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let gameOver = false;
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

    const userChoiceSection = document.querySelector("#user-choice-section");
    const resultsSection = document.querySelector("#results-section");
    const scoreSection = document.querySelector("#score-section");

    userChoiceSection.addEventListener("click", (e) => {
        const button = e.target.closest('button');
        if (!button || gameOver) return;
        let humanSelection = getHumanChoice(button);
        let computerSelection = getComputerChoice();
        resultsSection.textContent = playRound(humanSelection, computerSelection);

        scoreSection.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

        if (humanScore === 5 || computerScore === 5) {
            gameOver = true;

            if (humanScore === 5) {
                resultsSection.textContent =
                    `You won the game! Final score: ${humanScore} - ${computerScore}`;
            } else {
                resultsSection.textContent =
                    `Computer won the game! Final score: ${humanScore} - ${computerScore}`;
            }
        }
    }
    );


}

playGame();
