// // 1
function greetUser(name) {
  let x = 'Hello ' + name;
  console.log(x);
}

greetUser('andrea');
// analyse the code above: what is happening step by step?
// 1. the function greetUser is defined with a parameter name
// 2. the function is called with the argument 'andrea'
// Inside the function:
// 3.   the parameter name is assigned the value of the argument 'andrea'
// 4.   the variable x is assigned the value 'Hello andrea'
// 5.   the value of x is printed to the console


// // 2
function computeMessage(name) {
  return 'Hello' + name;
}

computeMessage('andrea');

// analyse the code above: what is happening step by step?
// 1. the function computeMessage is defined with a parameter name
// 2. the function is called with the argument 'andrea'
// Inside the function:
// 3.   the parameter name is assigned the value of the argument 'andrea'
// 4.   the value 'Hello andrea' is computed and returned to the caller

// what are the differences between the two functions greetUser and computeMessage?
// greetUser prints the message to the console, while computeMessage returns the message to the caller.

// 3
// print the result of both functions to the console and see the difference between them
console.log(greetUser('andrea')); // First prints 'Hello andrea' (execution of greetUser), then undefined (the value returned by greetUser)
console.log(computeMessage('andrea')); // Prints 'Hello andrea' to the console

// 4
// write a function to compute the area of a circle (greek pi is Math.PI)

function computeCircleArea(radius) {
  return Math.PI * radius * radius;
}
// 5
// why is the previous exercise (in 7.4)different from this one?
// The previous exercise (in 7.4) prints the area, while this one computes it and returns it to the caller.
// The previous exercise does not return any value, while this one returns the computed area.
// (Of course the previous exercise had to compute the area in order to print it.)

// 6
// write a function to manage the "bill split" problem (only the computations)
// SEE 7.2 NOW

// 7
function strangeFunction(name) {
  let x = 'Hello ' + name;
  console.log(x);
  return x;
}

let k = strangeFunction('andrea');
console.log(k)
// analyse the code above: what is happening step by step?
// 1. the function strangeFunction is defined with a parameter name
// 2. the function is called with the argument 'andrea'
// Inside the function:
// 3.   the parameter name is assigned the value of the argument 'andrea'
// 4.   the variable x is assigned the value 'Hello andrea'
// 5.   the value of x is printed to the console
// 6.   the value of x is returned to the caller
// End of function execution
// 7. the returned value is assigned to the variable k
// 8. the value of k is printed to the console

// 8
function strangeFunction2(name) {
  let x = 'Hello ' + name;
  console.log(x);
}

let w = strangeFunction2('andrea');
console.log(w)
// analyse the code above: what is happening step by step?
// 1. the function strangeFunction2 is defined with a parameter name
// 2. the function is called with the argument 'andrea'
// Inside the function:
// 3.   the parameter name is assigned the value of the argument 'andrea'
// 4.   the variable x is assigned the value 'Hello andrea'
// 5.   the value of x is printed to the console
// 6.   the function ends by returning the default value undefined
// End of function execution
// 7. the returned value (undefined) is assigned to the variable w
// 8. the value of w (undefined) is printed to the console

// 9
function strangeFunction3(name) {
  let x = 'Hello ' + name;
  return x;
  console.log(x);
}

let j = strangeFunction3('andrea');
console.log(j)

// analyse the code above: what is happening step by step?
// 1. the function strangeFunction3 is defined with a parameter name
// 2. the function is called with the argument 'andrea'
// Inside the function:
// 3.   the parameter name is assigned the value of the argument 'andrea'
// 4.   the variable x is assigned the value 'Hello andrea'
// 5.   the value of x is returned to the caller (the function ends and the code after return - console.log(x) is not executed)
// End of function execution
// 6. the returned value is assigned to the variable j
// 7. the value of j is printed to the console