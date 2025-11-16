// ----------------------------------------------------------------
// 16_useCallback_and_useMemo_Hooks.jsx
// ----------------------------------------------------------------

import React, { useState, useCallback, useMemo } from 'react';

/*
 * This file demonstrates the usage of `useCallback` and `useMemo` Hooks,
 * which are used for performance optimization by memoizing functions and values.
 */


// --- Child Component: Expensive Calculation and Callback ---
// This component is wrapped in `React.memo` to prevent re-renders if its props haven't changed.

const ExpensiveComponent = React.memo(({ count, onIncrement }) => {
    console.log('ExpensiveComponent rendered');

    // Simulate an expensive calculation that should only re-run if its dependencies change.
    const expensiveValue = useMemo(() => {
        console.log('Computing expensive value inside useMemo...');
        let result = 0;
        for (let i = 0; i < 500000000; i++) { // A large loop to simulate expense
            result += i;
        }
        return result;
    }, [count]); // This calculation re-runs only when `count` changes.

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Expensive Component</h3>
            <p>Expensive Value (recomputed when count changes): {expensiveValue}</p>
            <p>Count: {count}</p>
            <button onClick={onIncrement}>Increment Count (from child)</button>
        </div>
    );
});


// --- Parent Component: App ---

function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    console.log('App component rendered');

    // `useCallback` memoizes the `handleIncrement` function.
    // It will only be re-created if its dependencies change.
    // Here, the empty dependency array `[]` means it's created only once on initial render.
    const handleIncrement = useCallback(() => {
        setCount(prevCount => prevCount + 1);
    }, []); // Empty dependency array: `handleIncrement` is stable across renders.

    // If `handleIncrement` were not memoized, `ExpensiveComponent` would re-render
    // every time `App` re-renders (e.g., when `text` changes), even if `count` hasn't changed.

    return (
        <div>
            <h1>`useCallback` and `useMemo` Hooks</h1>
            <p>These hooks are for performance optimization.</p>

            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something to re-render App (and see console logs)"
                style={{ width: '300px', padding: '5px' }}
            />
            <p>Text input (causes App re-render): {text}</p>

            <ExpensiveComponent count={count} onIncrement={handleIncrement} />

            <p><em>Open your browser's console to see render logs.</em></p>
        </div>
    );
}

export default App;
