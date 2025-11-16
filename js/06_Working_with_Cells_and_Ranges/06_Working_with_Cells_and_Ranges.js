// This script demonstrates working with arrays in JavaScript.

let data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

// Accessing elements
console.log(`The first element is: ${data[0]}`);

// Slicing an array
console.log(`The first three elements are: ${data.slice(0, 3)}`);

// Modifying elements
data[1] = 25;
console.log(`The modified array is: ${data}`);

// Adding elements
data.push(110);
console.log(`The array after pushing is: ${data}`);