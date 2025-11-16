// This script demonstrates using regular expressions for email validation.

function isValidEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

const email1 = "test@example.com";
const email2 = "invalid-email";

console.log(`'${email1}' is valid: ${isValidEmail(email1)}`);
console.log(`'${email2}' is valid: ${isValidEmail(email2)}`);