// objects in JavaScript

// object literal
let user = {
  name: "Osama",
  age: 39,
  country: "Egypt",
  fullDetails: function () {
    return `My Name Is ${this.name}, My Age Is ${this.age}, I Live In ${this.country}`;
  },
};

// accessing object properties
console.log(user.name); // Osama
console.log(user["age"]); // 39
console.log(user.fullDetails()); // My Name Is Osama, My Age Is 39, I Live In Egypt

// adding new property
user.job = "Developer";
console.log(user.job); // Developer

// modifying existing property
user.age = 40;
console.log(user.age); // 40

// deleting property
delete user.country;
console.log(user.country); // undefined

// looping through object properties
for (let key in user) {
  console.log(`${key}: ${user[key]}`);
}
// Output:
// name: Osama
// age: 40
// fullDetails: function () { ... }
// job: Developer

// nested objects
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

// object methods
let calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
};

console.log(calculator.add(5, 3)); // 8
console.log(calculator.subtract(10, 4)); // 6

// this keyword
let person = {
  firstName: "John",
  lastName: "Doe",
  getFullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },
};

console.log(person.getFullName()); // John Doe

// constructor function
function Person(firstName, lastName, age) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.getDetails = function () {
    return `${this.firstName} ${this.lastName}, Age: ${this.age}`;
  };
}

let person1 = new Person("Jane", "Smith", 28);
console.log(person1.getDetails()); // Jane Smith, Age: 28

let person2 = new Person("Mike", "Johnson", 35);
console.log(person2.getDetails()); // Mike Johnson, Age: 35

// object prototype
Person.prototype.nationality = "American";
console.log(person1.nationality); // American
console.log(person2.nationality); // American

// modifying prototype method
Person.prototype.getDetails = function () {
  return `${this.firstName} ${this.lastName}, Age: ${this.age}, Nationality: ${this.nationality}`;
};

console.log(person1.getDetails()); // Jane Smith, Age: 28, Nationality: American
console.log(person2.getDetails()); // Mike Johnson, Age: 35, Nationality: American

// object inheritance
function Employee(firstName, lastName, age, jobTitle) {
  Person.call(this, firstName, lastName, age);
  this.jobTitle = jobTitle;
}

Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;

Employee.prototype.getEmployeeDetails = function () {
  return `${this.getDetails()}, Job Title: ${this.jobTitle}`;
};

let employee1 = new Employee("Sara", "Connor", 30, "Engineer");
console.log(employee1.getEmployeeDetails()); // Sara Connor, Age: 30, Nationality: American, Job Title: Engineer

let employee2 = new Employee("Tom", "Hanks", 45, "Manager");
console.log(employee2.getEmployeeDetails()); // Tom Hanks, Age: 45, Nationality: American, Job Title: Manager

// Object Methods: Object.keys, Object.values, Object.entries
console.log(Object.keys(user)); // ['name', 'age', 'fullDetails', 'job']
console.log(Object.values(user)); // ['Osama', 40, function () { ... }, 'Developer']
console.log(Object.entries(user)); // [['name', 'Osama'], ['age', 40], ['fullDetails', function () { ... }], ['job', 'Developer']]

// Merging Objects using Object.assign
let address = {
  city: "Cairo",
  country: "Egypt",
};

let userWithAddress = Object.assign({}, user, address);
console.log(userWithAddress); // { name: 'Osama', age: 40, fullDetails: [Function: fullDetails], job: 'Developer', city: 'Cairo', country: 'Egypt' }

// Object.freeze and Object.seal
Object.freeze(user);
user.name = "Changed"; // This will not change the name
console.log(user.name); // Osama

Object.seal(car);
car.model = "Camry"; // This will change the model
console.log(car.model); // Camry
delete car.brand; // This will not delete the brand
console.log(car.brand); // Toyota

// Function with Named Parameters using Object Destructuring
function createUser({ name, age, email }) {
  return `Name: ${name}, Age: ${age}, Email: ${email}`;
}

// Function with Named Parameters using Object Destructuring
function createUser({ name, age, email }) {
  return `Name: ${name}, Age: ${age}, Email: ${email}`;
}

