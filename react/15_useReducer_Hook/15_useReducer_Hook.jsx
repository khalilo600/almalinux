// ----------------------------------------------------------------
// 15_useReducer_Hook.jsx
// ----------------------------------------------------------------

import React, { useReducer } from 'react';

/*
 * This file demonstrates the usage of the `useReducer` Hook, which is an
 * alternative to `useState` for managing more complex state logic.
 */


// --- 1. Basic Counter with `useReducer` ---

// The reducer function takes the current state and an action, and returns the new state.
// It's a pure function: given the same state and action, it should always return the same new state.
function counterReducer(state, action) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + 1 };
        case 'decrement':
            return { count: state.count - 1 };
        case 'reset':
            return { count: 0 }; // Reset to initial count
        default:
            throw new Error();
    }
}

function Counter() {
    // `useReducer` returns the current state and a `dispatch` function.
    // `dispatch` is used to send "actions" to the reducer.
    const [state, dispatch] = useReducer(counterReducer, { count: 0 });

    return (
        <div>
            <h3>Basic Counter with `useReducer`</h3>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
            <button onClick={() => dispatch({ type: 'decrement' })}>Decrement</button>
            <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
        </div>
    );
}


// --- 2. Counter with Payload (Action with data) ---

function counterWithPayloadReducer(state, action) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + action.payload };
        case 'decrement':
            return { count: state.count - action.payload };
        default:
            throw new Error();
    }
}

function CounterWithPayload() {
    const [state, dispatch] = useReducer(counterWithPayloadReducer, { count: 0 });

    return (
        <div>
            <h3>Counter with Payload</h3>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'increment', payload: 5 })}>Increment by 5</button>
            <button onClick={() => dispatch({ type: 'decrement', payload: 2 })}>Decrement by 2</button>
        </div>
    );
}


// --- 3. Lazy Initialization of State ---
// If the initial state is complex or expensive to compute, you can pass an `init` function.

function init(initialCount) {
    console.log('Lazy initialization function ran.');
    return { count: initialCount };
}

function LazyCounter({ initialCount }) {
    // The third argument `init` is a function that computes the initial state.
    // It receives the `initialCount` (second argument) as its parameter.
    const [state, dispatch] = useReducer(counterReducer, initialCount, init);

    return (
        <div>
            <h3>Lazy Initialized Counter</h3>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
            <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
        </div>
    );
}


// --- 4. Managing Form State with `useReducer` ---
// `useReducer` can be very useful for managing form state, especially for complex forms.

const formInitialState = {
    firstName: '',
    lastName: '',
    email: '',
    age: 0,
    isSubscribed: false,
};

function formReducer(state, action) {
    switch (action.type) {
        case 'HANDLE_INPUT_CHANGE':
            return {
                ...state,
                [action.field]: action.value,
            };
        case 'TOGGLE_CHECKBOX':
            return {
                ...state,
                [action.field]: !state[action.field],
            };
        case 'RESET_FORM':
            return formInitialState;
        default:
            throw new Error();
    }
}

function ComplexForm() {
    const [formState, dispatch] = useReducer(formReducer, formInitialState);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            dispatch({ type: 'TOGGLE_CHECKBOX', field: name });
        } else {
            dispatch({ type: 'HANDLE_INPUT_CHANGE', field: name, value: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Form Submitted: ${JSON.stringify(formState, null, 2)}`);
    };

    return (
        <div>
            <h3>Complex Form with `useReducer`</h3>
            <form onSubmit={handleSubmit}>
                <label>
                    First Name:
                    <input type="text" name="firstName" value={formState.firstName} onChange={handleChange} />
                </label><br />
                <label>
                    Last Name:
                    <input type="text" name="lastName" value={formState.lastName} onChange={handleChange} />
                </label><br />
                <label>
                    Email:
                    <input type="email" name="email" value={formState.email} onChange={handleChange} />
                </label><br />
                <label>
                    Age:
                    <input type="number" name="age" value={formState.age} onChange={handleChange} />
                </label><br />
                <label>
                    Subscribe:
                    <input type="checkbox" name="isSubscribed" checked={formState.isSubscribed} onChange={handleChange} />
                </label><br />
                <button type="submit">Submit</button>
                <button type="button" onClick={() => dispatch({ type: 'RESET_FORM' })}>Reset</button>
            </form>
            <pre>{JSON.stringify(formState, null, 2)}</pre>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>`useReducer` Hook</h1>
            <Counter />
            <hr />
            <CounterWithPayload />
            <hr />
            <LazyCounter initialCount={10} />
            <hr />
            <ComplexForm />
        </div>
    );
}

export default App;
