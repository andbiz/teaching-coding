// 1
// check what happens to the variables panel in the debugger
// throughout the whole execution (use "step into" to see what happens inside the function)
// what is the life cycle of the variable result?
// what is the life cycle of the variable s?
// what is the life cycle of the variable x?

// function sum(a,b){
//     let result = a + b;
//     return result;
// }

// let x = 5; // breakpoint here
// let y = 10;

// let r = sum(x,y);

// if (r > 10) {
//     let s = 'The result is greater than 10';
//     console.log(s);
// } else {
//     let s = 'The result is less than or equal to 10';
//     console.log(s);
// }




// 2
// which of the following will throw a ReferenceError? Why?
// console.log(result);
// console.log(r);
// console.log(x);
// console.log(s);

// 3
// check what happens to the variables panel in the debugger
// throughout the whole execution (use "step into" to see what happens inside the function)
// function sum(){
//     let result = x + y;
//     return result;
// }

// let x = 5; // breakpoint here
// let y = 10;

// let r = sum();

// 4
// what will be printed to the console? Why?
function sum(){
    x = 0;
    let result = x + y;
    return result;
}

let x = 5; // breakpoint here
let y = 10;

let r = sum();
console.log(r);
