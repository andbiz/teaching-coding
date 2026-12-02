// 1
// function to greet a user:
function greetUser(n) {
  console.log('Hello ' +n);
}

// analyse the code of the function and identify the components:
// - function keyword
// - function name (greetUser)
// - parameters (n)
// - body {console.log('Hello ' +n);}

// 2
// see the type of greetUser
console.log(typeof greetUser) // function

// 3
// call the function greetUser with your name as an argument
greetUser('Andrea');

// 4
// call the function greetUser with a different name as an argument
greetUser('John');

// 5
// discuss the difference between the parameter [n] and the argument of the call
// n is the name of the variable that will store the value of the argument passed in the function call. 
// The argument is the value that is passed to the function when it is called. 
// In this case, 'Andrea' and 'John' are the arguments passed to the function greetUser,
// and they are assigned to the parameter n when the function is executed.
// 'n', the name of the variable, will not change; what will change is the value that is stored in the variable n, 
// depending on the argument passed in the function call.

// 6
// discuss the difference between the two lines of code below:
greetUser; // this refers to the function itself, but it does not call it. It is a reference to the function.
greetUser('Jane'); // this calls the function greetUser with the argument 'Jane'.

// 7
// use the "Step-in" debugger to see the function in action
// see how the parameter [n] is assigned the value of the argument passed in the function call

// 8
// write a function to print the area of a circle (greek pi is Math.PI)
// what is the problem? Printing the area of a circle
// what is the expected result? That the area of the circle is printed to the console
// what is the procedure? Calculate the area using the formula A = π * r^2 and print it to the console
// what are the input data? The radius of the circle

function printCircleArea(radius) {
  let area = Math.PI * radius * radius;
  console.log('The area of the circle is: ' + area);
}

// 9
// write a function to print the area of a rectangle
// what is the problem? Printing the area of a rectangle
// what is the expected result? That the area of the rectangle is printed to the console
// what is the procedure? Calculate the area using the formula A = width * height and print it to the console
// what are the input data? The width and height of the rectangle

function printRectangleArea(width, height) {
  let area = width * height;
  console.log('The area of the rectangle is: ' + area);
}

// 10
// write a function to manage the "bill split" problem and print how much each friend has to pay
// what is the problem? Splitting a bill among friends
// what is the expected result? That the amount each friend has to pay is printed to the console
// what is the procedure?
// Compute the total bill considering the amount to pay and the tip percentage
// Calculate the amount each friend has to pay by dividing the total bill by the number of friends and print it to the console
// what are the input data? Amount to pay, tip percentage, and number of friends

function splitBill(amount, tipPercentage, numberOfFriends) {
  let totalBill = amount + (amount * tipPercentage / 100);
  let amountPerFriend = totalBill / numberOfFriends;
  console.log('Each friend has to pay: ' + amountPerFriend);
}
