// This script demonstrates form validation.
// This code is intended to be run in a web page with a form.

// --- HTML ---
// <form id="myForm">
//   <input type="text" id="nameInput" required>
//   <button type="submit">Submit</button>
// </form>

// --- JavaScript ---
// const myForm = document.getElementById("myForm");
// if (myForm) {
//   myForm.addEventListener("submit", function(event) {
//     const nameInput = document.getElementById("nameInput");
//     if (nameInput.value === "") {
//       event.preventDefault();
//       alert("Name is required!");
//     }
//   });
// }
console.log("This script is intended to be run in a browser to perform form validation.");