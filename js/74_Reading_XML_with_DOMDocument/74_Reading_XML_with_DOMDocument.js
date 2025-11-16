// This script demonstrates reading XML data using DOMParser.

const xmlString = "<books><book><title>Book 1</title></book><book><title>Book 2</title></book></books>";
const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlString, "text/xml");

const titles = xmlDoc.querySelectorAll("book > title");
titles.forEach(title => console.log("Book Title:", title.textContent));