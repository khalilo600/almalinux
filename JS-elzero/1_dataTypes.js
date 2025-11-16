let age =12;
let myName = "Elzero";
let isMarried = false;
let myFriends = ["Ahmed", "Sayed", "Ali"];
let myInfo = {
  name: "Elzero",
  age: 12,
  country: "Egypt"
};

console.log(typeof age); // number
console.log(typeof myName); // string
console.log(typeof isMarried); // boolean
console.log(typeof myFriends); // object (arrays are of type object in JavaScript)
console.log(typeof myInfo); // object
console.log(Array.isArray(myFriends)); // true (to check if myFriends is an array)
console.log(myInfo instanceof Object); // true (to check if myInfo is an object)
console.log(myFriends instanceof Array); // true (to check if myFriends is an array)
console.log(myInfo !== null && typeof myInfo === 'object'); // true (to ensure myInfo is an object and not null)
console.log(myFriends !== null && typeof myFriends === 'object' && Array.isArray(myFriends)); // true (to ensure myFriends is an array and not null)
console.log(Object.prototype.toString.call(myFriends) === '[object Array]'); // true (to check if myFriends is an array)
console.log(Object.prototype.toString.call(myInfo) === '[object Object]'); // true (to check if myInfo is an object)

