// This script demonstrates working with JSON in JavaScript.

const person = {
  name: "John",
  age: 30,
  city: "New York"
};

// Convert a JavaScript object to a JSON string
const jsonString = JSON.stringify(person);
console.log(jsonString);

// Parse a JSON string into a JavaScript object
const parsedObject = JSON.parse(jsonString);
console.log(parsedObject.name);