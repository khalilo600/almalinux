// This script demonstrates a recursive function to calculate factorial.

function factorial(n) {
  if (n === 0) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}

const number = 5;
console.log(`The factorial of ${number} is ${factorial(number)}`);