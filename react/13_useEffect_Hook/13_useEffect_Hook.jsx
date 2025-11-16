// ----------------------------------------------------------------
// 13_useEffect_Hook.jsx
// ----------------------------------------------------------------

import React, { useState, useEffect } from 'react';

/*
 * This file demonstrates the usage of the `useEffect` Hook, which allows
 * function components to perform side effects.
 */


// --- 1. Effect without Cleanup (Runs after every render) ---

function EffectWithoutCleanup() {
    const [count, setCount] = useState(0);

    // This effect runs after every render.
    useEffect(() => {
        document.title = `Count: ${count}`;
        console.log('Effect without cleanup ran. Count:', count);
    }); // No dependency array means it runs after every render.

    return (
        <div>
            <h3>Effect Without Cleanup</h3>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}


// --- 2. Effect with Cleanup (Simulating componentDidMount/WillUnmount) ---

function EffectWithCleanup() {
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1);
        }, 1000);

        console.log('Effect with cleanup: Timer started.');

        // The function returned from useEffect is the cleanup function.
        // It runs before the component unmounts or before the effect re-runs.
        return () => {
            clearInterval(intervalId);
            console.log('Effect with cleanup: Timer stopped.');
        };
    }, []); // Empty dependency array means it runs only once on mount and cleans up on unmount.

    return (
        <div>
            <h3>Effect With Cleanup (Timer)</h3>
            <p>Timer: {timer}s</p>
        </div>
    );
}


// --- 3. Effect with Dependencies (Runs when specific values change) ---

function EffectWithDependencies() {
    const [name, setName] = useState('Alice');
    const [age, setAge] = useState(25);

    useEffect(() => {
        console.log(`Effect with dependencies: Name changed to ${name}`);
    }, [name]); // This effect runs only when `name` changes.

    useEffect(() => {
        console.log(`Effect with dependencies: Age changed to ${age}`);
    }, [age]); // This effect runs only when `age` changes.

    useEffect(() => {
        console.log(`Effect with dependencies: Name or Age changed. Name: ${name}, Age: ${age}`);
    }, [name, age]); // This effect runs when either `name` or `age` changes.

    return (
        <div>
            <h3>Effect With Dependencies</h3>
            <p>
                Name: <input value={name} onChange={e => setName(e.target.value)} />
            </p>
            <p>
                Age: <input type="number" value={age} onChange={e => setAge(parseInt(e.target.value))} />
            </p>
        </div>
    );
}


// --- 4. Data Fetching Example (Conceptual) ---

function DataFetcher() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userId, setUserId] = useState(1);

    useEffect(() => {
        setLoading(true);
        setError(null);
        // Simulate API call
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });

        console.log('Data fetching effect ran for userId:', userId);

        // Cleanup function (e.g., abort fetch request if component unmounts)
        return () => {
            console.log('Data fetching cleanup for userId:', userId);
            // In a real scenario, you might use an AbortController here.
        };
    }, [userId]); // Re-run effect when userId changes.

    return (
        <div>
            <h3>Data Fetching with `useEffect`</h3>
            <p>
                User ID: <input type="number" value={userId} onChange={e => setUserId(parseInt(e.target.value))} />
            </p>
            {loading && <p>Loading user data...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
            {data && (
                <div>
                    <p><strong>Name:</strong> {data.name}</p>
                    <p><strong>Email:</strong> {data.email}</p>
                </div>
            )}
        </div>
    );
}


function App() {
    const [showTimer, setShowTimer] = useState(true);

    return (
        <div>
            <h1>`useEffect` Hook</h1>
            <EffectWithoutCleanup />
            <hr />
            <button onClick={() => setShowTimer(!showTimer)}>
                {showTimer ? 'Hide Timer' : 'Show Timer'}
            </button>
            {showTimer && <EffectWithCleanup />}
            <hr />
            <EffectWithDependencies />
            <hr />
            <DataFetcher />
        </div>
    );
}

export default App;
