// This script demonstrates timer-based events in JavaScript.

let counter = 0;
const intervalId = setInterval(() => {
  console.log(`Counter: ${counter}`);
  counter++;
  if (counter === 3) {
    clearInterval(intervalId);
  }
}, 1000);

setTimeout(() => {
  console.log("This message appears after 5 seconds.");
}, 5000);