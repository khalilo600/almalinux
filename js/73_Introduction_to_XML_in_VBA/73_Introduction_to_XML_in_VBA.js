// This script provides an introduction to XML parsing in JavaScript.

const xmlString = "<data><person><name>John Doe</name></person></data>";
const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlString, "text/xml");

const name = xmlDoc.querySelector("person > name").textContent;
console.log("Name from XML:", name);