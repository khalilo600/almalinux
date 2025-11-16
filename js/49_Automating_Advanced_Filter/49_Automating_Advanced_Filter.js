// This script demonstrates filtering arrays in JavaScript.

const products = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 }
];

const expensiveProducts = products.filter(product => product.price > 100);
console.log("Expensive products:", expensiveProducts);