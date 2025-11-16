// This script demonstrates working with the file system using Node.js.
// This code is intended to be run with Node.js.

const fs = require('fs');

// Create a directory
if (!fs.existsSync('my_folder')) {
  fs.mkdirSync('my_folder');
  console.log('Created "my_folder"');
}

// Create a file
fs.writeFileSync('my_folder/my_file.txt', 'Hello from Node.js!');

// List files
const files = fs.readdirSync('my_folder');
console.log(`Files in "my_folder": ${files}`);