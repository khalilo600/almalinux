// ----------------------------------------------------------------
// 04_Handling_Events.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates how to handle events in both class and function components.
 */


// --- 1. Event Handling in Function Components (The Modern Way) ---

function FunctionComponentExample() {

    // A simple event handler function.
    const handleClick = () => {
        alert('Button was clicked!');
    };

    // Event handlers automatically receive an `event` object.
    const handleInputChange = (event) => {
        console.log('Input value:', event.target.value);
    };

    return (
        <div>
            <h3>Events in a Function Component</h3>
            <button onClick={handleClick}>Click Me</button>
            <input onChange={handleInputChange} placeholder="Type something..." />
        </div>
    );
}


// --- 2. Event Handling in Class Components (The Traditional Way) ---

class ClassComponentExample extends React.Component {
    constructor(props) {
        super(props);
        this.state = { isToggleOn: true };

        // To use the `this` keyword inside our handler, we need to bind it
        // to the component instance in the constructor.
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        // `this` would be undefined here if we hadn't bound it.
        this.setState(prevState => ({
            isToggleOn: !prevState.isToggleOn
        }));
    }

    render() {
        return (
            <div>
                <h3>Events in a Class Component</h3>
                <button onClick={this.handleClick}>
                    {this.state.isToggleOn ? 'ON' : 'OFF'}
                </button>
            </div>
        );
    }
}

// --- 3. Alternative Binding in Class Components (Class Fields Syntax) ---
// This is a more modern and common way to handle `this` in class components.

class ClassFieldSyntaxExample extends React.Component {
    state = { message: "Hello!" };

    // By using an arrow function, `this` is automatically bound.
    handleClick = () => {
        this.setState({ message: "You clicked the button!" });
    }

    render() {
        return (
            <div>
                <h3>Class Field Syntax for Events</h3>
                <p>{this.state.message}</p>
                <button onClick={this.handleClick}>Click Me</button>
            </div>
        );
    }
}


// --- 4. Passing Arguments to Event Handlers ---

function ArgumentPassingExample() {
    const greet = (name) => {
        alert(`Hello, ${name}!`);
    }

    return (
        <div>
            <h3>Passing Arguments to Handlers</h3>
            {/*
              To pass an argument, we wrap the handler in an arrow function.
              This creates a new function that will be called when the event occurs.
            */}
            <button onClick={() => greet('Alice')}>Greet Alice</button>
            <button onClick={() => greet('Bob')}>Greet Bob</button>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Handling Events</h1>
            <FunctionComponentExample />
            <hr />
            <ClassComponentExample />
            <hr />
            <ClassFieldSyntaxExample />
            <hr />
            <ArgumentPassingExample />
        </div>
    );
}

export default App;
