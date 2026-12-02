// 1
function greet(name) {
  let x = 'Hello ' + name;
  console.log(x);
}

greet('Andrea');

// identify differences between name and 'Andrea'
// name is a parameter of the function greet, while 'Andrea' is an argument passed to the function when it is called. 
// The parameter name is a placeholder that will take on the value of the argument 'Andrea' during the execution of the function.

// 2
let myName = 'Andrea';
greet(myName);

// identify differences between name and myName
// name is a parameter of the function greet, while myName is a variable that holds the value 'Andrea'.
// When the function greet is called with myName as an argument, the value of myName ('Andrea') is passed to the parameter name.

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
// The value of myName2 will remain 'John' after the function call.
// This is because when we call the function greet2, it is the VALUE of myName2 that is passed to the parameter name, not the variable itself.

// 4
greet()

// error or what?
// No error, name will get the default value undefined, and the output will be "Hello undefined".

// 5
function greetRole(name, role) {
  let x = 'Hello ' + name + ', your role is: ' + role;
  console.log(x);
}

greetRole('Andrea', 'student');
// Here 'Andrea' is passed as the name and 'student' as the role, so the output will be "Hello Andrea, your role is: student".


// 6
greetRole('student', 'Andrea')
// Here 'student' is passed as the name and 'Andrea' as the role, so the output will be "Hello student, your role is: Andrea".
// Javascript does not enforce the order of parameters, so the output will reflect the order in which the arguments are passed.
// In addition, it will not understand that we meant to pass 'Andrea' as the name and 'student' as the role, 
// it will just take the values in the order they are passed.

// 7
greetRole('Andrea')

// error or what?
// No error, role will get the default value undefined, and the output will be "Hello Andrea, your role is: undefined".

// 8
greetRole('student')

// error or what? will it recognize that 'student' is the role?
// No error, name will get the value 'student' and role will get the default value undefined,
// and the output will be "Hello student, your role is: undefined".
// It will not recognize that 'student' is the role, it will just take the first argument as the name and the second argument as the role.

// 9
greetRole('Andrea', 'student', 'extra')

// error or what?
// No error, the function simply ignores the extra argument 'extra' and only use the first two arguments.


