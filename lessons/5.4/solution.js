// 1
// check if the student passed the exam or not, and if it deserves a "laudem" or not
// print "Not passed", "Passed", "Passed with laudem"
// how do we manage the 3-way outcome?

if (grade < 18) {
    console.log("Not passed");
} else if (grade === 30 && homeworkGrade > 27) {
    console.log("Passed with laudem");
} else {
    console.log("Passed");
}

// 2
// check the previous exercise with the debugger

// 3
// analyse the following example, what is the output? Why?
let temperature = 100;

if  (temperature === 100) {
    console.log('100 degrees');
} else if (temperature >= 100) {
    console.log('100 degrees or more');
} else {
    console.log('less than 100 degrees');
}

// 4
// Print a qualitative rating for a grade
// "Bad" if it is in the range 0-25;
// "Sufficient" if in the range 26-50;
// "Good" if in the range 51-75;
// "Excellent" if in the range 76-100;
let g = 85;

if (g >= 76) {
    console.log("Excellent");
} else if (g >= 51) {
    console.log("Good");
} else if (g >= 26) {
    console.log("Sufficient");
} else {
    console.log("Bad");
}

// 5
// a note on numerical ranges : AND vs OR

// check if a number is in the range 10-20
let n = 15;
if (n >= 10 && n <= 20) {
    console.log("In the range");
}

// check if a number is out of the range 10-20
if (n < 10 || n > 20) {
    console.log("Out of the range");
}

// THIS IS WRONG:
// a number cannot be both < 10 and > 20 at the same time!!!
if (n < 10 && n > 20) {
    console.log("Out of the range");
}
