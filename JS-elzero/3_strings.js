// strings in JavaScript
let greeting = "Hello, World!";
let singleQuoteString = 'This is a string with single quotes.';
let backtickString = `This is a string with backticks.`;

console.log(greeting.length); // 13 (length of the string)
console.log(greeting.toUpperCase()); // "HELLO, WORLD!" (convert to uppercase)
console.log(greeting.toLowerCase()); // "hello, world!" (convert to lowercase)
console.log(greeting.indexOf("World")); // 7 (index of substring "World")
console.log(greeting.slice(0, 5)); // "Hello" (extract substring from index 0 to 5)
console.log(greeting.replace("World", "JavaScript")); // "Hello, JavaScript!" (replace substring)
console.log(greeting.split(", ")); // ["Hello", "World!"] (split string into array)
console.log(`Template literal example: ${greeting}`); // Template literal example: Hello, World! (using template literals)
console.log(singleQuoteString); // This is a string with single quotes.
console.log(backtickString); // This is a string with backticks.
console.log(typeof greeting); // string
console.log(greeting instanceof String); // false (greeting is a primitive string, not a String object)
console.log(Object.prototype.toString.call(greeting) === '[object String]'); // true (to check if greeting is a string)
console.log(greeting !== null && typeof greeting === 'string'); // true (to ensure greeting is a string and not null)
console.log(greeting.charAt(0)); // "H" (character at index 0)
console.log(greeting.includes("Hello")); // true (check if substring "Hello" is present)
console.log(greeting.startsWith("Hello")); // true (check if string starts with "Hello")
console.log(greeting.endsWith("!")); // true (check if string ends with "!")
console.log(greeting.trim()); // "Hello, World!" (remove whitespace from both ends)
console.log(greeting.repeat(2)); // "Hello, World!Hello, World!" (repeat the string twice)
console.log(greeting.padStart(20, '*')); // "*******Hello, World!" (pad the start of the string)
console.log(greeting.padEnd(20, '*')); // "Hello, World!*******" (pad the end of the string)
console.log(greeting.concat(" How are you?")); // "Hello, World! How are you?" (concatenate strings)
console.log(greeting.match(/o/g)); // ["o", "o"] (match all occurrences of "o")
console.log(greeting.normalize()); // "Hello, World!" (normalize the string)
console.log(greeting.localeCompare("Hello, World!")); // 0 (compare strings)
console.log(greeting.codePointAt(0)); // 72 (Unicode code point of character at index 0)
console.log(String.fromCharCode(72, 101, 108, 108, 111)); // "Hello" (create string from char codes)
// slicing with negative indices
console.log(greeting.slice(-6, -1)); // "World" (extract substring using negative indices)
// substring method
console.log(greeting.substring(0, 5)); // "Hello" (extract substring from index 0 to 5)
// substr method (deprecated but still works)
console.log(greeting.substr(7, 5)); // "World" (extract substring starting at index 7 with length 5)
// escape characters
let stringWithQuotes = "He said, \"Hello!\"";
console.log(stringWithQuotes); // He said, "Hello!"
let stringWithNewLine = "Hello,\nWorld!";
console.log(stringWithNewLine);
// Hello,
// World!
let stringWithTab = "Hello,\tWorld!";
console.log(stringWithTab);
// Hello,   World!
let stringWithBackslash = "C:\\Users\\John\\Documents";
console.log(stringWithBackslash);
// C:\Users\John\Documents
// raw string (using String.raw)
let rawString = String.raw`C:\Users\John\Documents`;
console.log(rawString);
// C:\Users\John\Documents
// string interpolation
let name = "Alice";
let age = 25;
let interpolatedString = `My name is ${name} and I am ${age} years old.`;
console.log(interpolatedString); // My name is Alice and I am 25 years old.
// multi-line string using backticks
let multiLineString = `This is a string
that spans multiple
lines.`;
console.log(multiLineString);
// This is a string
// that spans multiple
// lines.
// converting other data types to string

let num = 100;
let bool = true;
let arr = [1, 2, 3];
let obj = { key: "value" };

console.log(String(num)); // "100"
console.log(String(bool)); // "true"
console.log(String(arr)); // "1,2,3"
console.log(String(obj)); // "[object Object]"
console.log(num.toString()); // "100"
console.log(bool.toString()); // "true"
console.log(arr.toString()); // "1,2,3"
console.log(obj.toString()); // "[object Object]"
console.log(typeof String(num)); // string
console.log(typeof num.toString()); // string
console.log(String(null)); // "null"
console.log(String(undefined)); // "undefined"
console.log(typeof String(null)); // string
console.log(typeof String(undefined)); // string
// checking empty string
let emptyString = "";
console.log(emptyString.length === 0); // true
console.log(emptyString.trim().length === 0); // true
// checking non-empty string
let nonEmptyString = "Hello";
console.log(nonEmptyString.length > 0); // true
console.log(nonEmptyString.trim().length > 0); // true
// string comparison
let stringA = "apple";
let stringB = "banana";

