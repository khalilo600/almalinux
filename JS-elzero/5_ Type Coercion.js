//  Type Coercion is the automatic or implicit conversion of values from one data type to another
//  Examples of Type Coercion in JavaScript:
console.log(100 + 20); // 120
console.log(100 + "20"); // "10020"
console.log(100 - "20"); // 80
console.log(100 * "20"); // 2000
console.log(100 / "20"); // 5
console.log(100 + +"20"); // 120
console.log(100 + Number("20")); // 120
console.log(String(100) + 20); // "10020"
console.log(typeof String(100)); // "string"
console.log(typeof Number("20")); // "number"
console.log(!!"Hello"); // true
console.log(!!""); // false
console.log(!!100); // true
console.log(!!0); // false
console.log(!!null); // false
console.log(!!undefined); // false
console.log(!!{}); // true
console.log(!![]); // true
console.log(!!NaN); // false
console.log(Boolean("Hello")); // true
console.log(Boolean("")); // false
console.log(Boolean(100)); // true
console.log(Boolean(0)); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean({})); // true
console.log(Boolean([])); // true
console.log(Boolean(NaN)); // false
console.log([] + []); // ""
console.log([] + {}); // "[object Object]"
console.log({} + []); // 0
console.log({} + {}); // "[object Object][object Object]"
console.log([] == ![]); // true
console.log([] == false); // true
console.log({} == false);
// false Explanation: {} is converted to "[object Object]" which is not equal to false
console.log([] + null); // "null"
console.log([] + undefined);
// "undefined"
console.log({} + null); // "[object Object]null"
console.log({} + undefined); // "[object Object]undefined"
console.log(null + null); // 0
console.log(undefined + undefined); // NaN
console.log(null + undefined); // NaN
console.log(true + true); // 2
console.log(false + false); // 0
console.log(true + false); // 1
console.log(true + 1); // 2
console.log(false + 1); // 1
console.log(true + "1"); // "true1"
console.log(false + "1"); // "false1"
console.log("5" - 3); // 2
console.log("5" + 3); // "53"
console.log("5" * 3); // 15
console.log("5" / 3); // 1.6666666666666667
console.log("5" - "2"); // 3
console.log("5" + "2"); // "52"
console.log("5" * "2"); // 10
console.log("5" / "2"); // 2.5
console.log("10" - "4" - "3" - 2 + "5"); // "15"
console.log("10" + "4" + "3" + 2 + 5); // "104325"
console.log("10" * "4" * "3" * 2 * 5); // 1200
console.log("10" / "2" / "5"); // 1
console.log([] + 1 + 2); // "12"
console.log({} + 1 + 2); // 3
console.log([] + "1" + "2"); // "12"
console.log({} + "1" + "2"); // "12"
console.log([] - 1 + 2); // 1
console.log({} - 1 + 2); // NaN
console.log([] - "1" + "2"); // "12"
console.log({} - "1" + "2"); // "NaN2"
