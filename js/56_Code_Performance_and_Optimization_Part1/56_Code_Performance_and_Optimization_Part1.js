// This script demonstrates measuring code execution time.

const startTime = performance.now();

let total = 0;
for (let i = 0; i < 1000000; i++) {
  total += i;
}

const endTime = performance.now();

console.log(`Sum: ${total}`);
console.log(`Time taken: ${endTime - startTime} milliseconds`);