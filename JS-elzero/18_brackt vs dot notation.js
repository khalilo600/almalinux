// Dot Notation vs Bracket Notation.
// dot notation is more common and easier to read, used when property names are valid identifiers.
// bracket notation is useful when property names have special characters or spaces
// Object literal
let user = {
  name: "Osama",
  age: 39,
    country: "Egypt",
    "full-details": function () {
        return `My Name Is ${this.name}, My Age Is ${this.age}, I Live In ${this.country}`;
    },
};

console.log(user.name); // Osama
console.log(user["age"]); // 39
console.log(user["full-details"]()); // My Name Is Osama, My Age Is 39, I Live In Egypt

// Adding new property using dot notation
user.job = "Developer";
console.log(user.job); // Developer

// Adding new property using bracket notation
user["hobby"] = "Photography";
console.log(user["hobby"]); // Photography

// Modifying existing property using dot notation
user.age = 40;
console.log(user.age); // 40

// Modifying existing property using bracket notation
user["name"] = "Ahmed";
console.log(user["name"]); // Ahmed

// Deleting property using dot notation
delete user.country;
console.log(user.country); // undefined

// Deleting property using bracket notation
delete user["hobby"];
console.log(user["hobby"]); // undefined

// Looping through object properties
for (let key in user) {
    console.log(`${key}: ${user[key]}`);
}
// Output:
// name: Ahmed
// age: 40
// full-details: function () { ... }
// job: Developer

// Accessing property with special characters using bracket notation
console.log(user["full-details"]()); // My Name Is Ahmed, My Age Is 40, I Live In undefined

// Nested objects access
let car = {
    brand: "Toyota",
    model: "Corolla",
    specifications: {
        color: "Red",
        year: 2020,
        engine: "1.8L",
    },
};

console.log(car.specifications.color); // Red
console.log(car["specifications"]["year"]); // 2020

// Object methods
let calculator = {
    add: function (a, b) {
        return a + b;
    },
    subtract: function (a, b) {
        return a - b;
    },
};

console.log(calculator.add(5, 3)); // 8
console.log(calculator["subtract"](10, 4)); // 6

// Nested Object with Bracket Notation
let library = {
    books: {
        "The Great Gatsby": {
            author: "F. Scott Fitzgerald",
            year: 1925,
        },
        "To Kill a Mockingbird": {
            author: "Harper Lee",
            year: 1960,
        },
    },
    movies: {
        "The Shawshank Redemption": {
            director: "Frank Darabont",
            year: 1994,
        },
        "Pulp Fiction": {
            director: "Quentin Tarantino",
            year: 1994,
        },
    },
};

console.log(library.books["The Great Gatsby"].author); // F. Scott Fitzgerald
console.log(library["movies"]["Pulp Fiction"].year); // 1994

// Dynamic Property Access
let property = "job";
console.log(user[property]); // Developer

property = "age";
console.log(user[property]); // 40
property = "full-details";
console.log(user[property]()); // My Name Is Ahmed, My Age Is 40, I Live In undefined
// Conclusion: Use dot notation for standard property names and bracket notation for special cases.
