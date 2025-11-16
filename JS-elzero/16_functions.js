// functions in javaScript

// Function Declaration
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("Alice")); // Output: Hello, Alice!

// Function Expression
const add = function(a, b) {
  return a + b;
};

console.log(add(5, 3)); // Output: 8

// Arrow Function
const multiply = (x, y) => x * y;

console.log(multiply(4, 6)); // Output: 24

// Function with Optional Parameters
function introduce(name, age) {
    if (age !== undefined) {
        return `My name is ${name} and I am ${age} years old.`;
    } else {
        return `My name is ${name}.`;
    }
}

console.log(introduce("Alice")); // Output: My name is Alice.
console.log(introduce("Bob", 30)); // Output: My name is Bob and I am 30 years old.

// Function Hoisting
console.log(square(4)); // Output: 16

function square(n) {
  return n * n;
}

// Anonymous Function
const divide = function(a, b) {
  return a / b;
};

console.log(divide(10, 2)); // Output: 5
// Scope - Global And Local
let globalVar = "I am a global variable";

function checkScope() {
  let localVar = "I am a local variable";
  console.log(globalVar); // Accessible
  console.log(localVar);  // Accessible
}

checkScope();
// console.log(localVar); // Uncaught ReferenceError: localVar is not defined

// scope - Lexical Scope
function outerFunction() {
  let outerVar = "I am from outer function";

  function innerFunction() {
    console.log(outerVar); // Accessible due to lexical scope
  }

  innerFunction();
}

outerFunction(); // Output: I am from outer function
// scope block scope
{
  let blockVar = "I am a block-scoped variable";
  console.log(blockVar); // Accessible
}
// console.log(blockVar); // Uncaught ReferenceError: blockVar is not defined

// Immediately Invoked Function Expression (IIFE)
(function() {
  console.log("This function runs immediately!");
})(); // Output: This function runs immediately!

// Function with Default Parameters
function power(base, exponent = 2) {
  return Math.pow(base, exponent);
}

console.log(power(3)); // Output: 9
console.log(power(2, 3)); // Output: 8

// Rest Parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4)); // Output: 10

// Callback Function
function fetchData(callback) {
  setTimeout(() => {
    const data = "Sample Data";
    callback(data);
  }, 1000);
}

fetchData(function(data) {
  console.log("Received:", data); // Output after 1 second: Received: Sample Data
});

// Recursive Function
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5)); // Output: 120
// Function with Closure
function makeCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // Output: 1
console.log(counter()); // Output: 2
console.log(counter()); // Output: 3

// Higher Order Functions - Map, Filter, Reduce
const numbers = [1, 2, 3, 4, 5];
// map function will create a new array by applying the provided function to each element of the original array.
// returns a new array

const doubledNumbers = numbers.map(num => num * 2);
console.log(doubledNumbers); // Output: [2, 4, 6, 8, 10]
// filter function will create a new array with all elements that pass the test implemented by the provided function.
// returns a new array

const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]
// reduce function will execute a reducer function on each element of the array, resulting in a single output value.
// returns a new array
const sumOfNumbers = numbers.reduce((total, num) => total + num, 0);
console.log(sumOfNumbers); // Output: 15
// forEach Method will execute a provided function once for each array element.
// does not return a new array, just performs the operation.
numbers.forEach(num => {
  console.log(`Number: ${num}`);
});
// Output:
// Number: 1
// Number: 2
// Number: 3
// Number: 4
// Number: 5




// Function with Named Parameters using Object Destructuring
function createUser({ name, age, email }) {
  return `Name: ${name}, Age: ${age}, Email: ${email}`;
}



