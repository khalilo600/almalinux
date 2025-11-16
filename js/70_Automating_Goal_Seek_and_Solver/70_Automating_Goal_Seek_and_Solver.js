// This script demonstrates using browser performance APIs.

const t0 = performance.now();
// Perform some operation
for (let i = 0; i < 1000000; i++) {
  // do nothing
}
const t1 = performance.now();
console.log(`Call to doSomething took ${t1 - t0} milliseconds.`);