// This script demonstrates generating dynamic content using template literals.

const topics = [
  "Introduction",
  "Getting Started",
  "Advanced Topics"
];

const toc = `
  <h2>Table of Contents</h2>
  <ul>
    ${topics.map((topic, index) => `<li>${index + 1}. ${topic}</li>`).join('')}
  </ul>
`;

console.log(toc);