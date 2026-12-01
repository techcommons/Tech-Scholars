var questionsAnswered = 0;
var introScore = 0;
var extroScore = 0; 

var result = document.getElementById("result");
var restart = document.getElementById("restart");

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

q1a1.addEventListener("click", extro);
q1a2.addEventListener("click", intro);

q2a1.addEventListener("click", intro);
q2a2.addEventListener("click", extro);

q3a1.addEventListener("click", extro);
q3a2.addEventListener("click", intro);

function restartQuiz(){
  questionsAnswered = 0;
  extroScore = 0;
  introScore = 0;
  result.innerHTML = "You are a...";
  console.log("questionsAnswered = " + questionsAnswered + " introScore = " + introScore + " extroScore = " + extroScore);
}
restart.addEventListener("click", restartQuiz);

function extro(){
  extroScore += 1;
  questionsAnswered += 1;

  console.log("questionsAnswered = " + questionsAnswered + "extroScore = " + extroScore);

  if(questionsAnswered == 3){
    console.log("The quiz is done!")
    updateResult();
  }
}

function intro(){
  introScore += 1;
  questionsAnswered += 1;

  console.log("questionsAnswered = " + questionsAnswered + "introScore = " + introScore);

  if(questionsAnswered == 3){
    console.log("The quiz is done!")
    updateResult();
  }
  }

function updateResult(){
if(extroScore >=2){
  result.innerHTML = "You are an extrovert!";
  console.log("You are an extrovert!");
} else if (extroScore < 2){
  result.innerHTML = "You are an introvert!"; 
  console.log("You are an introvert!");
}
}
