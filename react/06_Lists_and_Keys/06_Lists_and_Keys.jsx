// ----------------------------------------------------------------
// 06_Lists_and_Keys.jsx
// ----------------------------------------------------------------

import React from 'react';

/*
 * This file demonstrates how to render lists of components and the importance of using `key` props.
 */


// --- 1. Basic List Rendering ---

function SimpleNumberList(props) {
    const numbers = props.numbers;
    // The map() method creates a new array of elements.
    const listItems = numbers.map((number) =>
        // We render an `<li>` for each number in the array.
        <li>{number}</li>
    );

    return (
        <div>
            <h3>Basic List (Without Keys - Not Recommended)</h3>
            <ul>{listItems}</ul>
        </div>
    );
}


// --- 2. Adding Keys ---
// Keys help React identify which items have changed, are added, or are removed.
// They should be stable, predictable, and unique among their siblings.

function NumberListWithKeys(props) {
    const numbers = props.numbers;
    const listItems = numbers.map((number) =>
        // The `key` prop is a special string attribute you need to include when creating lists of elements.
        // It gives each element a stable identity.
        <li key={number.toString()}>{number}</li>
    );

    return (
        <div>
            <h3>List With Keys</h3>
            <ul>{listItems}</ul>
        </div>
    );
}


// --- 3. Using IDs from Data as Keys (Best Practice) ---

function TodoList(props) {
    const todos = props.todos;
    const todoItems = todos.map((todo) =>
        // Using a unique ID from your data is the best way to choose a key.
        <li key={todo.id}>
            {todo.text}
        </li>
    );

    return (
        <div>
            <h3>List Using Data IDs as Keys</h3>
            <ul>{todoItems}</ul>
        </div>
    );
}


// --- 4. Extracting a List Item Component ---
// It's often a good idea to extract list items into their own components.

// The component for the individual list item.
function ListItem(props) {
    // Note: The `key` prop is used by React internally and is not passed to the component.
    // We don't need to (and shouldn't) specify a key on the `<li>` here.
    return <li>{props.value}</li>;
}

function ExtractedListComponent(props) {
    const numbers = props.numbers;
    const listItems = numbers.map((number) =>
        // The key should be specified on the component element inside the array.
        <ListItem key={number.toString()} value={number} />
    );

    return (
        <div>
            <h3>List With Extracted Component</h3>
            <ul>{listItems}</ul>
        </div>
    );
}


function App() {
    const numbers = [1, 2, 3, 4, 5];
    const todos = [
        { id: 'a', text: 'Learn React' },
        { id: 'b', text: 'Build a cool app' },
        { id: 'c', text: 'Deploy it' }
    ];

    return (
        <div>
            <h1>Lists and Keys</h1>
            <SimpleNumberList numbers={numbers} />
            <hr />
            <NumberListWithKeys numbers={numbers} />
            <hr />
            <TodoList todos={todos} />
            <hr />
            <ExtractedListComponent numbers={numbers} />
        </div>
    );
}

export default App;
