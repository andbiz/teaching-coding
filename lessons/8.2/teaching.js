// 1
// analyse this countdown example: what is happening step by step?
let x = 10;

if (x > 0) {
    console.log(x);
    x = x - 1;
}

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
// analyse this code, what will happen?
x = 10
while (x > 0) {
    console.log(x);
}

console.log('Happy new year!');

// 4
let maxDigits = 10;
let code = '';
while (code.length < maxDigits) {
    let randomDigit = Math.floor(Math.random() * 10);
    code = code + randomDigit;
}
console.log('The code is: ' + code);

// 5
// Keep generating random numbers until you find one that is divisible by 19 

let numberToBeFound = true;

while (numberToBeFound) {
    let randomNumber = Math.floor(Math.random() * 10);
    console.log('Random number: ' + randomNumber);

    if (randomNumber % 19 === 0) {
        console.log('Found it! ' + randomNumber);
        numberToBeFound = false;
    } else{
        console.log('Not divisible by 19');
    }
}