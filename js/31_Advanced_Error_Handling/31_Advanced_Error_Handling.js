// This script demonstrates creating and throwing custom errors.

class MyError extends Error {
  constructor(message) {
    super(message);
    this.name = "MyError";
  }
}

try {
  throw new MyError("This is a custom error.");
} catch (error) {
  console.error(`${error.name}: ${error.message}`);
}