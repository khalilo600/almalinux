// This script demonstrates arrow functions in JavaScript.

// A simple arrow function
const greet = () => {
  console.log("Hello from an arrow function!");
};

greet();

// An arrow function with parameters
const greetPerson = (name) => {
  console.log(`Hello, ${name}!`);
};

greetPerson("Alice");

// An arrow function with a return value
const add = (a, b) => a + b;

let result = add(5, 3);
console.log(`The sum is: ${result}`);