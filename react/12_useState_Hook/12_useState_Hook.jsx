// ----------------------------------------------------------------
// 12_useState_Hook.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates the usage of the `useState` Hook, which allows
 * function components to have state.
 */


// --- 1. Basic Counter Example ---

function Counter() {
    // `useState` returns an array with two elements:
    // 1. The current state value (`count`).
    // 2. A function to update that state (`setCount`).
    // The argument passed to `useState` (here, 0) is the initial state.
    const [count, setCount] = useState(0);

    return (
        <div>
            <h3>Basic Counter</h3>
            <p>You clicked {count} times</p>
            {/* Call `setCount` to update the state. This will re-render the component. */}
            <button onClick={() => setCount(count + 1)}>
                Click to Increment
            </button>
        </div>
    );
}


// --- 2. Initial State as a Function ---
// If the initial state is the result of an expensive computation, pass a function
// to `useState`. This function will only run once during the initial render.

function ExpensiveInitialStateCounter() {
    const expensiveCalculation = () => {
        console.log('Running expensive initial state calculation...');
        // Simulate a heavy computation
        let sum = 0;
        for (let i = 0; i < 100000000; i++) {
            sum += i;
        }
        return 0; // Still returning 0 for the counter
    };

    const [count, setCount] = useState(expensiveCalculation);

    return (
        <div>
            <h3>Counter with Expensive Initial State</h3>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}


// --- 3. Updating State with a Function (when new state depends on previous state) ---

function FunctionUpdateCounter() {
    const [count, setCount] = useState(0);

    const incrementFive = () => {
        // If you need to update state based on the previous state, pass a function
        // to the setter. React guarantees that this function receives the latest state.
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    };

    return (
        <div>
            <h3>Function Update Counter</h3>
            <p>Count: {count}</p>
            <button onClick={incrementFive}>
                Increment by 5
            </button>
        </div>
    );
}


// --- 4. Multiple State Variables ---
// You can use `useState` multiple times in a single component.

function UserProfile() {
    const [name, setName] = useState('Alice');
    const [age, setAge] = useState(25);
    const [isStudent, setIsStudent] = useState(true);

    return (
        <div>
            <h3>User Profile</h3>
            <p>Name: {name} <button onClick={() => setName('Bob')}>Change Name</button></p>
            <p>Age: {age} <button onClick={() => setAge(age + 1)}>Grow Older</button></p>
            <p>Student: {isStudent ? 'Yes' : 'No'} <button onClick={() => setIsStudent(!isStudent)}>Toggle Student</button></p>
        </div>
    );
}


// --- 5. State with Objects and Arrays ---
// When state is an object or array, you must manually merge/copy the old state.
// `useState` setter does NOT automatically merge objects like `this.setState` in class components.

function ComplexForm() {
    const [person, setPerson] = useState({
        firstName: 'John',
        lastName: 'Doe',
        age: 30
    });

    const handleFirstNameChange = (e) => {
        setPerson(prevPerson => ({
            ...prevPerson, // Copy all existing properties
            firstName: e.target.value // Update only the firstName
        }));
    };

    const handleAgeChange = (e) => {
        setPerson(prevPerson => ({
            ...prevPerson,
            age: parseInt(e.target.value) // Ensure age is a number
        }));
    };

    return (
        <div>
            <h3>Complex Form with Object State</h3>
            <label>
                First Name:
                <input type="text" value={person.firstName} onChange={handleFirstNameChange} />
            </label>
            <br />
            <label>
                Age:
                <input type="number" value={person.age} onChange={handleAgeChange} />
            </label>
            <p>Full Name: {person.firstName} {person.lastName}, Age: {person.age}</p>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>`useState` Hook</h1>
            <Counter />
            <hr />
            <ExpensiveInitialStateCounter />
            <hr />
            <FunctionUpdateCounter />
            <hr />
            <UserProfile />
            <hr />
            <ComplexForm />
        </div>
    );
}

export default App;
