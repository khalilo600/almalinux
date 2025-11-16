// This script demonstrates loops in JavaScript.

// for loop
console.log("--- for loop ---");
for (let i = 0; i < 5; i++) {
  console.log(`Iteration ${i}`);
}

// Looping through an array
console.log("\n--- Looping through an array ---");
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}

// while loop
console.log("\n--- while loop ---");
let count = 0;
while (count < 5) {
  console.log(`Count is ${count}`);
  count++;
}