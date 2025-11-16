// This script demonstrates introspection in JavaScript.

function myFunction(a, b = 1) {
  // function body
}

console.log("Function name:", myFunction.name);
console.log("Number of arguments:", myFunction.length); // Number of expected arguments
console.log("Type of myFunction:", typeof myFunction);

const myObject = { prop1: "value1", prop2: "value2" };
console.log("Object keys:", Object.keys(myObject));