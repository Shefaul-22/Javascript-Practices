/*
Checking if it's an Array
Instructions:

Create different variables, each containing either an array or a non-array value.

Now use isArray to check if each variable is an array.

Print a message to the console indicating whether each variable is an array or not.
*/
const age = 17;
const name = 'shefaul';
const isRich = true;
const num =  [55, 35, 67, 78];
const khao = "ro so golla khao"

console.log(Array.isArray(age));
console.log(Array.isArray(name));
console.log(Array.isArray(isRich));
console.log(Array.isArray(num));
console.log(Array.isArray(khao));
if(Array.isArray(num)){
    console.log("This is an array");
}
else{
    console.log("This is not an array");
}