// 1
// check the if syntax using literal boolean values: if true and if false
// print something in the console for each case
// identify the different elements of the syntax: condition, block/body

if (true) {
    console.log("This is true");
}

if (false) {
    console.log("This is false");
}

// if (condition) {
//     // block/body of code to execute if the condition is true
// }

// 2
// Check the previous exercise with the debugger

// 3
// check if the exam is passed (grade >=18) and print "Exam passed"
// verify it is working by testing different values for the grade variable
let grade = 22;

if (grade >= 18) {
    console.log("Exam passed");
}

// 4
// check if the student deserves a "laudem" and print "Passed with laudem"
// to get the laudem the exam grade should be 30 and the homeworkGrade should be > 27;
// hint: use a logical expression
let homeworkGrade = 27

if (grade === 30 && homeworkGrade > 27) {
    console.log("Passed with laudem");
}

// 5 
// repeat the prevous example but avoid writing the logical expression in the (condition)
// create a boolean variable instead: deservesLaudem which is true if the student deserves a laudem
let deservesLaudem = grade === 30 && homeworkGrade > 27;
if (deservesLaudem) {
    console.log("Passed with laudem");
}

// 6
// see the examples so far: in which cases the origin of the boolean value was a literal, a variable, or an expression?
// ex 1: the origin of the value is a literal (true or false)   
// ex 3: the origin of the value is an expression (grade >= 18)
// ex 4: the origin of the value is an expression (grade === 30 && homeworkGrade > 27)
// ex 5: the origin of the value is a variable (deservesLaudem)

// 7
// of course the Body can contain something else than simple console.log instructions!

// 8
// professors are authorized to edit a document
// check if the name of a user includes prof, set a variable authorizedEditing to true if it does
let userName = "prof. Smith";

let authorizedEditing = false;
if (userName.includes("prof")) {
    authorizedEditing = true;
}
console.log(authorizedEditing);
// 9
// SPOILER: be careful when creating variables in a code block
// in the previous example, the variable authorizedEditing was created outside the if block,
// and we assigned it the default value (false); we change it to true only if the condition is satisfied

// the following code would not work as expected, because the variable authorizedEditing is created inside the if block
// it will always throw ReferenceError: authorizedEditing2 is not defined, because it was created inside a different block
if (userName.includes("prof")) {
    let authorizedEditing2 = true; // this variable is only available within the code block
}
console.log(authorizedEditing2); 

