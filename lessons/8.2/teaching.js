// 1
// analyse this countdown example: what is happening step by step?
let x = 10;

if (x > 0) {
    console.log(x);
    x = x - 1;
}

// check value of x
console.log('Happy new year!');

// 2
// from if to while
x = 10;
while (x > 0) {
    console.log(x);
    x = x - 1;
}

console.log('Happy new year!');

// 3
// check execution flow with the debugger

// 4
// analyse this code, what will happen?
x = 10
while (x > 0) {
    console.log(x);
}

console.log('Happy new year!');

// 5
// where is the update rule?
let maxDigits = 10;
let code = '';
while (code.length < maxDigits) {
    // generate random digit
    let randomDigit = Math.floor(Math.random() * 10);
    // add random digit to the code
    code = code + randomDigit;
}
console.log('The code is: ' + code);

// EXERCISE
// print the first N multiple of 7

// EXERCISE
// print the multiple of 7 below 300

// 6
// condition, as with the if statement is just a boolean value.
// it can have different origins, for example, a variable.
// Keep generating random numbers until you find one that is divisible by 19 

let numberToBeFound = true;

while (numberToBeFound) {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log('Random number: ' + randomNumber);

    if (randomNumber % 19 === 0) {
        console.log('Found it! ' + randomNumber);
        numberToBeFound = false;
    } else{
        console.log('Not divisible by 19');
    }
}

// 6
// condition, as with the if statement is just a boolean value.
// it can have different origins, for example, a functin. 

function isDivisibleBy19(number) {
    let remainder = number % 19
    if (remainder === 0) {
        return true;
    }

    return false
}

let randomNumber;

while (isDivisibleBy19(randomNumber) === false) {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log('Random number: ' + randomNumber);
}