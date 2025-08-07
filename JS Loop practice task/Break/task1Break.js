/* 

Write a loop 1 to 200. Use break to exit the loop once you find 100.

*/

for(let i = 1; i <= 200; i++){
    console.log(i,"\n");
    if(i == 100){
        break;
    }
}

// using do while loop

console.log("Using while looop")

let i = 1;
while(i <= 200){
    console.log(i);
    if(i == 100){
        break;
    }
    i++;
}

// Using do-while loop

console.log("Using do-while loop")
let j = 1;
do {
    console.log(j);
    if(j == 100){
        break;
    }
    j++;
}while(j <= 200);
