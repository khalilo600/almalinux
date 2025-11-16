// This script demonstrates data transformation using map and reduce.

const numbers = [1, 2, 3, 4, 5];

// Map: Transform each element
const squaredNumbers = numbers.map(num => num * num);
console.log("Squared numbers:", squaredNumbers);

// Reduce: Aggregate elements
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of numbers:", sum);