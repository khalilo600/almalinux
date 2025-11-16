// numbers in javascript

// integer
let myInt = 1000; // base 10
let myIntBinary = 0b1111101000; // base 2
let myIntOctal = 0o1750; // base 8
let myIntHex = 0x3E8; // base 16

console.log(myInt); // 1000
console.log(myIntBinary); // 1000
console.log(myIntOctal); // 1000
console.log(myIntHex); // 1000

// floating point numbers
let myFloat = 10.5;
let myFloatExponential = 1.05e1; // 1.05 * 10^1

console.log(myFloat); // 10.5
console.log(myFloatExponential); // 10.5

// special numeric values
let positiveInfinity = Infinity;
let negativeInfinity = -Infinity;
let notANumber = NaN;

console.log(positiveInfinity); // Infinity
console.log(negativeInfinity); // -Infinity
console.log(notANumber); // NaN

// checking types
console.log(typeof myInt); // "number"
console.log(typeof myFloat); // "number"
console.log(typeof positiveInfinity); // "number"
console.log(typeof notANumber); // "number"

// number methods
let num = 123.456;

console.log(num.toFixed(2)); // "123.46"
console.log(num.toPrecision(4)); // "123.5"
console.log(Number.isInteger(myInt)); // true
console.log(Number.isNaN(notANumber)); // true

// parsing numbers from strings
let intFromString = parseInt("1000px", 10); // base 10
let floatFromString = parseFloat("10.5em");

console.log(intFromString); // 1000
console.log(floatFromString); // 10.5

// arithmetic operations
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.3333333333333335
console.log(a % b); // 1
console.log(a ** b); // 1000

// rounding methods
console.log(Math.round(4.5)); // 5
console.log(Math.ceil(4.1)); // 5
console.log(Math.floor(4.9)); // 4
console.log(Math.trunc(4.9)); // 4

// generating random numbers
console.log(Math.random()); // random number between 0 and 1
console.log(Math.floor(Math.random() * 100)); // random integer between 0 and 99

// These are some of the basics of working with numbers in JavaScript.

