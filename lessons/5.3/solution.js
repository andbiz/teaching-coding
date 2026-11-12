// 1
// check the if...else syntax using literal boolean values: if true and if false
// print something in the console for all cases
// identify the different elements of the syntax: condition, block/body if true, block/body if false

if (true) {
    console.log("Condition is true");
} else {
    console.log("Condition is false");
}

if (false) {
    console.log("Condition is true");
} else {
    console.log("Condition is false");
}

// 2
// Check the previous exercise with the debugger

// 3
// check if the exam is passed (grade >=18) and print "Exam passed" if it is, 
// "Exam not passed" otherwise
// verify it is working by testing different values for the grade variable
let grade = 22;

if (grade >= 18) {
    console.log("Exam passed");
} else {
    console.log("Exam not passed");
}

// 4
// check if the student deserves a "laudem" and print "Passed with laudem" if it does
// Otherwise print...what do you print? 
// Otherwise print "Not laudem" (we don't know if passed or not)
let homeworkGrade = 28;

if (grade === 30 && homeworkGrade > 27) {
    console.log("Passed with laudem");
} else {
    console.log("Not laudem"); // Maybe passed, maybe not passed, but not laudem
}

// 5
// ONLY professors are authorized to edit a document
// check if the name of a user includes prof,
// set a variable authorizedEditing to true if it does, to false otherwise

let userName = "prof. Smith";

// Here we do not assign a default value to authorizedEditing,
// because we will assign it in both branches of the if...else statement
let authorizedEditing;
if (userName.includes("prof")) {
    authorizedEditing = true;
} else {
    authorizedEditing = false;
}
console.log(authorizedEditing);

// 6
// See why creating variables in blocks is unpredictable and can lead to errors:
let authorizedEditing2;
if (userName.includes("prof")) {
    // not a SyntaxError: this variable is only available within the code block
    // this is a different variable than the one created outside the block
    let authorizedEditing2 = true;
} else {
    // not a SyntaxError: this variable is only available within the code block
    // this is a different variable than the one created outside the block
    let authorizedEditing2 = false;
}

// this will print undefined: this is not the variable authorizedEditing2 created inside the if...else blocks
console.log(authorizedEditing2); 

// 7
// check if the student passed the exam or not, and if it deserves a "laudem" or not
// print "Not passed", "Passed", "Passed with laudem"
// how do we manage the 3-way outcome?

if (grade < 18) {
    console.log("Not passed");

} else {
    if (grade === 30 && homeworkGrade > 27) {
        console.log("Passed with laudem");
    } else {
        console.log("Passed");
    }
}
