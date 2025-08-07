/* 
Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
*/

let sum = 0;
for(let i = 1 ; i <= 200; i++){
    sum = sum + i;
    if(sum >= 100){
        break;
    }
}
console.log("Sum is = ",sum);

// Using while loop

let sum1 = 0, i = 1;
while(i <= 200) {
    sum1 = sum1 + i;
    if(sum1 >= 100){
        break;
    }
    i+=1;
}
console.log("SUM1 is = " , sum1);
