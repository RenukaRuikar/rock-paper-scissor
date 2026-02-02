let user=0;
let computer=0;
const choices=document.querySelectorAll(".choice");

const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user");
const compScorePara=document.querySelector("#computer");

const genCompChoice=() =>{
    let options =["rock", "paper ","scissor"];
   const ranIdx= Math.floor(Math.random()*3);
   return options[ranIdx];

};
const draw =() =>{
    //console.log("Game was draw.");
     msg.innerText="Game was Draw.";
     msg.style.backgroundColor="black";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        user++;
        userScorePara.innerText=user;
       // console.log("You Win!");
        msg.innerText=`You Win! your ${userChoice} beats ${compChoice}. `;
        msg.style.backgroundColor= "green";
    }
    else{
        computer++;
        compScorePara.innerText=computer;
       // console.log("You Lose");
         msg.innerText=`You Lose,  ${compChoice} beats your ${userChoice}.`;
         msg.style.backgroundColor= "red";
    }
};

const playGame = (userChoice) => {
    console.log("user choice =",userChoice);
    const compChoice = genCompChoice();
    console.log("computer choice =",compChoice);

    if(userChoice === compChoice)//draw
    {
      draw();
    }
    else{
        let userWin = true;
        if(userChoice=== "rock")//paper,scissor
            {
            userWin = compChoice=== "paper"? false : true;
        }
        else if(userChoice==="paper")//rock,scissor
        {
           userWin= compChoice === "scissor" ?false:true;
        }
         else{//rock,paper
            userWin=compChoice==="rock"?false:true;
         }
        showWinner(userWin, userChoice, compChoice);
    }
    };

choices.forEach((choice) => {
     choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
});
});