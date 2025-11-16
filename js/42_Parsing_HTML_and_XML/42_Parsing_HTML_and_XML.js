// This script demonstrates parsing HTML and XML using DOMParser in the browser.

const htmlString = "<html><head><title>My Page</title></head><body></body></html>";
const xmlString = "<data><item>Value</item></data>";

const parser = new DOMParser();

const htmlDoc = parser.parseFromString(htmlString, "text/html");
console.log("HTML Title:", htmlDoc.title);

const xmlDoc = parser.parseFromString(xmlString, "text/xml");
console.log("XML Item:", xmlDoc.querySelector("item").textContent);