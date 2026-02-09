let secretNumber = 7;
let guess = 0;

while (guess != secretNumber){
    guess = Number(prompt("Guess the number(1-10)"));

    if(guess === secretNumber){
        console.log("correct number");
    }else{
        console.log("wrong guess. try again!");
    }
}