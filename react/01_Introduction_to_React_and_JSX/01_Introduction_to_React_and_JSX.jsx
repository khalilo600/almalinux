// ----------------------------------------------------------------
// 01_Introduction_to_React_and_JSX.jsx
// ----------------------------------------------------------------

/*
 * This file provides a conceptual introduction to React and JSX.
 * To run this code, you would typically need a React development environment
 * set up with Create React App or a similar tool. The code below is
 * illustrative and would be part of a larger React application.
 */

import React from 'react';
import ReactDOM from 'react-dom';

// --- What is React? ---
// React is a library for building user interfaces. You build small,
// reusable pieces of UI called "components".

// --- What is JSX? ---
// JSX is a syntax extension for JavaScript that lets you write HTML-like
// code in your JavaScript files. It makes creating UI components more intuitive.

// 1. Basic JSX
// This looks like HTML, but it's actually JavaScript.
const basicElement = <h1>Hello, world!</h1>;

// JSX gets compiled into React.createElement() calls.
// The above line is equivalent to:
const basicElementCompiled = React.createElement('h1', null, 'Hello, world!');


// 2. Embedding JavaScript Expressions
// You can embed any JavaScript expression within JSX by wrapping it in curly braces.
const name = "Jane Doe";
const elementWithExpression = <h1>Hello, {name}</h1>;

function formatName(user) {
    return user.firstName + ' ' + user.lastName;
}

const user = {
    firstName: 'John',
    lastName: 'Smith'
};

const elementWithFunction = <h1>Hello, {formatName(user)}!</h1>;


// 3. JSX is an Expression Too
// After compilation, JSX expressions become regular JavaScript objects.
// This means you can use JSX inside of if statements and for loops,
// assign it to variables, accept it as arguments, and return it from functions.

function getGreeting(user) {
    if (user) {
        return <h1>Hello, {formatName(user)}!</h1>;
    }
    return <h1>Hello, Stranger.</h1>;
}


// --- Rendering to the DOM ---
// To render a React element into the browser's DOM, you use ReactDOM.render().
// This is typically done only once in your application, in the main entry file (e.g., index.js).

// This is a conceptual example. In a real app, you'd have an HTML file
// with a <div id="root"></div> where the app will be mounted.

/*
ReactDOM.render(
  <div>
    {basicElement}
    {elementWithExpression}
    {elementWithFunction}
    {getGreeting(user)}
    {getGreeting(null)}
  </div>,
  document.getElementById('root')
);
*/

// You can export a component to be used in other files.
function App() {
    return (
        <div>
            <h1>Introduction to React and JSX</h1>
            {basicElement}
            {elementWithExpression}
            {elementWithFunction}
            {getGreeting(user)}
            {getGreeting(null)}
            <p><em>(Check the comments in this file for more details)</em></p>
        </div>
    );
}

export default App;
