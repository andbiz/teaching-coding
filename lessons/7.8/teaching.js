// 1
function generateRandomNumber() {
  return Math.random();
}

console.log(generateRandomNumber());

// We defined a function without parameters. Is this a SyntaxError?

// 2
function printDate() {
  let today = new Date();
  console.log(today);
}

printDate();

// 3
console.log(printDate());


// 4
function rollDice(sides=6) {
  return Math.floor(Math.random() * sides) + 1;
}

console.log(rollDice());
console.log(rollDice(20));

// 5
function createUser(name, authorized=false) {
    console.log('User ' + name)
    if (authorized) {
        console.log('User ' + name + ' is authorized: ' + authorized);
    }
}

// discuss the following cases:
console.log(createUser('Andrea'));
console.log(createUser('Bob', true));
console.log(createUser());
console.log(createUser(false));
