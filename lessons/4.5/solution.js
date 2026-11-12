// 1
// run multiple times the following lines.
// what do you observe?
let r = Math.random();
console.log(r);
// every time you run the code, you get a different number

// 2
// what is the range of values returned by Math.random()?
// 0 to 1
// what is the type of the value returned by Math.random()?
// number

// 3
console.log(Math.floor(3.44));
console.log(Math.floor(8.71));
console.log(Math.floor(1.5));
// what is the rule?
// it returns the largest integer less than or equal to a given number

// is it correct to use this syntax without saving the result into a variable?
// yes, you can use it directly in console.log or other expressions
// but you would not be able to use the result later in the code
// if you don't save it into a variable

// what is the syntax difference between random and floor ? 
// Math.random() does not require any "input",
// while "wants to know" the number to round down,
// so it requires an input number

// 4 
// random between algorithm:
let min = 10;
let max = 13;

let randomBetweenMinAndMax = Math.floor(Math.random() * (max - min + 1)) + min
console.log(randomBetweenMinAndMax)

// 5
// random 6side dice roll
let min6 = 1;
let max6 = 6;

let diceRoll = Math.floor(Math.random() * (max6 - min6 + 1)) + min6;
console.log(diceRoll);

// 6
// random n-sides roll
let n = 20; // for example, a 20-sided die
let minN = 1;
let maxN = n;

let nSidesRoll = Math.floor(Math.random() * (maxN - minN + 1)) + minN;
console.log(nSidesRoll);

// 7
// random head or tail
let headOrTail = Math.floor(Math.random() * 2); // 0 for head, 1 for tail
console.log(headOrTail);

// 8
// random d6 roll
// create a hasWon variable which is true when the roll is 6, false otherwise
// print hasWon

let hasWon = diceRoll === 6;
console.log(hasWon);

// 9
// correct step by step
// test with literals (all significant cases)
// test with random numbers, but check the generated number (console.log or debugger)

// 10 
// useful Math constants
let radius = 10;
let area = radius**2 * Math.PI;
// What is the difference between random/floor and PI?
// random and floor are procedures that we execute,
// while PI is a value (representing the mathematical constant π)
// similar to .length with strings

// 9
// Generate random user age and compute a canDrive variable:
// true if the user can drive, false otherwise, to check if the user can drive
let minAge = 0;
let maxAge = 100;

let randomAge = Math.floor(Math.random() * (maxAge - minAge + 1)) + minAge;
console.log(randomAge);

let canDrive = randomAge >= 18;
console.log(canDrive);