console.log(stringA === stringB); // false
console.log(stringA !== stringB); // true
console.log(stringA < stringB); // true
console.log(stringA > stringB); // false
console.log(stringA <= "apple"); // true
console.log(stringB >= "banana"); // true
console.log(stringA.localeCompare(stringB)); // negative number (stringA comes before stringB)
// console.log(stringB.localeCompare(stringA)); // positive number (stringB comes after stringA)
// advanced string methods
let sampleString = "  JavaScript is awesome!  ";

console.log(sampleString.trim().toLowerCase().includes("javascript")); // true
console.log(sampleString.replace("awesome", "fantastic").toUpperCase()); // "  JAVASCRIPT IS FANTASTIC!  "
console.log(sampleString.split(" ").filter(word => word.length > 0)); // ["JavaScript", "is", "awesome!"]
console.log(sampleString.slice(2, -2).repeat(2)); // "JavaScript is awesome!JavaScript is awesome!"
console.log([...sampleString].reverse().join('')); // "  !emosewa si tpircSavaJ  "
console.log(sampleString.match(/\w+/g)); // ["JavaScript", "is", "awesome"]
console.log(sampleString.normalize().charAt(2)); // "J"
console.log(sampleString.codePointAt(2)); // 74 (Unicode code point of 'J')
console.log(String.fromCodePoint(74, 97, 118, 97)); // "Java" (create string from code points)
console.log(Object.prototype.toString.call(sampleString) === '[object String]'); // true
console.log(sampleString !== null && typeof sampleString === 'string'); // true
// (to ensure sampleString is a string and not null)
console.log(sampleString.endsWith("!  ")); // true (check if string ends with "!  ")
console.log(sampleString.startsWith("  Java")); // true (check if string starts with "  Java")
console.log(sampleString.charCodeAt(2)); // 74 (Unicode of character at index 2)
console.log(sampleString.substr(2, 10)); // "JavaScript" (extract substring starting at index 2 with length 10)
console.log(sampleString.substring(2, 12)); // "JavaScript" (extract substring from index 2 to 12)
console.log(sampleString.padStart(30, '-')); // "--------  JavaScript is awesome!  " (pad the start of the string)
console.log(sampleString.padEnd(30, '-')); // "  JavaScript is awesome!  --------" (pad the end of the string)
console.log(sampleString.match(/is/g)); // ["is"] (match all occurrences of "is")
console.log(sampleString.replace(/ /g, '_')); // "__JavaScript_is_awesome!__" (replace all spaces with underscores)
console.log(sampleString.repeat(2)); // "  JavaScript is awesome!  JavaScript is awesome!" (repeat the string twice)
console.log(sampleString.split(' ').map(word => word.toUpperCase())); // ["", "JAVASCRIPT", "IS", "AWESOME!", ""] (split and convert each word to uppercase)
console.log(sampleString.normalize('NFD')); // "  JavaScript is awesome!  " (normalize the string using NFD)
console.log(typeof sampleString); // string
console.log(sampleString instanceof String); // false (sampleString is a primitive string, not a String object)
console.log(sampleString.trim().length); // 21 (length after trimming whitespace)
console.log(sampleString.indexOf("is")); // 15 (index of substring "is")
console.log(sampleString.lastIndexOf("a")); // 10 (last index of substring "a")
console.log(sampleString.slice(-10, -2)); // "awesome!" (extract substring using negative indices)
console.log(`Using template literals: ${sampleString.trim()}`); // Using template literals: JavaScript is awesome! (using template literals)
console.log(sampleString.charAt(5)); // "S" (character at index 5)
console.log(sampleString.includes("Java")); // true (check if substring "Java" is present)
console.log(sampleString.normalize().codePointAt(2)); // 74 (Unicode code point of character at index 2)
console.log(sampleString.repeat(3)); // "  JavaScript is awesome!    JavaScript is awesome!    JavaScript is awesome!  " (repeat the string three times)
console.log(String.fromCharCode(74, 97, 118, 97, 83, 99, 114, 105, 112, 116)); // "JavaScript" (create string from char codes)
console.log(Object.prototype.toString.call(sampleString) === '[object String]'); // true (to check if sampleString is a string)
console.log(sampleString !== null && typeof sampleString === 'string'); // true (to ensure sampleString is a string and not null)
console.log(sampleString.trim().startsWith("JavaScript")); // true (check if trimmed string starts with "JavaScript")
console.log(sampleString.trim().endsWith("awesome!")); // true (check if trimmed string ends with "awesome!")
console.log(sampleString.trim().charAt(0)); // "J" (character at index 0 of trimmed string)
console.log(sampleString.trim().includes("is")); // true (check if trimmed string contains "is")
console.log(sampleString.trim().length); // 21 (length of trimmed string)
console.log(sampleString.trim().repeat(2)); // "JavaScript is awesome!JavaScript is awesome!" (repeat trimmed string twice)
console.log(sampleString.trim().padStart(30, '*')); // "**********JavaScript is awesome!" (pad the start of trimmed string)
console.log(sampleString.trim().padEnd(30, '*')); // "JavaScript is awesome!**********" (pad the end of trimmed string)
console.log(sampleString.trim().concat(" Let's code!")); // "JavaScript is awesome! Let's code!" (concatenate to trimmed string)
// console.log(sampleString.trim().split(' ').filter(word => word.length > 0)); // ["
// JavaScript", "is", "awesome!"] (split and filter trimmed string)

