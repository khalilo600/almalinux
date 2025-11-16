// This script demonstrates working with JSON APIs using the Fetch API.

fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => response.json())
  .then(json => console.log('Post Title:', json.title))
  .catch(error => console.error('Error:', error));