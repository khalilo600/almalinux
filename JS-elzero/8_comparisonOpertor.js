// comparison Operators are used to compare two values
// and return a boolean value (true or false) based on the comparison.

// Examples of Comparison Operators in JavaScript:

let x = 10;
let y = 20;

console.log(x == y); // Equal to (==) -> false
console.log(x != y); // Not equal to (!=) -> true
console.log(x === y); // Strict equal to (===) -> false
console.log(x !== y); // Strict not equal to (!==) -> true
console.log(x > y); // Greater than (>) -> false
console.log(x < y); // Less than (<) -> true
console.log(x >= y); // Greater than or equal to (>=) -> false
console.log(x <= y); // Less than or equal to (<=) -> true

// These operators are essential for making decisions in code,
// such as in conditional statements and loops.

let a = 15;
let b = "15";

console.log(a == b); // Equal to (==) -> true
console.log(a === b); // Strict equal to (===) -> false

// Explanation:
// The double equals (==) operator performs type coercion,
// so it converts the string "15" to the number 15 before comparison.
// The triple equals (===) operator does not perform type coercion,
// so it compares both value and type, resulting in false.

// It's important to choose the appropriate comparison operator
// based on whether you want to consider type during comparison.

let c = null;
let d = undefined;

console.log(c == d); // Equal to (==) -> true
console.log(c === d); // Strict equal to (===) -> false

// Explanation:
// null and undefined are considered equal with the double equals (==) operator,
// but they are of different types, so the triple equals (===) operator returns false.

// Always be cautious when using comparison operators
// to avoid unexpected results due to type coercion.


