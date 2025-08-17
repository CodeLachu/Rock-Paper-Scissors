const score=JSON.parse(localStorage.getItem('score')) || {
  wins:0,
  losses:0,
  ties:0,//USE SHIFT+tab to move back.
  };//using json to convert to object...this step is to make the score remain even after refreshing the page.

  updateScoreElement();


  /*if(!score){//same as score === null
    score={wins:0,
    losses:0,
    ties:0,
  };
}//used to ensure reset also wrks properly.
*/

  let isAutoplaying = false;
  let intervalid;

  const autoPlay = () =>{


  };

  function autoplay(){
    if(!isAutoplaying){
     intervalid = setInterval(() =>{
      const playerMove = pickComputerMove();
      playGame(playerMove);
    },1000);
    isAutoplaying = true;
  } else{
    clearInterval(intervalid);
    isAutoplaying = false;
  }
}

document.querySelector('.js-rock-button')
  .addEventListener('click',() => {
    playGame('rock');
  });

  document.querySelector('.js-paper-button')
  .addEventListener('click',() => {
    playGame('paper');
  });

  document.querySelector('.js-scissors-button')
  .addEventListener('click',() => {
    playGame('scissors');
  });

  document.body.addEventListener('keydown',(event) =>{
    if(event.key === 'r'){
    playGame('rock');
    } else if(event.key === 'p'){
      playGame('paper');
    }
    else if(event.key === 's'){
      playGame('scissors');
    }
  });

  function playGame(playerMove){

    let result='';
    const computerMove = pickComputerMove();

    if(playerMove === 'scissors')
    {
      if(computerMove ==='rock')
      {
        result='You loss';
      }
      else if(computerMove ==='paper'){
        result='You Win';
      }
        else if(computerMove === 'scissors'){
        result='Tie';
      }
    }

    else if(playerMove=== 'paper'){
      if(computerMove==='rock'){
      result='You win';
      }
      else if(computerMove==='paper'){
        result='Tie';
      }
      else if(computerMove=== 'scissors'){
        result='You loss';
      }
    }

    else if(playerMove === 'rock')
    {
      if(computerMove==='rock'){
        result='Tie';
      }
      else if(computerMove==='paper'){
        result='You loss';
      }
      else if(computerMove=== 'scissors'){
        result='You win';
      }
    }

    if(result === 'You win'){
        score.wins+= 1;
    }
    else if(result === 'You loss'){
        score.losses+= 1;
    }
    else if(result === 'Tie'){
      score.ties+= 1;
    }


    localStorage.setItem('score',JSON.stringify(score));//using jason to convert to string as this function only support strings.

    updateScoreElement();

    document.querySelector('.js-result').innerHTML = result;

    document.querySelector('.js-moves').innerHTML = ` You<img src="./images/${playerMove}-emoji.png" class="move-icon"><img src="/images/${computerMove}-emoji.png" class="move-icon">Computer`;
  }

  function updateScoreElement(){
     document.querySelector('.js-score').innerHTML = `Wins: ${score.wins},Losses: ${score.losses},Ties: ${score.ties}`;
  }

  function pickComputerMove(){

    let computerMove='';

    const randomNumber=Math.random();
    if(randomNumber>=0 && randomNumber< 1 / 3){
        computerMove='rock';
    }
    else if(randomNumber>= 1 / 3 && randomNumber< 2 / 3)
    {
        computerMove='paper';
    }
    else if(randomNumber>= 2 / 3 && randomNumber<1){
      computerMove='scissors';
    }

    return computerMove;//after return statement no code will run.
  }