// ----------------------------------------------------------------
// 21_Introduction_to_Redux.jsx
// ----------------------------------------------------------------

import React from 'react';
import { createStore } from 'redux'; // Requires `npm install redux`

/*
 * This file provides a conceptual introduction to Redux and demonstrates
 * its core principles with a simple counter example, without React-Redux bindings.
 *
 * To run this example, you would typically install Redux:
 * `npm install redux` or `yarn add redux`
 */


// --- 1. Reducer ---
// A pure function that takes the current state and an action, and returns the new state.
// It must not mutate the original state.
function counterReducer(state = { count: 0 }, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };
        case 'DECREMENT':
            return { count: state.count - 1 };
        case 'RESET':
            return { count: 0 };
        default:
            return state; // Always return the current state for unknown actions
    }
}


// --- 2. Store ---
// The Redux store holds the application state. There should only be one store.
const store = createStore(counterReducer);


// --- 3. Actions ---
// Plain JavaScript objects that describe what happened.
// They must have a `type` property.
const incrementAction = { type: 'INCREMENT' };
const decrementAction = { type: 'DECREMENT' };
const resetAction = { type: 'RESET' };


// --- 4. Dispatching Actions and Subscribing to State Changes ---

function ReduxCounterExample() {
    const [currentCount, setCurrentCount] = React.useState(store.getState().count);

    React.useEffect(() => {
        // Subscribe to state changes in the Redux store.
        // The callback function will be called whenever the state changes.
        const unsubscribe = store.subscribe(() => {
            setCurrentCount(store.getState().count);
            console.log('Redux state updated:', store.getState());
        });

        // Cleanup function: unsubscribe when the component unmounts.
        return () => unsubscribe();
    }, []); // Empty dependency array means this effect runs once on mount.

    return (
        <div>
            <h3>Redux Counter (without React-Redux)</h3>
            <p>Count: {currentCount}</p>
            <button onClick={() => store.dispatch(incrementAction)}>Increment</button>
            <button onClick={() => store.dispatch(decrementAction)}>Decrement</button>
            <button onClick={() => store.dispatch(resetAction)}>Reset</button>
            <p><em>(Check the console for state updates)</em></p>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Introduction to Redux</h1>
            <p>Redux is a predictable state container for JavaScript apps.</p>
            <ReduxCounterExample />
            <hr />
            <h2>Core Principles:</h2>
            <ul>
                <li><strong>Single Source of Truth:</strong> One store for the entire application state.</li>
                <li><strong>State is Read-Only:</strong> Only way to change state is by dispatching an action.</li>
                <li><strong>Changes with Pure Functions:</strong> Reducers are pure functions that take state and action, return new state.</li>
            </ul>
            <p><em>This example uses plain Redux. In a real React app, you'd use `react-redux` for better integration.</em></p>
        </div>
    );
}

export default App;
