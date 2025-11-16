// This script demonstrates asynchronous JavaScript.

// Callbacks
function myCallback() {
  console.log("Callback executed!");
}
setTimeout(myCallback, 1000);

// Promises
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Promise resolved!"), 2000);
});
myPromise.then(result => console.log(result));

// Async/Await
async function myAsyncFunction() {
  const result = await myPromise;
  console.log(result);
}
myAsyncFunction();