//  Unary Plus And Negation Operators
let a = "10";
let b = "-20";
let c = "30.5";
let d = "Hello";

// Using Unary Plus Operator
let numA = +a; // Converts string "10" to number 10
let numB = +b; // Converts string "-20" to number -20
let numC = +c; // Converts string "30.5" to number 30.5
let numD = +d; // Converts string "Hello" to NaN (Not a Number)

console.log(numA); // 10
console.log(numB); // -20
console.log(numC); // 30.5
console.log(numD); // NaN

console.log(typeof numA); // number
console.log(typeof numB); // number
console.log(typeof numC); // number
console.log(typeof numD); // number

// Using Unary Negation Operator
let negA = -a; // Converts string "10" to number -10
let negB = -b; // Converts string "-20" to number 20
let negC = -c; // Converts string "30.5" to number -30.5
let negD = -d; // Converts string "Hello" to NaN (Not a Number)

console.log(negA); // -10
console.log(negB); // 20
console.log(negC); // -30.5
console.log(negD); // NaN

console.log(typeof negA); // number
console.log(typeof negB); // number
console.log(typeof negC); // number
console.log(typeof negD); // number
// Demonstrating behavior with different types
let boolTrue = true;
let boolFalse = false;

console.log(+boolTrue);
console.log(+boolFalse);
console.log(-boolTrue);
console.log(-boolFalse);
console.log(typeof +boolTrue);
console.log(typeof +boolFalse);
console.log(typeof -boolTrue);
console.log(typeof -boolFalse);
// NaN
console.log(+undefined); // NaN
console.log(-undefined); // NaN
console.log(typeof +undefined); // number
console.log(typeof -undefined); // number
console.log(+null); // 0
console.log(-null); // -0
console.log(typeof +null); // number
console.log(typeof -null); // number
console.log(+""); // 0
console.log(-""); // -0
console.log(typeof +""); // number
console.log(typeof -""); // number
console.log(+"123abc"); // NaN
console.log(-"123abc"); // NaN
console.log(typeof +"123abc"); // number
console.log(typeof -"123abc"); // number

console.log(+"   456   "); // 456
console.log(-"   456   "); // -456
console.log(typeof +"   456   "); // number
console.log(typeof -"   456   "); // number
console.log(+"0xF"); // 15
console.log(-"0xF"); // -15
console.log(typeof +"0xF"); // number
console.log(typeof -"0xF"); // number
console.log(+"Infinity"); // Infinity
console.log(-"Infinity"); // -Infinity
console.log(typeof +"Infinity"); // number
console.log(typeof -"Infinity"); // number
console.log(+"-Infinity"); // -Infinity
console.log(-"-Infinity"); // Infinity
console.log(typeof +"-Infinity"); // number
console.log(typeof -"-Infinity"); // number
console.log(+"NaN"); // NaN
console.log(-"NaN"); // NaN
console.log(typeof +"NaN"); // number
console.log(typeof -"NaN"); // number
console.log(+"123.45e-1"); // 12.345
console.log(-"123.45e-1"); // -12.345
console.log(typeof +"123.45e-1"); // number
console.log(typeof -"123.45e-1"); // number
console.log(+"-123.45e+1"); // -1234.5
console.log(-"-123.45e+1"); // 1234.5
console.log(typeof +"-123.45e+1"); // number
console.log(typeof -"-123.45e+1"); // number
console.log(+"  +789  "); // 789
console.log(-"  +789  "); // -789
console.log(typeof +"  +789  "); // number
console.log(typeof -"  +789  "); // number
console.log(+"  -789  "); // -789
console.log(-"  -789  "); // 789
console.log(typeof +"  -789  "); // number
console.log(typeof -"  -789  "); // number
console.log(+"0b1010"); // 10
console.log(-"0b1010"); // -10
console.log(typeof +"0b1010"); // number
console.log(typeof -"0b1010"); // number
console.log(+"0o12"); // 10
console.log(-"0o12"); // -10
console.log(typeof +"0o12"); // number
console.log(typeof -"0o12"); // number              

