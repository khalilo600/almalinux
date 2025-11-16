// This script demonstrates working with objects as dictionaries.

const myDict = {
  name: "Alice",
  age: 30
};

console.log(`Name: ${myDict.name}`);

myDict.city = "New York";
console.log(`Updated dictionary:`, myDict);

for (const key in myDict) {
  console.log(`${key}: ${myDict[key]}`);
}