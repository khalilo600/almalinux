// ----------------------------------------------------------------
// 11_Introduction_to_Hooks.jsx
// ----------------------------------------------------------------

import React, { useState, useEffect } from 'react';

/*
 * This file provides a conceptual introduction to React Hooks.
 * Hooks let you use state and other React features in function components.
 */


// --- The Problem: A Class Component ---
// Before Hooks, if you needed state or lifecycle methods, you had to use a class.

class OldCounter extends React.Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    componentDidMount() {
        document.title = `You clicked ${this.state.count} times`;
    }

    componentDidUpdate() {
        document.title = `You clicked ${this.state.count} times`;
    }

    render() {
        return (
            <div>
                <h3>Class Component Counter</h3>
                <p>You clicked {this.state.count} times</p>
                <button onClick={() => this.setState({ count: this.state.count + 1 }) }>
                    Click me
                </button>
            </div>
        );
    }
}


// --- The Solution: A Function Component with Hooks ---
// Hooks allow us to "hook into" React features like state and lifecycle from function components.

function HookCounter() {
    // 1. `useState` Hook:
    // This is how you declare a state variable in a function component.
    // `useState` returns a pair: the current state value and a function that lets you update it.
    // It's similar to `this.state.count` and `this.setState` in a class.
    const [count, setCount] = useState(0); // 0 is the initial state.

    // 2. `useEffect` Hook:
    // This Hook lets you perform side effects. It serves the same purpose as
    // `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` combined.
    // By default, the effect runs after every render.
    useEffect(() => {
        // This side effect updates the document title.
        document.title = `You clicked ${count} times`;
        console.log('useEffect: Document title updated.');

        // Optional: You can return a cleanup function from your effect.
        // This is equivalent to `componentWillUnmount`.
        return () => {
            console.log('useEffect cleanup: This runs before the component unmounts or before the effect runs again.');
        };
    }); // We'll learn more about the dependency array in a later lesson.

    return (
        <div>
            <h3>Function Component Counter with Hooks</h3>
            <p>You clicked {count} times</p>
            {/* Call the state updater function to change the state */}
            <button onClick={() => setCount(count + 1)}>
                Click me
            </button>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Introduction to Hooks</h1>
            <p>Hooks let you use state and other React features without writing a class.</p>
            <OldCounter />
            <hr />
            <HookCounter />
        </div>
    );
}

export default App;
