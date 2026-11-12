// 1
// given a string (e.g. "hello") create a new string composed of asterisks
// with the same number of characters
// e.g. "hello" -> "*****"; "dog" -> "***"
let str = "hello";

// search documentation:
// how do we get the number of characters in a string?
// learn about the length property
let l = str.length;


// search documentation:
// how do we create a string composed of a certain number of characters?
// learn about the repeat method
let asterisks = "*".repeat(l);
console.log(asterisks);

// 2
// replace a bad word with an asterisk in a message
let badWord = 'hello';
let message = 'hello word';

// search documentation: how do we replace a substring in a string?
// learn about the replace method
let moderatedMessage = message.replace(badWord, '*');
console.log(moderatedMessage);
// Expected output: '* word'

// 3
// what if message is 'hello hello word'? Just try...
// replace does not replace all occurrences of the substring, it replaces only the first one.


// 4
// solve moderator for all bad words present
// search documentation and learn about the replaceAll method
let message2 = 'hello hello word';
let moderatedMessage2 = message2.replaceAll(badWord, '*');
console.log(moderatedMessage2);
// Expected output: '* * word'

// 5
// instead of replacing with asterisks, remove the bad word from the message
// [coding as problem solving, not just as remembering syntax]

// we can use replace, using an empty string as the replacement
let message3 = 'hello word';
let moderatedMessage3 = message3.replaceAll(badWord, '');
console.log(moderatedMessage3);
// Expected output: ' word'

// 6
// use inline help to see what trim does
// hover on the trim method to see its description
let message4 = ' [abc]  ';
message = message.trim();

// 7
// fiscal code: extract the first three consonants from a surname
// let surname = 'Bizzego';

// subproblems: remove vowels (hint replace with ''), extract consonants (hint: slice), upper case


// Some test cases:
// Uppercase: first step or last? What happens with a surname like 'Esposito'?
// What happens with surnames with only two consonants? E.g. 'Tosi'
// (we cannot manage this case now)

// see 3.90
