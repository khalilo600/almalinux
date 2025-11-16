// This script demonstrates zipping and unzipping files using Node.js.
// This code is intended to be run with Node.js.

// const fs = require('fs');
// const archiver = require('archiver'); // npm install archiver
// const unzipper = require('unzipper'); // npm install unzipper

// // Zipping
// const output = fs.createWriteStream('target.zip');
// const archive = archiver('zip', { zlib: { level: 9 } });
// archive.pipe(output);
// archive.file('my_file.txt', { name: 'my_file.txt' });
// archive.finalize();

// // Unzipping
// fs.createReadStream('target.zip')
//   .pipe(unzipper.Extract({ path: 'output/' }));
console.log("This script is intended for Node.js zipping and unzipping.");