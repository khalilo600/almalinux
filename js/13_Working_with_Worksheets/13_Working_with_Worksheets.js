// This script demonstrates working with objects in JavaScript.

let customer = {
  name: "Alice",
  city: "New York",
  orders: [
    { id: 1, amount: 100 },
    { id: 2, amount: 150 }
  ]
};

console.log(`Customer name: ${customer.name}`);
console.log(`First order amount: ${customer.orders[0].amount}`);