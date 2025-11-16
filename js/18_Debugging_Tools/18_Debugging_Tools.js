// This script demonstrates debugging in the browser.
// You can use the 'debugger' statement to set a breakpoint.

function myFunction(x, y) {
  debugger;
  let result = x + y;
  return result;
}

console.log(myFunction(5, 3));

// When you run this in your browser's developer tools, it will pause at the debugger statement.