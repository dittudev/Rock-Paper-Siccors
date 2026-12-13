let humanScore=0;
let computerScore=0;

playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());

if(humanScore>computerScore){
    console.log("Game over You Won !");
}

else if(humanScore< computerScore){
    console.log("Game over Comp Won !");
}

else {
     console.log("Game over  and its a tie");
     
}




function getComputerChoice(){
    let randomNumber= Math.floor(Math.random()*3)
    
    let cOption =''

    switch (randomNumber) {
        case 0:
            cOption='rock';
            break;
        case 1:
            cOption='paper'
            break;
        case 2:
            cOption='siccors'
            break;
        default:
            break;
    }
    
    return cOption;
    
}

function getHumanChoice(){
    let hOption = prompt("Enter a option:")
    hOption=hOption.toLocaleLowerCase()
    
    return hOption
    
}

function playRound(getHumanChoice, getComputerChoice){
    
    if(getComputerChoice == getHumanChoice)
        console.log("its a tie !")
    
    else if (getComputerChoice == 'rock' && getHumanChoice == 'paper'){
        console.log("You won !");
        ++humanScore;
    }

    else if (getComputerChoice == 'papper' && getHumanChoice == 'siccors'){
        console.log("You won !");
        ++humanScore;
    }
    
    else if (getComputerChoice == 'siccors' && getHumanChoice == 'rock'){
        console.log("You won !");
        ++humanScore;
    }
    else{
        console.log("Comp won !");
        ++computerScore;
    }

    console.log(`Your score: ${humanScore} Comp score: ${computerScore}`)
}