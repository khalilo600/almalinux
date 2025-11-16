const querystring = require('querystring');

const q = querystring.parse('year=2017&month=february');

console.log(q.year);
console.log(q.month);