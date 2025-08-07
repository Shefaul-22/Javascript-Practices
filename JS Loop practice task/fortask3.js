/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */
let sum = 0;
for(let i = 91; i <= 129; i++){
    if(i % 2 === 1){
        sum = sum + i;
    }

}
console.log("sum of all odd numbers from 91 to 129 is =" ,sum);

let sum1 = 0, i = 51;
while(i <= 85){
    if(i % 2 === 0){
        sum1 = sum1 + i;
    }
    i+=1;
}
console.log("sum of all the even numbers from 51 to 85 is = " ,sum1);