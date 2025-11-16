// This script demonstrates a simple loop optimization.

const arr = Array(1000000).fill(1);

// Less optimized
let sum1 = 0;
for (let i = 0; i < arr.length; i++) {
  sum1 += arr[i];
}

// More optimized (using a cached length)
let sum2 = 0;
const len = arr.length;
for (let i = 0; i < len; i++) {
  sum2 += arr[i];
}

console.log("See the code for optimization example.");