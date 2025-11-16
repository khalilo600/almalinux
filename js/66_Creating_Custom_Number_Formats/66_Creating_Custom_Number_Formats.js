// This script demonstrates various ways to format numbers in JavaScript.

const price = 49.99;
console.log(`The price is $${price.toFixed(2)}`);

const ratio = 0.85;
console.log(`The ratio is ${(ratio * 100).toFixed(1)}%`);

const largeNumber = 1234567.89;
console.log(`Formatted number: ${largeNumber.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}`);