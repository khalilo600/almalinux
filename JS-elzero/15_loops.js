// loops
// Loops are used to execute a block of code multiple times
// based on a specified condition.

// Examples of Loops in JavaScript:

// 1. For Loop
for (let i = 0; i < 5; i++) {
  console.log("For Loop iteration:", i);
}

// 2. While Loop
let j = 0;
while (j < 5) {
  console.log("While Loop iteration:", j);
  j++;
}

// 3. Do-While Loop
let k = 0;
do {
  console.log("Do-While Loop iteration:", k);
  k++;
} while (k < 5);

// Explanation:
// The for loop initializes a variable, checks a condition,
// and increments the variable in each iteration.
// The while loop continues to execute as long as the condition is true.
// The do-while loop executes the code block once before checking the condition.

// Loops are essential for tasks that require repetition,
// such as iterating over arrays, processing data, or performing actions multiple times.

// Example: Iterating over an array using a for loop
let myArray = [10, 20, 30, 40, 50];
for (let index = 0; index < myArray.length; index++) {
  console.log("Array element at index", index, "is", myArray[index]);
}

// Example: Using a while loop to sum numbers from 1 to 5
let sum = 0;
let num = 1;
while (num <= 5) {
  sum += num;
  num++;
}
console.log("Sum of numbers from 1 to 5 is:", sum);

// Example: Using a do-while loop to prompt user input (conceptual example)
// let userInput;
// do {
//   userInput = prompt("Enter a number greater than 10:");
// } while (userInput <= 10);
// console.log("You entered:", userInput);

// By mastering loops, you can efficiently handle repetitive tasks
// and manage data in your JavaScript programs.

// Example: Nested loops
for (let m = 1; m <= 3; m++) {
  for (let n = 1; n <= 2; n++) {
    console.log(`Outer loop iteration: ${m}, Inner loop iteration: ${n}`);
  }
}

// Explanation:
// Nested loops are loops within loops.
// The inner loop completes all its iterations
// for each iteration of the outer loop.
// This is useful for working with multi-dimensional data structures,
// such as matrices or grids.

// Example: Using loops to create a multiplication table
for (let p = 1; p <= 5; p++) {
  let row = "";
  for (let q = 1; q <= 5; q++) {
    row += (p * q) + "\t";
  }
  console.log(row);
}

// Explanation:
// This example demonstrates how to use nested loops
// to generate a multiplication table.
// The outer loop iterates through the rows,
// while the inner loop iterates through the columns,
// multiplying the row and column indices to produce the table values.

// Loops are powerful tools in programming
// that allow you to automate repetitive tasks
// and efficiently process data structures.
// By mastering loops, you can enhance your coding skills
// and create more dynamic and responsive applications.

// Example: Using break and continue statements in loops
for (let r = 1; r <= 10; r++) {
  if (r === 5) {
    console.log("Skipping number 5");
    continue; // Skip the rest of the loop when r is 5
  }
  if (r === 8) {
    console.log("Breaking the loop at number 8");
    break; // Exit the loop when r is 8
  }
  console.log("Current number:", r);
}

// Explanation:
// The continue statement skips the current iteration
// and moves to the next iteration of the loop.
// The break statement exits the loop entirely.
// These statements are useful for controlling the flow of loops
// based on specific conditions.
// By using break and continue effectively,
// you can create more complex and efficient looping structures
// in your JavaScript programs.
// Example: Using for...of loop to iterate over an array
let fruits = ["Apple", "Banana", "Cherry"];
for (let fruit of fruits) {
  console.log("Fruit:", fruit);
}
// Explanation:
// The for...of loop provides a simpler syntax
// for iterating over iterable objects like arrays.
// It directly accesses each element in the array
// without needing to manage an index variable.
// This makes the code cleaner and easier to read.
// By mastering different types of loops,
// you can choose the most appropriate one
// for your specific programming needs.

// Example: Using for...in loop to iterate over object properties
let person = {
  name: "John",
  age: 30,
  city: "New York"
};
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// Explanation:
// The for...in loop is used to iterate over the enumerable properties
// of an object. It retrieves each key in the object,
// allowing you to access the corresponding values.
// This is particularly useful for working with objects
// and their properties in JavaScript.
// By mastering for...in loops,
// you can effectively manipulate and access object data
// in your applications.

