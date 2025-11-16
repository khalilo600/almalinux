// This script demonstrates functions in JavaScript.

// A simple function
function greet() {
  console.log("Hello from a function!");
}

// Calling the function
greet();

// A function with parameters
function greetPerson(name) {
  console.log(`Hello, ${name}!`);
}

greetPerson("Alice");

// A function with a return value
function add(a, b) {
  return a + b;
}

let result = add(5, 3);
console.log(`The sum is: ${result}`);