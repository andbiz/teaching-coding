// You are given a variable, called surname, which contains a string value.
// Write the code to compute
// and print a string which is composed by the
// first three consonants in upper case characters.

// Example 1:
// let surname = "Smith";
// Expected output: "SMT"

// Example 2:
// let surname = 'Duck';
// Expected output: "DCK"

// Problem decomposition:
let surname = 'Esposito';

let code = surname;

code = code.toUpperCase();

// Problem 1 - Take out the vowels
code = code.replaceAll('A', '')
code = code.replaceAll('E', '')
code = code.replaceAll('I', '')
code = code.replaceAll('O', '')
code = code.replaceAll('U', '')

// Problem 2 - Capitalize

// Problem 3 - Remove the extra consonants
code = code.substring(0, 3)

// Problem 4 - Print the result
console.log(code)