// This script demonstrates basic form validation in JavaScript.

function validateForm() {
  const nameInput = document.getElementById("nameInput");
  if (nameInput.value === "") {
    alert("Name must be filled out");
    return false;
  }
  return true;
}

// --- HTML ---
// <form onsubmit="return validateForm()">
//   Name: <input type="text" id="nameInput">
//   <input type="submit" value="Submit">
// </form>
console.log("This script is intended for browser-based form validation.");