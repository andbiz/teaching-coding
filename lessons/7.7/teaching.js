// 1
function greet(name) {
  let x = 'Hello ' + name;
  console.log(x);
}

greet('Andrea');

// identify differences between name and 'Andrea'

// 2
let myName = 'Andrea';
greet(myName);

// identify differences between name and myName


// 3
function greet2(name) {
    name = 'Andrea';
    let x = 'Hello ' + name;
    console.log(x);
}

let myName2 = 'John';
greet2(myName2);
console.log(myName2);

// what will be the value of myName2 after the function call? will it be changed? why?


// 4
greet()

// error or what?

// 5
function greetRole(name, role) {
  let x = 'Hello ' + name + ', your role is: ' + role;
  console.log(x);
}

greetRole('Andrea', 'student');

// 6
greetRole('student', 'Andrea')

// 7
greetRole('Andrea')

// error or what?

// 8
greetRole('student')

// error or what? will it recognize that 'student' is the role?

// 9
greetRole('Andrea', 'student', 'extra')

// error or what?


