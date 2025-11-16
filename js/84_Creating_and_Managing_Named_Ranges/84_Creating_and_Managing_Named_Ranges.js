// This script demonstrates using JavaScript objects to represent named ranges.

const data = [10, 20, 30, 40, 50, 60];

const namedRanges = {
  firstThree: data.slice(0, 3),
  lastThree: data.slice(3, 6)
};

console.log("First three:", namedRanges.firstThree);
console.log("Last three:", namedRanges.lastThree);