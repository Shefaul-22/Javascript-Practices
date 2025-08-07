/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */


/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */
console.log("Find all the odd numbers from 61 to 100.");
for(let i =61; i <= 100; i++){
    if(i %2 == 1){
        console.log(i);
    }
}

console.log("Find all the even numbers from 78 to 98.");
let i = 78;
while(i <= 98){
   if(i % 2 == 0){
    console.log(i);
   }
   i++;
}
