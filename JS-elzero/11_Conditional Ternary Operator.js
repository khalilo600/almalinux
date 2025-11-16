// Conditional Ternary Operator
let price = 100;
let discount = price > 50 ? 20 : 10;
console.log(`Discount: $${discount}`); // Discount: $20

let age = 18;
let canVote = age >= 18 ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Yes, you can vote.

let isMember = true;
let membershipFee = isMember ? 50 : 100;
console.log(`Membership Fee: $${membershipFee}`); // Membership Fee: $50

let score = 85;
let grade = score >= 90 ? 'A' :
            score >= 80 ? 'B' :
            score >= 70 ? 'C' :
            score >= 60 ? 'D' : 'F';
console.log(`Grade: ${grade}`); // Grade: B

let temperature = 30;
let weather = temperature > 25 ? "Hot" : "Cold";
console.log(`Weather: ${weather}`); // Weather: Hot

// Explanation:
// The conditional (ternary) operator is a shorthand way of writing
// an if-else statement. It takes three operands:
// a condition, a value if the condition is true,
// and a value if the condition is false.
// This operator is useful for simple conditional assignments
// and can help make the code more concise.
// It is important to use it judiciously, as overuse or complex nesting
// can reduce code readability.