// Overall, loops are fundamental constructs in programming
// that enable repetitive execution of code blocks.
// Understanding and utilizing various loop types
// will significantly enhance your coding capabilities
// and allow you to build more complex and efficient applications.
// Example: Using labeled statements with loops
outerLoop: for (let s = 1; s <= 3; s++) {
  innerLoop: for (let t = 1; t <= 3; t++) {
    if (s === 2 && t === 2) {
      console.log("Breaking out of both loops at s=2, t=2");
      break outerLoop; // Exit both loops
    }
    console.log(`s: ${s}, t: ${t}`);
  }
}
// Explanation:
// Labeled statements allow you to name loops,
// enabling you to break out of or continue specific loops
// when dealing with nested structures.
// In this example, when the condition is met,
// the break statement exits the outer loop entirely.
// This technique is useful for managing complex loop scenarios
// where multiple levels of iteration are involved.
// By mastering labeled statements with loops,
// you can gain finer control over loop execution in your code.
// Example: Using Array.prototype.forEach() method
let colors = ["Red", "Green", "Blue"];
colors.forEach(function(color, index) {
  console.log(`Color at index ${index}: ${color}`);
});
// Explanation:
// The forEach() method executes a provided function
// once for each array element.
// It provides access to both the element and its index,
// making it a convenient way to iterate over arrays.
// This method enhances code readability
// and reduces the need for manual index management.
// By mastering the forEach() method,
// you can efficiently work with arrays in your JavaScript programs.
// Example: Using Array.prototype.map() method
let numbers = [1, 2, 3, 4, 5];
let squaredNumbers = numbers.map(function(number) {
  return number * number;
});
console.log("Squared Numbers:", squaredNumbers);
// Explanation:
// The map() method creates a new array
// populated with the results of calling a provided function
// on every element in the calling array.
// It is useful for transforming data
// without modifying the original array.
// By mastering the map() method,
// you can perform array transformations
// in a clean and efficient manner in your JavaScript applications.
// Example: Using Array.prototype.filter() method
let mixedNumbers = [10, 15, 20, 25, 30];
let filteredNumbers = mixedNumbers.filter(function(number) {
  return number > 20;
});
console.log("Filtered Numbers (greater than 20):", filteredNumbers);
// Explanation:
// The filter() method creates a new array
// with all elements that pass the test implemented by the provided function.
// It is useful for extracting specific data from an array
// based on defined criteria.
// By mastering the filter() method,
// you can efficiently manage and manipulate array data
// in your JavaScript programs.
// Example: Using Array.prototype.reduce() method
let values = [1, 2, 3, 4, 5];
let total = values.reduce(function(accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log("Total Sum:", total);
// Explanation:
// The reduce() method executes a reducer function
// on each element of the array, resulting in a single output value.
// It is useful for aggregating data, such as summing numbers
// or combining values into a single result.
// By mastering the reduce() method,
// you can perform complex data manipulations
// in your JavaScript applications.
// Example: Using Array.prototype.find() and Array.prototype.findIndex() methods
let myArray3 = [1, 3, 4, 5, 15];
console.log(myArray3.find(function (element) {
  return element === 5;
})); // 5
console.log(myArray3.findIndex(function (element) {
  return element === 5;
})); // 3
// Explanation:
// The find() method returns the value of the first element
// in the array that satisfies the provided testing function.
// The findIndex() method returns the index of the first element
// that satisfies the testing function.
// These methods are useful for searching arrays
// based on specific conditions.
// By mastering find() and findIndex(),
// you can efficiently locate elements within arrays
// in your JavaScript programs.

// Example: Using Array.prototype.some() and Array.prototype.every() methods
let hasLargeNumber = myArray3.some(function (element) {
  return element > 10;
});
console.log("Array has element greater than 10:", hasLargeNumber); // true

let allPositive = myArray3.every(function (element) {
  return element > 0;
});
console.log("All elements are positive:", allPositive); // false
//
// Explanation:
// The some() method tests whether at least one element
// in the array passes the test implemented by the provided function.
// The every() method tests whether all elements
// in the array pass the test implemented by the provided function.
// These methods are useful for validating conditions
// across array elements.
// By mastering some() and every(),
// you can perform efficient checks on array data
// in your JavaScript applications.

// Example: Using Array.prototype.sort() method
myArray3.sort(function (a, b) {
  return a - b;
});
console.log("Sorted Array (Ascending):", myArray3); // [1, 3, 4, 5, 15]

myArray3.sort(function (a, b) {
  return b - a;
});
console.log("Sorted Array (Descending):", myArray3); // [15, 5, 4, 3, 1]
// Explanation:
// The sort() method sorts the elements of an array
// in place and returns the sorted array.
// By providing a compare function,
// you can define the sort order (ascending or descending).
// This method is essential for organizing data
// in a meaningful way.
// By mastering the sort() method,
// you can effectively manage and present array data
// in your JavaScript programs.
// Example: Using Array.prototype.fill() method
myArray3.fill(0);
console.log("Array after fill with 0:", myArray3); // [0, 0, 0, 0, 0]

myArray3 = [1, 15, 3, 4, 5]; // reset array
myArray3.fill(0, 1, 3);
console.log("Array after fill with 0 from index 1 to 3:", myArray3); // [1, 0, 0, 4, 5]

myArray3 = [1, 15, 3, 4, 5]; // reset array
myArray3.fill(0, -2);
console.log("Array after fill with 0 from index -2 to end:", myArray3); // [1, 15, 3, 0, 0]
// Explanation:
// The fill() method changes all elements in an array
// to a static value, from a start index (default 0)
// to an end index (default array.length).
// It is useful for initializing or resetting arrays.
// By mastering the fill() method,
// you can efficiently manipulate array contents
// in your JavaScript applications.
// Example: Using Array.prototype.concat() method
myArray3 = [1, 15, 3, 4, 5]; // reset array
let newArray = myArray3.concat([6, 7, 8]);
console.log("Concatenated Array:", newArray); // [1, 15, 3, 4, 5, 6, 7, 8]
// Explanation:
// The concat() method is used to merge two or more arrays.
// It does not change the existing arrays but returns a new array.
// This method is useful for combining data from multiple sources.
// By mastering the concat() method,
// you can effectively manage and combine array data
// in your JavaScript programs.
// Example: Using Array.prototype.includes() method
myArray3 = [1, 15, 3, 4, 5]; // reset array
let includesThree = myArray3.includes(3);
console.log("Array includes 3:", includesThree); // true
let includesTen = myArray3.includes(10);
console.log("Array includes 10:", includesTen); // false
// Explanation:
// The includes() method determines whether an array
// includes a certain value among its entries,
// returning true or false as appropriate.
// This method is useful for checking the presence of elements
// in an array.
// By mastering the includes() method,
// you can efficiently verify array contents
// in your JavaScript applications.
// Example: Using Array.prototype.reverse() method
myArray3 = [1, 15, 3, 4, 5]; // reset array
myArray3.reverse();
console.log("Reversed Array:", myArray3); // [5, 4, 3, 15, 1]
// Explanation:
// The reverse() method reverses an array in place.
// The first array element becomes the last,
// and the last becomes the first.
// This method is useful for changing the order of elements
// in an array.
// By mastering the reverse() method,
// you can manipulate array order
// in your JavaScript programs.
// Example: Using Array.prototype.toString() and Array.prototype.join() methods
myArray3 = [1, 15, 3, 4, 5]; // reset array
let arrayAsString = myArray3.toString();
console.log("Array as String:", arrayAsString); // "1,15,3,4,5"

let joinedArray = myArray3.join(" - ");
console.log("Joined Array with ' - ':", joinedArray); // "1 - 15 - 3 - 4 - 5"
// Explanation:
// The toString() method returns a string representing the array and its elements.
// The join() method joins all elements of an array into a string,
// separated by a specified separator.
// These methods are useful for converting arrays to string formats
// for display or processing.
// By mastering toString() and join(),
// you can effectively handle array-to-string conversions
// in your JavaScript applications.
// Example: Adding and removing elements using push(), pop(), unshift(), and shift() methods
myArray3 = [1, 15, 3, 4, 5]; // reset array
myArray3.push(6, 7);
console.log("Array after push:", myArray3); // [1, 15, 3, 4, 5, 6, 7]

myArray3.pop();
console.log("Array after pop:", myArray3); // [1, 15, 3, 4, 5, 6]

myArray3.unshift(-1, 0);
console.log("Array after unshift:", myArray3); // [-1, 0, 1, 15, 3, 4, 5, 6]

myArray3.shift();
console.log("Array after shift:", myArray3); // [0, 1, 15, 3, 4, 5, 6]
// Explanation:
// The push() method adds one or more elements to the end of an array.
// The pop() method removes the last element from an array.
// The unshift() method adds one or more elements to the beginning of an array.
// The shift() method removes the first element from an array.
// These methods are essential for managing array contents dynamically.
// By mastering push(), pop(), unshift(), and shift(),
// you can effectively add and remove elements
// in your JavaScript applications.
// Example: Accessing and modifying array elements
myArray3 = [1, 15, 3, 4, 5]; // reset array
let lastElement = myArray3[myArray3.length - 1];
console.log("Last Element:", lastElement); // 5

myArray3[1] = 20; // modify element at index 1
console.log("Array after modification:", myArray3); // [1, 20, 3, 4, 5]
// Explanation:
// You can access array elements using their index.
// Array indices start at 0, so the first element is at index 0.
// You can also modify elements by assigning a new value
// to a specific index.
// By mastering array indexing,
// you can effectively access and manipulate array data
// in your JavaScript programs.
// Example: Using splice() and slice() methods
myArray3 = [1, 20, 3, 4, 5]; // reset array
myArray3.splice(1, 1); // remove 1 element at index 1
console.log("Array after splice (remove):", myArray3); // [1, 3, 4, 5]

myArray3.splice(1, 0, 15); // add 15 at index 1
console.log("Array after splice (add):", myArray3); // [1, 15, 3, 4, 5]

let subArray = myArray3.slice(1, 4); // get elements from index 1 to 3
console.log("Sub-array using slice:", subArray); // [15, 3, 4]
// Explanation:
// The splice() method changes the contents of an array
// by removing or replacing existing elements and/or adding new elements.
// The slice() method returns a shallow copy of a portion of an array
// into a new array object selected from start to end (end not included).
// By mastering splice() and slice(),
// you can effectively modify and extract array data
// in your JavaScript applications.
// Example: Array properties and methods
myArray3 = [1, 15, 3, 4, 5]; // reset array
console.log("Array Length:", myArray3.length); // 5
console.log("Array toString():", myArray3.toString()); // "1,15,3,4,5"
console.log("Array join():", myArray3.join(" - ")); // "1 - 15 - 3 - 4 - 5"
console.log("Array includes(3):", myArray3.includes(3)); // true
myArray3.reverse();
console.log("Array after reverse():", myArray3); // [5, 4, 3, 15, 1]
myArray3.sort(function (a, b) {
  return a - b;
});
console.log("Array after sort (ascending):", myArray3); // [1, 3, 4, 5, 15]
// Explanation:
// Arrays have various properties and methods
// that allow you to manipulate and retrieve information about them.
// The length property gives the number of elements in the array.
// Methods like toString(), join(), includes(), reverse(), and sort()
// provide powerful ways to work with array data.
// By mastering these properties and methods,
// you can effectively utilize arrays
// in your JavaScript programs.
// Overall, arrays are versatile data structures
// that allow you to store and manipulate collections of data.
// By mastering array methods and properties,
// you can efficiently handle data in your JavaScript applications.
// Example: Combining arrays using concat()
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let combinedArray = array1.concat(array2);
console.log("Combined Array using concat():", combinedArray); // [1, 2, 3, 4, 5, 6]
// Explanation:
// The concat() method is used to merge two or more arrays.
// It does not change the existing arrays but returns a new array.
// This method is useful for combining data from multiple sources.
// By mastering the concat() method,
// you can effectively manage and combine array data
// in your JavaScript programs.
// Example: Finding elements using find() and findIndex()
myArray3 = [1, 15, 3, 4, 5];
let foundElement = myArray3.find(function (element) {
  return element === 5;
});
console.log("Found Element using find():", foundElement); // 5

let foundIndex = myArray3.findIndex(function (element) {
  return element === 5;
});
console.log("Found Index using findIndex():", foundIndex); // 3
// Explanation:
// The find() method returns the value of the first element
// in the array that satisfies the provided testing function.
// The findIndex() method returns the index of the first element
// that satisfies the testing function.
// These methods are useful for searching arrays
// based on specific conditions.
// By mastering find() and findIndex(),
// you can efficiently locate elements within arrays
// in your JavaScript programs.
// Example: Searching arrays using indexOf() and lastIndexOf()
myArray3 = [1, 20, 3, 4, 5, 20];
let firstIndex = myArray3.indexOf(20);
console.log("First Index of 20 using indexOf():", firstIndex); // 1

let lastIndex = myArray3.lastIndexOf(20);
console.log("Last Index of 20 using lastIndexOf():", lastIndex); // 5
// Explanation:
// The indexOf() method returns the first index at which
// a given element can be found in the array,
// or -1 if it is not present.
// The lastIndexOf() method returns the last index at which
// a given element can be found in the array,
// or -1 if it is not present.
// These methods are useful for locating elements
// within an array.
// By mastering indexOf() and lastIndexOf(),
// you can effectively search for elements
// in your JavaScript applications.
// Example: Adding and removing elements using push(), pop(), unshift(), and shift()
myArray3 = [1, 20, 3, 4, 5]; // reset array
myArray3.push(6, 7); // add elements to end
console.log(myArray3); // [1, 20, 3, 4, 5, 6, 7]

myArray3.pop(); // remove last element
console.log(myArray3); // [1, 20, 3, 4, 5, 6]

myArray3.unshift(-1, 0); // add elements to start
console.log(myArray3); // [-1, 0, 1, 20, 3, 4, 5, 6]

myArray3.shift(); // remove first element
console.log(myArray3); // [0, 1, 20, 3, 4, 5, 6]
// Explanation:
// The push() method adds one or more elements to the end of an array.
// The pop() method removes the last element from an array.
// The unshift() method adds one or more elements to the beginning of an array.
// The shift() method removes the first element from an array.
// These methods are essential for managing array contents dynamically.
// By mastering push(), pop(), unshift(), and shift(),
// you can effectively add and remove elements
// in your JavaScript applications.
// Example: Accessing and modifying array elements

//  Loop Control - Break, Continue, Label
let sampleArray = [10, 20, 30, 40, 50];

// Using 'break' to exit a loop early
for (let i = 0; i < sampleArray.length; i++) {
  if (sampleArray[i] === 30) {
    console.log("Breaking the loop at value:", sampleArray[i]);
    break; // Exit the loop when value is 30
  }
  console.log("Current value:", sampleArray[i]);
}

// Using 'continue' to skip an iteration
for (let i = 0; i < sampleArray.length; i++) {
  if (sampleArray[i] === 30) {
    console.log("Skipping value:", sampleArray[i]);
    continue; // Skip the rest of the loop when value is 30
  }
  console.log("Current value:", sampleArray[i]);
}

// Using labeled statements to break out of nested loops
outerLoop: for (let i = 1; i <= 3; i++) {
  innerLoop: for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      console.log("Breaking out of both loops at i=2, j=2");
      break outerLoop; // Exit both loops
    }
    console.log(`i: ${i}, j: ${j}`);
  }
}
// Explanation:
// The 'break' statement exits the loop entirely when a specified condition is met.
// The 'continue' statement skips the current iteration and moves to the next one.
// Labeled statements allow you to name loops, enabling you to break out of or continue specific loops in nested structures.
// By mastering these loop control techniques, you can effectively manage the flow of your loops in JavaScript programs..
