// Nullish Coalescing Operator And Logical Or
// The Nullish Coalescing Operator (??) is used to provide a default value
// when dealing with null or undefined values.
// The Logical OR Operator (||) is used to provide a default value
// when dealing with falsy values (like 0, "", false, null, undefined, NaN).

// Examples of Nullish Coalescing Operator (??) in JavaScript:

let userInput = null;
let defaultValue = "Default Value";
// Using Nullish Coalescing Operator with null value will return the default value.
let result1 = userInput ?? defaultValue;
console.log(result1); // Default Value

// Using Nullish Coalescing Operator with undefined value will return the default value.
userInput = undefined;
let result2 = userInput ?? defaultValue;
console.log(result2); // Default Value

userInput = "User Input";
let result3 = userInput ?? defaultValue;
console.log(result3); // User Input

// Examples of Logical OR Operator (||) in JavaScript:

let userScore = 0;
let minScore = 10;

let finalScore1 = userScore || minScore;
console.log(finalScore1); // 10

userScore = 15;
let finalScore2 = userScore || minScore;
console.log(finalScore2); // 15

userScore = null;
let finalScore3 = userScore || minScore;
console.log(finalScore3); // 10
// Explanation:
// The Nullish Coalescing Operator (??) only considers null and undefined
// as nullish values. If the left operand is null or undefined,
// it returns the right operand; otherwise, it returns the left operand.
// The Logical OR Operator (||) considers all falsy values. If the left operand is falsy,
// it returns the right operand; otherwise, it returns the left operand.

// It's important to choose the appropriate operator
// based on whether you want to handle only null/undefined
// or all falsy values in your code.
let userName = "";
let defaultName = "Guest";

let displayName1 = userName ?? defaultName;
console.log(displayName1); // ""

let displayName2 = userName || defaultName;
console.log(displayName2); // Guest
userName = null;

let displayName3 = userName ?? defaultName;
console.log(displayName3); // Guest

let displayName4 = userName || defaultName;
console.log(displayName4); // Guest

userName = "Alice";

let displayName5 = userName ?? defaultName;
console.log(displayName5); // Alice

let displayName6 = userName || defaultName;
console.log(displayName6); // Alice
// These examples demonstrate how the Nullish Coalescing Operator (??)
// and Logical OR Operator (||) behave differently
// when handling various values in JavaScript.


