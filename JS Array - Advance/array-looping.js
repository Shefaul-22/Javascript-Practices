const fruits = ['Apple', 'Banana', 'Anar', 'Watermelon', 'Dab'];
console.log(fruits[0]);

for(let i = 0; i < fruits.length; i+= 1){
    console.log(fruits[i]);
}

const numbers = [34, 45, 36, 67, 987, 456];
for(let j = 0; j < numbers.length; j++){
    console.log(numbers[j]);
}

let k = 0;  
while(k < fruits.length){
    console.log(fruits[k]);
    k++;
}

const prices = [15, 45, 56, 78, 64];
let n = 0;
while(n < prices.length){
    console.log(prices[n]);
    n += 1;
}
// for(let fruit in fruits){
//     console.log(fruit);
// }