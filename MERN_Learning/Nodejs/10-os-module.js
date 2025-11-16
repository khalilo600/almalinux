const os = require('os');

// Returns the operating system CPU architecture
console.log(os.arch());
// Returns a list of network interfaces
console.log(os.networkInterfaces());
// Returns the operating system platform
console.log(os.platform());
// Returns the operating system name
console.log(os.type());
// Returns the total amount of system memory in bytes
console.log(os.totalmem());
// Returns the amount of free system memory in bytes
console.log(os.freemem());