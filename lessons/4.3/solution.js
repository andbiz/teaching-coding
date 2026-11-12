// 1
// create values with boolean type, use typeof to check the type and print the result
let isTrue = true;
let isFalse = false;

console.log(typeof isTrue);
console.log(typeof isFalse);
// 2
// check possible errors: use quotation marks, upper case, lower case
console.log(typeof "true");
console.log(typeof "false");
console.log(typeof True);
console.log(typeof False);

// 3
let grade = 21;
// write a comparison expression to check if the exam is passed
// print the result of the expression
console.log(grade >= 18);
//try with different values of grade, e.g. 0, 16, 18, 100

// create a variable to store if the exam is passed or not
let isPassed = grade >= 18;
console.log(isPassed);

// 4
// you can get a laudem only if the grade is 30
// create a variable to store if we can get a laudem or not
let canGetLaudem = grade === 30;
console.log(canGetLaudem);

// 5
// if we can get a laudem, we probably need to execute some procedure to assign it
// this procedure should be executed only if we can get a laudem!
// we will learn how to do that with conditional statements.

// 6
let homeworkDone = true;
// we get a laudem if the grade is 30 and the homework is done
let canGetLaudemWithHomework = grade === 30 && homeworkDone;
console.log(canGetLaudemWithHomework);

// 7
let homeworkGrade = 27;
// we get a laudem if the grade is 30 and the homework grade is at least 28
let canGetLaudemWithHomeworkGrade = grade === 30 && homeworkGrade >= 28;
console.log(canGetLaudemWithHomeworkGrade);

// 8
let projectDone = false;
// we get a laudem if the grade is 30
// and the homework grade is at least 28 or the project is done
let canGetLaudemWithProject = grade === 30 && (homeworkGrade >= 28 || projectDone);
console.log(canGetLaudemWithProject);

// 9
let projectGrade = 30;
// we get a laudem if the grade is 30
// and the homework grade is at least 28 or the project grade is at least 28
let canGetLaudemWithProjectGrade = grade === 30 && (homeworkGrade >= 28 || projectGrade >= 28);
console.log(canGetLaudemWithProjectGrade);

// 10
let nonAttentingStudent = false;
// we get a laudem if the grade is 30
// and the homework grade is at least 28 or the project grade is at least 28
// and the student is not non-attending
let canGetLaudemWithAttendance = grade === 30 && (homeworkGrade >= 28 || projectGrade >= 28) && !nonAttentingStudent;
console.log(canGetLaudemWithAttendance);

// of course you can split the expression in multiple lines to make it more readable
let canGetLaudemWithAttendanceReadable = grade === 30
  && (homeworkGrade >= 28 || projectGrade >= 28)
  && !nonAttentingStudent;
console.log(canGetLaudemWithAttendanceReadable);

// or better you can use intermediate variables to make it more readable
let isGrade30 = grade === 30;
let isHomeworkGradeAtLeast28 = homeworkGrade >= 28;
let isProjectGradeAtLeast28 = projectGrade >= 28;
let isStudentAttending = !nonAttentingStudent;

let canGetLaudemWithAttendanceReadable2 = isGrade30
  && (isHomeworkGradeAtLeast28 || isProjectGradeAtLeast28)
  && isStudentAttending;
console.log(canGetLaudemWithAttendanceReadable2);