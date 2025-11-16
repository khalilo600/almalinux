// This script demonstrates client-side data validation for a form.
// This code is intended to be run in a web page with a form.

// --- HTML ---
// <form id="myForm">
//   <input type="number" id="ageInput" min="18" required>
//   <button type="submit">Submit</button>
// </form>

// --- JavaScript ---
// const myForm = document.getElementById("myForm");
// if (myForm) {
//   myForm.addEventListener("submit", function(event) {
//     const ageInput = document.getElementById("ageInput");
//     if (ageInput.value < 18) {
//       event.preventDefault();
//       alert("You must be at least 18 years old.");
//     }
//   });
// }
console.log("This script is intended for browser-based client-side data validation.");