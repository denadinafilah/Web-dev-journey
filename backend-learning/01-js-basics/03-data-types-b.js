// 1. STRINGS

console.log("Strings");
// In JavaScript, the textual data is stored as strings. There is no separate type for a single character.

//1. quotes
let single = 'single-quoted';
let double = "double-quoted";
let backticks = `backticks`; //advantage of using backticks is that they allow a string to span multiple lines

//example of a multi-line string using backticks
let guestList1 = `Guests:
 * John
 * Pete
 * Mary
`;
// a list of guests, multiple lines 
console.log(guestList1); 

//strings with single and double quotes by using a so-called “newline character”, written as \n, which denotes a line break
let guestList2 = "Guests:\n * John\n * Pete\n * Mary";
console.log(guestList2); // a multiline list of guests, same as above

console.log( 'I\'m the Walrus!' ); // I'm the Walrus!
console.log( `The backslash: \\` ); // The backslash: \

//String length

//The length property has the string length:
console.log( `My\n`.length ); // 3

/* Please note that str.length is a numeric property, not a function. 
There is no need to add parenthesis after it. Not .length(), but .length. */

//Accessing characters
let str = `Hello`;

// Karakter pertama, Index string dimulai dari 0, bukan 1
console.log(str[0]);     // H

// Karakter pertama menggunakan at()
console.log(str.at(0));  // H

// Karakter terakhir
console.log(str[str.length - 1]); // o

// Karakter terakhir menggunakan at(), bisa menggunakan index negatif untuk menghitung karakter dari belakang.
console.log(str.at(-1)); // o

// Strings are immutable

// Strings can’t be changed in JavaScript. It is impossible to change a character.
let str1 = 'Hi';

/* str[0] = 'h'; // error
console.log( str[0] ); // doesn't work */

//alternatif

str1 = 'h' + str1[1]; // replace the string
console.log( str1 ); // hi

//Comparing strings
console.log( 'a' > 'Z' ); // true
console.log( 'Österreich' > 'Zealand' ); // true

// different case letters have different codes
console.log( "Z".codePointAt(0) ); // 90
console.log( "z".codePointAt(0) ); // 122
console.log( "z".codePointAt(0).toString(16) ); // 7a (if we need a hexadecimal value)

//2. ARRAYS
//Objects allow you to store keyed collections of values. That’s fine.