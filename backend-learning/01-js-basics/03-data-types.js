//a string method str.toUpperCase() that returns a capitalized str
let str = "Hello";
console.log( str.toUpperCase() ); // HELLO

//A number has methods of its own, for instance, toFixed(n) -> untuk membulatkan angka menjadi n angka di belakang koma.
let n = 1.23456;
console.log( n.toFixed(2) ); // 1.23

//the way to write Numbers
let billion = 1e9;  // 1 billion -> 1 and 9 zeroes
console.log( billion );  // 1000000000

1e3 === 1 * 1000; // e3 means *1000
1.23e6 === 1.23 * 1000000; // e6 means *1000000

let mсs = 0.000001; // 1 microsecond = 0.000001 seconds
console.log( mсs ); // 0.000001

//Hex, binary and octal numbers -> used in JavaScript to represent colors, encode characters, and for many other things. 
console.log( 0xff ); // 255
console.log( 0xFF ); // 255 (the same, case doesn't matter)

let a = 0b11111111; // binary form of 255
let b = 0o377; // octal form of 255

console.log( a == b ); // true, the same number 255 at both sides

//toString(base) -> returns a string representation of num in the numeral system with the given base
let num = 255;

//The base can vary from 2 to 36. By default, it’s 10
console.log( num.toString(16) );  // ff 
console.log( num.toString(2) );   // 11111111

//Rounding
let number = 1.23456;

console.log( Math.round(number * 100) / 100 ); // 1.23 -> rounds to the nearest integer, then divides by 100 to get two decimal places
console.log( Math.floor(number * 100) / 100 ); // 1.23 -> rounds down to the nearest integer, then divides by 100 to get two decimal places
console.log( Math.ceil(number * 100) / 100 ); // 1.24 -> rounds up to the nearest integer, then divides by 100 to get two decimal places
console.log( Math.trunc(number * 100) / 100 ); // 1.23 -> removes the decimal part, then divides by 100 to get two decimal places

//Imprecise calculations
console.log( 0.1 + 0.2 ); // 0.30000000000000004

//Tests: isFinite and isNaN

//isNaN(value) converts its argument to a number and then tests it for being NaN
console.log( isNaN(NaN) ); // true
console.log( isNaN("str") ); // true

//The value NaN is unique in that it does not equal anything, including itself:
console.log( NaN === NaN ); // false

//isFinite(value) converts its argument to a number and returns true if it’s a regular number, false for NaN/Infinity/-Infinity
console.log( isFinite("15") ); // true
console.log( isFinite("str") ); // false, because a string becomes NaN
console.log( isFinite(Infinity) ); // false
console.log( isFinite(-Infinity) ); // false

//parseInt and parseFloat
console.log( parseInt('100px') ); // 100
console.log( parseFloat('12.5em') ); // 12.5 

//parseInt also allows to specify the base of the numeral system
console.log( parseInt('ff', 16) ); // 255, without 0x also works
console.log( parseInt('2n9c', 36) ); // 123456

console.log("=== NEW EXERCISE ===");
/*Create a script that prompts the visitor to enter two numbers and then shows their sum 
(hanya bisa di running di browser karena diterminal tidak ada fungsi promp dan alrt) */ 

let aa = +prompt("The first number?", "");
let ba = +prompt("The second number?", "");

alert( aa + ba )

// This loop is infinite. It never ends. Why?

let i1 = 0;
while (i1 != 10) {
  i1 += 0.2;
}

/* karena 0.2 tidak bisa direpresentasikan dengan tepat dalam format biner, sehingga i1 tidak pernah tepat sama dengan 10
setiap kali kita menambahkan 0.2 ke i1, hasilnya akan sedikit berbeda dari nilai yang diharapkan, sehingga kondisi i1 != 10 selalu 
terpenuhi dan loop terus berjalan tanpa henti maka perbaikannya pakai operasi < bukan != */

let i2 = 0;
while (i2 < 10) {
  i2 += 0.2;
}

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


