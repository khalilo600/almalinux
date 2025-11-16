// This script demonstrates creating a tabbed interface using JavaScript.
// This code is intended to be run in a web page.

// --- HTML ---
// <div id="tabs">
//   <button class="tab-button" onclick="openTab('tab1')">Tab 1</button>
//   <button class="tab-button" onclick="openTab('tab2')">Tab 2</button>
//   <div id="tab1" class="tab-content">Content for Tab 1</div>
//   <div id="tab2" class="tab-content">Content for Tab 2</div>
// </div>

// --- JavaScript ---
// function openTab(tabName) {
//   const tabContents = document.getElementsByClassName("tab-content");
//   for (let i = 0; i < tabContents.length; i++) {
//     tabContents[i].style.display = "none";
//   }
//   document.getElementById(tabName).style.display = "block";
// }
// openTab('tab1'); // Open the first tab by default
console.log("This script is intended for browser-based tabbed interfaces.");