const newUser = createUser({ name: "Alice", age: 25, email: "alice@example.com" });
console.log(newUser); // Output: Name: Alice, Age: 25, Email:
// alice@example.com

// Create Object With New Keyword
function User(name, age, email) {
  this.name = name;
  this.age = age;
  this.email = email;
}

const user1 = new User("Bob", 30, "bob@example.com");
console.log(user1); // Output: User { name: 'Bob', age: 30, email: '

// Create Object With Create Method
/**
 * Represents a Person with name and age properties.
 */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  /**
   * A static factory method to create a new Person instance.
   * @param {string} name - The name of the person.
   * @param {number} age - The age of the person.
   * @returns {Person} A new Person object.
   */
  static create(name, age) {
    if (age < 0) {
      console.error("Age cannot be negative.");
      return null; // Or throw an error
    }
    return new Person(name, age);
  }

  // A regular instance method
  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

// Usage:
const personA = Person.create("Alice", 30);
console.log(personA.greet()); // Output: Hello, my name is Alice and I am 30 years old.

const invalidPerson = Person.create("Bob", -5); // Output: Age cannot be negative.
console.log(invalidPerson); // Output: null


//  Create Object With Assign Method
const target = { a: 1, b: 2 };
const source = { b: 4, c: 5 };

const returnedTarget = Object.assign(target, source);

console.log(returnedTarget); // Output: { a: 1, b: 4, c: 5 }
console.log(target); // Output: { a: 1, b: 4, c: 5 }

const defaults = {
  theme: 'dark',
  notifications: true,
  fontSize: 16
};

const userPrefs = {
  theme: 'light', // This will overwrite the default
  notifications: false
};

// Merge userPrefs into a new empty object {} to avoid modifying the original 'defaults'
const finalConfig = Object.assign({}, defaults, userPrefs);

console.log(finalConfig);
/*
Output:
{
  theme: 'light',
  notifications: false,
  fontSize: 16
}
*/
console.log(defaults); // Original defaults object remains unchanged

// 2. Creating a Shallow Copy
// By passing an empty object {} as the first argument (the target), you effectively create a new object that is a copy of the source object(s).
// javascript

const originalObject = { a: 1, b: 2, c: { nested: 'value' } };

// Create a new object containing the properties of originalObject
const shallowCopy = Object.assign({}, originalObject);

console.log(shallowCopy); // Output: { a: 1, b: 2, c: { nested: 'value' } }

// Modifying the copy's top-level properties does not affect the original
shallowCopy.a = 99;
console.log(originalObject.a); // Output: 1
console.log(shallowCopy.a);    // Output: 99

// WARNING: Object.assign() performs a shallow copy. Nested objects share a reference.
shallowCopy.c.nested = 'changedValue';
console.log(originalObject.c.nested); // Output: changedValue (The original was also changed!)


// 3. Creating a Deep Copy
// For deep cloning, consider using structuredClone (modern browsers) or libraries like Lodash.
const deepCopy = structuredClone(originalObject);

deepCopy.c.nested = 'deepChangedValue';
console.log(originalObject.c.nested); // Output: changedValue (The original remains unchanged)
console.log(deepCopy.c.nested);        //    Output: deepChangedValue

// // 3. Adding an Instance Method Named assign()
// While Object.assign() is a static utility method, you could define a custom method named assign on a class or prototype if you wanted specific custom logic. This is less common than using the built-in Object.assign().

class UserProfile {
  constructor(data) {
    // Initialize with default values
    this.name = 'Guest';
    this.email = '';
    this.status = 'offline';
    // Use Object.assign to merge initial data if provided
    Object.assign(this, data);
  }

  // A custom instance method named 'assign' (for demonstration purposes only)
  assign(newProperties) {
    console.log(`Updating properties for ${this.name}...`);
    Object.assign(this, newProperties);
  }
}

const user = new UserProfile({ name: 'Alice', email: 'alice@example.com' });
console.log(user);
// Output: UserProfile { name: 'Alice', email: 'alice@example.com', status: 'offline' }

user.assign({ status: 'online' });
console.log(user);
// Output: UserProfile { name: 'Alice', email: 'alice@example.com', status: 'online' }
