/*

Implement a countdown timer that counts down from 81 to 65.

 */
let num = 81;
while(num){
    console.log(num);
    if(num == 65){
        break;
    }
    num--;
}
// Using for loop
console.log("Using for loop");
for(let i = 81; i >= 65; i--){
    console.log(i);

}