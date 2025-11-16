// This script demonstrates creating dynamic named ranges using object properties.

const data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function createDynamicRange(start, end) {
  return data.slice(start, end);
}

const dynamicRanges = {};
dynamicRanges.myRange = createDynamicRange(2, 5);

console.log("Dynamic range:", dynamicRanges.myRange);