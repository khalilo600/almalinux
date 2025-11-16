// This script demonstrates timers in JavaScript.

// setTimeout
setTimeout(() => {
  console.log("This message is delayed by 1 second.");
}, 1000);

// setInterval
let count = 0;
const intervalId = setInterval(() => {
  console.log(`Interval count: ${count}`);
  count++;
  if (count > 2) {
    clearInterval(intervalId);
  }
}, 500);