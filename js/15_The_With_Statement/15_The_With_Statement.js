// This script demonstrates the 'this' keyword in JavaScript.

const person = {
  name: "Alice",
  greet: function() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

person.greet();