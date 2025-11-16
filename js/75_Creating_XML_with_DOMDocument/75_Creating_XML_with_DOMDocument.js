// This script demonstrates creating XML using the DOM API.

const doc = document.implementation.createDocument(null, "root");
const rootElement = doc.documentElement;

const itemElement = doc.createElement("item");
itemElement.textContent = "New Item";
rootElement.appendChild(itemElement);

const serializer = new XMLSerializer();
const xmlString = serializer.serializeToString(doc);
console.log("Generated XML:", xmlString);