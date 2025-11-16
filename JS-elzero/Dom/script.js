document.addEventListener('DOMContentLoaded', (event) => {
    // Select elements from the DOM
    const addItemBtn = document.getElementById('add-item-btn');
    const highlightBtn = document.getElementById('highlight-btn');
    const removeItemsBtn = document.getElementById('remove-items-btn');
    const itemList = document.getElementById('item-list');
    const statusMessage = document.getElementById('status-message');
    let itemCount = 2;

    // Function to update the status message
    function updateStatus(message, isError = false) {
        statusMessage.textContent = `Status: ${message}`;
        if (isError) {
            statusMessage.classList.add('error');
        } else {
            statusMessage.classList.remove('error');
        }
    }

    // Event listener for adding new items
    addItemBtn.addEventListener('click', () => {
        itemCount++;
        // Create a new list item element
        const newItem = document.createElement('li');
        // Create a text node and append it
        const itemText = document.createTextNode(`Dynamically added item ${itemCount}`);
        newItem.appendChild(itemText);

        // Add a CSS class
        newItem.classList.add('new-item');

        // Add event listener to the new item itself
        newItem.addEventListener('click', function() {
            alert(`You clicked on: ${this.textContent}`);
        });

        // Append the new element to the list
        itemList.appendChild(newItem);
        updateStatus(`Added new item ${itemCount}`);
    });

    // Event listener for highlighting the first item
    highlightBtn.addEventListener('click', () => {
        // Get the first child element of the list
        const firstItem = itemList.firstElementChild;
        if (firstItem) {
            // Toggle a CSS class for styling
            firstItem.classList.toggle('highlight');
            updateStatus('Toggled highlight on the first item');
        } else {
            updateStatus('No items to highlight', true);
        }
    });

    // Event listener for removing all items
    removeItemsBtn.addEventListener('click', () => {
        // Remove all child elements efficiently
        while (itemList.firstChild) {
            itemList.removeChild(itemList.firstChild);
        }
        itemCount = 0;
        updateStatus('Removed all items');
    });
});

/*

Key DOM Manipulation Techniques Used:
document.getElementById(): Selecting specific elements by their ID.
document.createElement(): Dynamically creating a new HTML element.
document.createTextNode(): Creating text content for elements.
.appendChild(): Inserting a new node as the last child of a parent node.
.addEventListener(): Attaching event handlers to react to user interactions like clicks.
.textContent: Getting or setting the text content of an element.
.classList.add() / .classList.remove() / .classList.toggle(): Easily managing an element's CSS classes.
.firstElementChild: Navigating the DOM tree to access child nodes.
while (parentNode.firstChild) { parentNode.removeChild(parentNode.firstChild) }: An efficient way to clear all children from an element.
This example provides a robust foundation for building dynamic and interactive web interfaces.

*/
