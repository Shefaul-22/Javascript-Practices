const numbers = [1, 2, 5, 3, 6];
const tournamentRuns = [[], [], []];
const examMarks = [
    [98, 87, 45, 12, 63],
    [54, 89, 74, 23, 11],
    [45, 87, 12, 56, 45],
    [78, 65, 32, 87, 54]
]

console.log(numbers[0]);
console.log(examMarks[0]);


console.log(examMarks[0][0]);
console.log(examMarks[2][2]);
// Using another variable
const firstClassMark = examMarks[0];
console.log(firstClassMark[0]);


console.log(examMarks);

examMarks[0][1] = 66;
console.log(examMarks);
examMarks[1].pop();
console.log(examMarks);
examMarks[1].push(44);

// Looping on examMarks

for( const marks of examMarks){
    console.log(marks);
    console.log(marks[1])
}