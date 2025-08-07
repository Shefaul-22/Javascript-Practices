const price = 800; //number
console.log(price);

const name = 'Mohammad shefaul karim'; // string
const isPoor = false; //Boolean
const num = [45, 56, 76, 54];
const friends = ['Elon', 'Mark', 'Bill', 'Jeff']; // Array
const student = {class: 9, name: 'Alif ahamed', age: 16, address: 'Dhaka'}; //Object

console.log("Type of friends = " + typeof(friends));
console.log("Type of student = " + typeof(student));
console.log("Type of student = " + typeof(isPoor));
console.log("Type of student = " + typeof(num));

//condition

if(price > 900){
    console.log("Too expensive . Not for me");

}
else if(price > 400){
    console.log("Maybe I can buy something")
}
else{
    console.log('Within my budget');
}

// loop 
let pushUp = 0;
while(pushUp < 10){
    console.log("Push up ");
    pushUp++;
}

for(let i = 0; i < 10; i++){
    console.log(i);
}