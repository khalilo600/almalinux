// This script demonstrates error handling in JavaScript using try-catch blocks.

try {
  // This code might throw an error
  let result = 10 / 0;
  if (!isFinite(result)) {
      throw new Error("Cannot divide by zero!");
  }
  console.log(result);
} catch (error) {
  console.error(`Caught an error: ${error.message}`);
}

try {
  // This code might throw an error
  JSON.parse("invalid json");
} catch (error) {
  console.error(`Caught an error: ${error.message}`);
} finally {
  console.log("This is the finally block.");
}