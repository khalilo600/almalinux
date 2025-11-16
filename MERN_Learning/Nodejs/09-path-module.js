const path = require('path');

// Returns the last portion of a path
console.log(path.basename('/foo/bar/baz/asdf/quux.html'));
// Returns the directory name of a path
console.log(path.dirname('/foo/bar/baz/asdf/quux.html'));
// Returns the file extension of the path
console.log(path.extname('/foo/bar/baz/asdf/quux.html'));
// Returns a path string from an object
console.log(path.format({
  dir: '/home/user/dir',
  base: 'file.txt'
}));
// Returns true if path is an absolute path
console.log(path.isAbsolute('/foo/bar'));
// Joins all given path segments together
console.log(path.join('/foo', 'bar', 'baz/asdf', 'quux..'));
// Normalizes the given path
console.log(path.normalize('/foo/bar//baz/asdf/../.'));