// 1
// run multiple times the following lines.
// what do you observe?
let r = Math.random();
console.log(r);

// 2
// what is the range of values returned by Math.random()?
// what is the type of the value returned by Math.random()?

// 3
console.log(Math.floor(3.44));
console.log(Math.floor(8.71));
console.log(Math.floor(1.5));
// what is the rule?
// is it correct to use this syntax without saving the result into a variable?
// what is the syntax difference between random and floor ? 

// 4 
// random between algorithm:
let min = 1;
let max = 10;

let randomBetweenMinAndMax = Math.floor(Math.random() * (max - min)) + min

// 5
// random 6side dice roll

// 6
// random n-sides roll

// 7
// random head or tail

// 8
// random d6 roll
// create a hasWon variable which is true when the roll is 6, false otherwise
// print hasWon

// 9
// correct step by step
// test with literals (all significant cases)
// test with random numbers, but check the generated number (console.log or debugger)

// 10 
// useful Math constants
let radius = 10;
let area = radius**2 * Math.PI;
// What is the difference between random/floor and PI?
// similar to .length with strings

// 9
// Generate random user age and compute a canDrive variable:
// true if the user can drive, false otherwise, to check if the user can drive