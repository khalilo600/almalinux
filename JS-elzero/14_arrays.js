// arrays in javascript

// creating arrays
let myArray1 = []; // empty array
let myArray2 = new Array(5); // array with 5 empty slots
let myArray3 = [1, 2, 3, 4, 5]; // array with initial values

console.log(myArray1); // []
console.log(myArray2); // [ <5 empty items> ]
console.log(myArray3); // [1, 2, 3, 4, 5]

// accessing array elements
console.log(myArray3[0]); // 1
console.log(myArray3[2]); // 3
console.log(myArray3[myArray3.length - 1]); // 5

// modifying array elements
myArray3[1] = 20;
console.log(myArray3); // [1, 20, 3, 4, 5]

// array methods
myArray3.push(6); // add to end
console.log(myArray3); // [1, 20, 3, 4, 5, 6]

let lastElement = myArray3.pop(); // remove from end
console.log(lastElement); // 6
console.log(myArray3); // [1, 20, 3, 4, 5]

myArray3.unshift(0); // add to start
console.log(myArray3); // [0, 1, 20, 3, 4, 5]

let firstElement = myArray3.shift(); // remove from start
console.log(firstElement); // 0
console.log(myArray3); // [1, 20, 3, 4, 5]

let index = myArray3.indexOf(20);

console.log(index); // 1

myArray3.splice(1, 1); // remove 1 element at index 1
console.log(myArray3); // [1, 3, 4, 5]

myArray3.splice(1, 0, 15); // add 15 at index 1
console.log(myArray3); // [1, 15, 3, 4, 5]

let subArray = myArray3.slice(1, 4); // get elements from index 1 to 3
console.log(subArray); // [15, 3, 4]

// array methods
console.log(myArray3.length); // 5
console.log(myArray3.toString()); // "1,20,3,4,5"
console.log(myArray3.join(" - ")); // "1 - 20 - 3 - 4 - 5"
console.log(myArray3.concat([6, 7, 8])); // [1, 20, 3, 4, 5, 6, 7, 8]
console.log(myArray3.includes(3)); // true
console.log(myArray3.reverse()); // [5, 4, 3, 15, 1]
console.log(myArray3.sort()); // [1, 3, 4, 5, 15]
console.log(myArray3.sort(function (a, b) {
  return b - a;
}));
// [15, 5, 4, 3, 1]
console.log(myArray3.fill(0)); // [0, 0, 0, 0, 0]
myArray3 = [1, 15, 3, 4, 5]; // reset array
console.log(myArray3.fill(0, 1, 3));
// [1, 0, 0, 4, 5]
console.log(myArray3.fill(0, 2));
// [1, 15, 0, 0, 0]
console.log(myArray3.fill(0, -2));
// [1, 15, 0, 0, 0]
console.log(myArray3.fill(0, -3, -1));
// [1, 15, 0, 0, 0]

//add aand remove elements
myArray3.push(6, 7); // add 6 and 7 to end
console.log(myArray3); // [1, 15, 3, 4, 5, 6, 7]

myArray3.pop(); // remove last element
console.log(myArray3); // [1, 15, 3, 4, 5, 6]

myArray3.unshift(-1, 0); // add -1 and 0 to start
console.log(myArray3); // [-1, 0, 1, 15, 3, 4, 5, 6]

myArray3.shift(); // remove first element
console.log(myArray3); // [0, 1, 15, 3, 4, 5, 6]

// combining arrays
let anotherArray = [8, 9, 10];
let combinedArray = myArray3.concat(anotherArray);
console.log(combinedArray); // [0, 1, 15, 3, 4, 5, 6, 8, 9, 10]
// searching in arrays
console.log(myArray3.indexOf(4)); // 3
console.log(myArray3.lastIndexOf(0)); // 4
console.log(myArray3.find(function (element) {
  return element > 10;
})); // undefined
console.log(myArray3.findIndex(function (element) {
  return element > 10;
})); // -1
console.log(myArray3.some(function (element) {
  return element > 10;
})); // false
console.log(myArray3.every(function (element) {
  return element > 10;
})); // false

// sorting arrays
myArray3.sort(function (a, b) {
  return a - b;
});
console.log(myArray3); // [1, 3, 4, 5, 15]
myArray3.sort(function (a, b) {
  return b - a;
});
console.log(myArray3); // [15, 5, 4, 3, 1]


// iterating over arrays
// how to use for loop to iterate over array
for (let i = 0; i < myArray3.length; i++) {
  console.log(`Element at index ${i}: ${myArray3[i]}`);
}

// using for...of loop
for (let element of myArray3) {
  console.log(`Element: ${element}`);
}

// using forEach method will provide element and index as well
// how it works ?
myArray3.forEach(function (element, index) {
  console.log(`Element at index ${index}: ${element}`);
});

// mapping arrays
let mappedArray = myArray3.map(function (element) {
  return element * 2;
});
console.log(mappedArray); // [2, 30, 6, 8, 10]

// filtering arrays
let filteredArray = myArray3.filter(function (element) {
  return element > 3;
});
console.log(filteredArray); // [15, 4, 5]

// reducing arrays
let sum = myArray3.reduce(function (accumulator, element) {
  return accumulator + element;
}, 0);
console.log(sum); // 28

// checking array type
console.log(Array.isArray(myArray3)); // true
console.log(typeof myArray3); // "object"

// multidimensional arrays
let multiArray = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(multiArray[0][0]); // 1
console.log(multiArray[1][2]); // 6
console.log(multiArray[2][1]); // 8
// end of arrays in javascript

