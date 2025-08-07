let price = 25;
let compPrice = price;
compPrice = 15;

// console.log(price);
// console.log(compPrice);

const products  = [25, 25, 25];
const compProducts = products;


const newProducts = [];
for(const product of products){
    newProducts.push(product);
}
compProducts[0] = 15;

products[1] = 55;


// non primitive data types array and object change the both value as there references
console.log(products);
console.log(compProducts);
console.log(newProducts);


// shortcut way for copying an array

const numbers = [ 1, 2, 3, 4];
// const newNumbers = Array.from(numbers);
// another way
// const newNumbers = [].concat(numbers);
// Another way
const newNumbers = [...numbers];


newNumbers.push(8);
numbers.push(23,45);
console.log(numbers);
console.log(newNumbers);