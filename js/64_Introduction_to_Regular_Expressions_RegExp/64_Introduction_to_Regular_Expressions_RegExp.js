// This script provides an introduction to regular expressions in JavaScript.

const text = "The rain in Spain";
const pattern = /rain/;

if (pattern.test(text)) {
  console.log("Match found!");
} else {
  console.log("No match.");
}

const result = text.match(/in/g);
console.log("Matches:", result);