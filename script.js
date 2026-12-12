//Get Computer's Choice
function getComputerChoice(){
    let randomNumber = Math.random();

    if ( randomNumber < 1/3){
        return "rock";
    } else if (randomNumber < 2/3){
        return "paper";
    }else{
        return "scissors";
    }
}

//Get Player's Choice
function getHumanChoice(){
    let humanInput = prompt("Enter rock, paper, scissors");

    return humanInput;
}

function playGame(){

    //Initialize Scores
    let humanSore = 0;
    let computerScore = 0;

    //To play a single round
    function playRound(humanChoice, computerChoice){

        //make player input case inssensitive
        humanChoice = humanChoice.toLowerCase();

        //Winning conditions
        if ( humanChoice === computerChoice ){
            console.log("It's a TIE - Try Agaain!");

        }else if ( humanChoice === "rock" && computerChoice === "scissors"){

            humanSore++;
            console.log("You Win!" + " rock beats scissors");
        }else if ( humanChoice === "paper" && computerChoice === "rock"){

            humanSore++;
            console.log("You Win!" + " paper beats rock");
        }else if ( humanChoice === "scissors" && computerChoice === "paper"){

            humanSore++;
            console.log("You Win!" + " scissors beats paper");
        }else{
            computerScore++;
            console.log("You LOSE!!..." + computerChoice + " Beats " + humanChoice);
        }



    }




//To play five Rounds
playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());

playRound(getHumanChoice(), getComputerChoice());



 // Display final scores
    console.log("--------------------");

    console.log("FINAL SCORES");

    console.log("Human: " + humanSore);

    console.log("Computer: " + computerScore);


    // Declare the overall winner

    if (humanSore > computerScore) {

        console.log("Congratulations! You won the game!");

    }

    else if (computerScore > humanSore) {

        console.log("You Lost the game!");

    }

    else {

        console.log("The game ended in a tie!");

    }

}


// Start the game

playGame();