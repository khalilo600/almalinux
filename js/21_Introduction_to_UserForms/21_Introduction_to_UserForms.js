// This script demonstrates how to interact with an HTML form.
// This code is intended to be run in a web page with a form.

// --- HTML ---
// <form id="myForm">
//   <input type="text" id="nameInput" placeholder="Enter your name">
//   <button type="submit">Submit</button>
// </form>

// --- JavaScript ---
// const myForm = document.getElementById("myForm");
// if (myForm) {
//   myForm.addEventListener("submit", function(event) {
//     event.preventDefault();
//     const nameInput = document.getElementById("nameInput");
//     console.log(`Hello, ${nameInput.value}!`);
//   });
// }
console.log("This script is intended to be run in a browser to handle form submissions.");