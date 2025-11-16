// This script demonstrates for...of and for...in loops.

// for...of (for iterable objects like arrays and strings)
const fruits = ["apple", "banana", "cherry"];
console.log("--- for...of loop ---");
for (const fruit of fruits) {
  console.log(fruit);
}

// for...in (for object properties)
const person = { name: "John", age: 30 };
console.log("\n--- for...in loop ---");
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}