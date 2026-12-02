// 1
function generateRandomNumber() {
  return Math.random();
}

console.log(generateRandomNumber());

// We defined a function without parameters. Is this a SyntaxError?
// No, it is not a SyntaxError. The function is valid and can be called without any arguments.

// 2
function printDate() {
  let today = new Date();
  console.log(today);
}

printDate();
// As before, we defined a function without parameters.
// In addition, this variable does not return any explicit value, so it will return the default value undefined.

// 3
console.log(printDate());
// The function printDate() is called, which prints the current date to the console and returns undefined. 
// The outer console.log() then prints the returned value undefined to the console.

// 4
function rollDice(sides=6) {
  return Math.floor(Math.random() * sides) + 1;
}

console.log(rollDice()); // We rely on the default value of the parameter sides, which is 6, so we roll a 6-sided dice.
console.log(rollDice(20)); // We pass 20 as the value for the parameter sides, so we roll a 20-sided dice.


// 5
function createUser(name, authorized=false) {
    console.log('User ' + name)
    if (authorized) {
        console.log('User ' + name + ' is authorized: ' + authorized);
    }
}

// discuss the following cases:
console.log(createUser('Andrea')); // name is 'Andrea', authorized is false (default value)
console.log(createUser('Bob', true)); // name is 'Bob', authorized is true
console.log(createUser()); // name is undefined, authorized is false (default value)
console.log(createUser(false)); // name is false, authorized is false (default value)
