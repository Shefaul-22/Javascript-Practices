// Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
let i = 1;
while(i <= 100){
    
    if(i >=4  && Number.isInteger(Math.sqrt(i))){
        break;
    }
    console.log(i);
    i++;
}


