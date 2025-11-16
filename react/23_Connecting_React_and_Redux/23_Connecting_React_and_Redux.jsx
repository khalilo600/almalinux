// ----------------------------------------------------------------
// 23_Connecting_React_and_Redux.jsx
// ----------------------------------------------------------------

import React from 'react';
import { createStore } from 'redux';
import { Provider, useSelector, useDispatch } from 'react-redux'; // Requires `npm install react-redux`

/*
 * This file demonstrates how to connect React components to a Redux store
 * using the `react-redux` library's `Provider`, `useSelector`, and `useDispatch` Hooks.
 */


// --- 1. Redux Store Setup ---

// Action Types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const RESET = 'RESET';

// Action Creators
function increment() {
    return { type: INCREMENT };
}

function decrement() {
    return { type: DECREMENT };
}

function reset() {
    return { type: RESET };
}

// Reducer
const initialState = {
    count: 0
};

function counterReducer(state = initialState, action) {
    switch (action.type) {
        case INCREMENT:
            return { count: state.count + 1 };
        case DECREMENT:
            return { count: state.count - 1 };
        case RESET:
            return { count: 0 };
        default:
            return state;
    }
}

// Create the Redux Store
const store = createStore(counterReducer);


// --- 2. React Component Connected to Redux ---

function Counter() {
    // `useSelector` Hook: Extracts data from the Redux store state.
    // It takes a selector function as an argument.
    const count = useSelector(state => state.count);

    // `useDispatch` Hook: Returns a reference to the `dispatch` function.
    const dispatch = useDispatch();

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '5px' }}>
            <h3>Redux Counter Component</h3>
            <p>Count: {count}</p>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <button onClick={() => dispatch(reset())}>Reset</button>
        </div>
    );
}


// --- 3. Another Component Displaying Count (Read-only) ---

function DisplayCount() {
    const count = useSelector(state => state.count);
    return (
        <div style={{ border: '1px solid #eee', padding: '10px', margin: '10px', borderRadius: '5px' }}>
            <h3>Count Display (Read-only)</h3>
            <p>Current Count from Store: <strong>{count}</strong></p>
        </div>
    );
}


// --- Main App Component ---

function App() {
    return (
        // The <Provider> component makes the Redux store available to any nested components.
        // It should wrap your entire application.
        <Provider store={store}>
            <div>
                <h1>Connecting React and Redux</h1>
                <p>
                    This example demonstrates how to integrate a Redux store with React components
                    using the `react-redux` library.
                </p>
                <Counter />
                <DisplayCount />
            </div>
        </Provider>
    );
}

export default App;
