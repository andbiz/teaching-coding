// 1
// use typeof on a number and on a string and print the result
console.log(typeof 10);
console.log(typeof "Hello");

// 2
// use typeof on a variable with a number value and print the result
let x = 10;
console.log(typeof x);
let y = "Hello";
console.log(typeof y);
// - how is this different from the previous example?
// no difference, the result is the same, but in this case we are using a variable instead of a literal value
// - shouldn't typeof x return "variable"?
// no, variable is not a data type, it is a way to store a value of a certain data type, so typeof returns the data type of the value stored in the variable

// 3
// use the operator typeof to compute the data type of a variable
// and use the computed value to assign to another variable
let dataType = typeof z;
// print the value of the new variable
console.log(dataType);

// 4
// what is the result of console.log(typeof(typeof 10))? Why?
console.log(typeof(typeof 10));
// the inner typeof 10 returns "number",
// so the outer typeof is applied to the value "number", which is a string, so it returns "string", because "number" is a string value.