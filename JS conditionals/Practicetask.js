// Practice task 1
let burgerPrice = 600;

if(burgerPrice > 500){
    console.log('Free coke');

}
else{
    console.log('You have to pay 30tk for coke');
}

console.log("Task 2");

let weight = 63, height = 1.6;
let BMI = weight / (height * height);

if(BMI < 18.5){
    console.log("You are underweight");
}
else if(BMI >= 18.5 && BMI <= 24.9){
    console.log("You are normal");
}
else if(BMI >= 25 && BMI <= 29.9){
    console.log("You are overweight");
}
else{
    console.log("You are obese");
}

console.log("Practice task 3");

let score = 90;

if(score >= 90 && score <= 100){
    console.log("You have achived grade A");
}
else if(score >= 80 && score <= 89){
    console.log("You have achived grade B");
}
else if(score >= 70 && score <= 79){
    console.log("You have achived grade C");
}
else if(score >= 60 && score <= 69){
    console.log("You have achived grade D");
}
 else if(score >= 0 && score <= 59){
    console.log("You have achived grade E");
}

console.log("Practice task 4");

let myScore = 82;
let friendScore = 90;

if(myScore > 80){
    if(friendScore > 80)
    {
        console.log("Go for a launch");
    }
    else if(friendScore >= 60 || friendScore < 80){
        console.log("Good luck next time");
    }
   
    else if(friendScore >= 40 || friendScore < 60){
        console.log("Keep your friend's nessage unseen");
    }
   
    else if(friendScore < 40){
        console.log("Block your friend");
    } 
}
else{
    console.log("Gjo to home and sleep and act sad");

}

// Practice task 5 Ternery operator related



let num1 = 30, num2 = 20;
// if(num1 > num2){
//     result = num1 * 2;
// }
// else{
//     result = num1 + num2;
// }

let result = num1 > num2 ? num1 *2 : num1 + num2 ;

console.log("Result = "+result);

// Problem task 6 : Bus ticket fare calculator

let regularfare = 800;
let fare;
let age = 20;


if(age < 10){
    console.log("Ticket fare is free");
    
}
else if(age > 10 && age <= 25.){
    fare = regularfare * 50 /100;
    console.log("Fare for students = " +fare);

}
else if(age >= 60){
    fare = regularfare * 15 / 100;
    console.log("Fare for senior citizens = " +fare);
    
}
else{
    console.log("Regular ticket fare for you = " + regularfare);
}