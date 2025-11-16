// This script demonstrates the HTML Drag and Drop API.
// This code is intended to be run in a web page.

// --- HTML ---
// <div id="draggable" draggable="true" style="width:100px;height:100px;background:red;"></div>
// <div id="droppable" style="width:200px;height:200px;background:blue;"></div>

// --- JavaScript ---
// const draggable = document.getElementById('draggable');
// const droppable = document.getElementById('droppable');

// draggable.addEventListener('dragstart', (event) => {
//   event.dataTransfer.setData('text/plain', event.target.id);
// });

// droppable.addEventListener('dragover', (event) => {
//   event.preventDefault();
// });

// droppable.addEventListener('drop', (event) => {
//   event.preventDefault();
//   const data = event.dataTransfer.getData('text/plain');
//   event.target.appendChild(document.getElementById(data));
// });
console.log("This script is intended for browser-based drag and drop functionality.");