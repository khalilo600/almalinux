// varibales in JavaScript
let firstName = "John";
// use let, const, var to declare variables. var is function-scoped, while let and const are block-scoped.
// use const for variables that won't be reassigned.
// use let for variables that may be reassigned.
// avoid using var to prevent scope-related issues.
// variable naming rules:
// 1. Must start with a letter, underscore (_), or dollar sign ($).
// 2. Cannot start with a number.
// 3. Can contain letters, numbers, underscores, or dollar signs.
// 4. Cannot be a reserved keyword (like let, const, var, function, etc.).

let lastName = "Doe";
let age = 30;
let isStudent = true;
let hobbies = ["reading", "traveling", "gaming"];
let address = {
  street: "123 Main St",
  city: "Anytown",
  country: "USA"
};

console.log(typeof firstName); // string
console.log(typeof lastName); // string
console.log(typeof age); // number
console.log(typeof isStudent); // boolean
console.log(typeof hobbies); // object (arrays are of type object in JavaScript)
console.log(typeof address); // object
console.log(Array.isArray(hobbies)); // true (to check if hobbies is an array)
console.log(address instanceof Object); // true (to check if address is an object)
console.log(hobbies instanceof Array); // true (to check if hobbies is an array)
console.log(address !== null && typeof address === 'object'); // true (to ensure address is an object and not null)
console.log(hobbies !== null && typeof hobbies === 'object' && Array.isArray(hobbies)); // true (to ensure hobbies is an array and not null)
console.log(Object.prototype.toString.call(hobbies) === '[object Array]'); // true (to check if hobbies is an array)
console.log(Object.prototype.toString.call(address) === '[object Object]'); // true (to check if address is an object)
