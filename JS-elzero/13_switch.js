// swicth case

let day = 3;
let dayName = "";

switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
    case 3:
    dayName = "Wednesday";
    break;
    case 4:
    dayName = "Thursday";
    break;
    case 5:
    dayName = "Friday";
    break;
    case 6:
    dayName = "Saturday";
    break;
    case 7:
    dayName = "Sunday";
    break;
  default:
    dayName = "Invalid day";
}

console.log(dayName); // Wednesday

// Explanation:
// The switch statement evaluates the expression (day in this case)
// and compares it against the values defined in each case.
// When a match is found, the corresponding code block is executed.
// The break statement is used to exit the switch after a match is found.
// If no cases match, the default case is executed.
// Switch statements are useful for handling multiple conditions
// based on a single variable or expression.
// Example 2: Using switch with strings

let fruit = "Apple";
let color = "";

switch (fruit) {
  case "Apple":
    color = "Red";
    break;
  case "Banana":
    color = "Yellow";
    break;
  case "Grapes":
    color = "Purple";
    break;
  default:
    color = "Unknown";
}

console.log(color); // Red

// Example 3: Grouping cases in switch

let grade = "B";
let message = "";

switch (grade) {
  case "A":
  case "B":
  case "C":
    message = "Pass";
    break;
  case "D":
  case "F":
    message = "Fail";
    break;
  default:
    message = "Invalid grade";
}

console.log(message); // Pass
// Explanation:
// In this example, multiple cases (A, B, C) are grouped together
// to execute the same code block (message = "Pass").
// This is useful when different values should lead to the same outcome.
// Always ensure to include a default case to handle unexpected values.

// Example 4: Using switch without break (fall-through behavior)

let month = 2;
let daysInMonth = 0;

switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    daysInMonth = 31;
    break;
  case 4:
  case 6:
  case 9:
    case 11:
    daysInMonth = 30;
    break;
  case 2:
    daysInMonth = 28; // Not accounting for leap years here
    break;
  default:
    daysInMonth = "Invalid month";
}

console.log(daysInMonth); // 28

// Explanation:
// In this example, cases for months with 31 days are grouped together
// without break statements between them, allowing fall-through behavior.
// When month is 1, 3, 5, 7, 8, 10, or 12, daysInMonth is set to 31.
// This technique helps reduce code duplication when multiple cases
// share the same outcome.
// Always remember to use break statements
// to prevent unintended fall-through unless explicitly desired.
// Example 5: Using switch with expressions

let score2 = 85;
let performance = "";

switch (true) {
  case score2 >= 90:
    performance = "Excellent";
    break;
  case score2 >= 75:
    performance = "Good";
    break;
  case score2 >= 50:
    performance = "Average";
    break;
  default:
    performance = "Poor";
}

console.log(performance); // Good

// Explanation:
// In this example, the switch statement uses true as the expression.
// Each case evaluates a condition based on the score2 variable.
// This allows for more complex conditions to be handled
// within the switch statement.
// It is a useful technique when you want to evaluate ranges or conditions
// rather than specific values.
// Always ensure that the cases are mutually exclusive
// to avoid unexpected behavior.
// By mastering the switch statement,
// you can effectively manage multiple conditions
// in your JavaScript programs.

