// ----------------------------------------------------------------
// 29_Performance_Optimization.jsx
// ----------------------------------------------------------------

import React, { useState, useCallback, useMemo, Suspense } from 'react';

/*
 * This file demonstrates various techniques for optimizing the performance
 * of React applications.
 */


// --- 1. `React.memo` for Function Components ---
// Prevents re-renders if props haven't changed (shallow comparison by default).

const MemoizedChild = React.memo(({ name, onButtonClick }) => {
    console.log('MemoizedChild rendered');
    return (
        <div style={{ border: '1px solid lightblue', padding: '10px', margin: '5px' }}>
            <p>Child Component: {name}</p>
            <button onClick={onButtonClick}>Click Child Button</button>
        </div>
    );
});


// --- 2. `useMemo` and `useCallback` Hooks ---
// `useMemo` memoizes values, `useCallback` memoizes functions.

function ParentComponentWithMemoHooks() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    console.log('ParentComponentWithMemoHooks rendered');

    // `useCallback` memoizes the function. It only re-creates if `count` changes.
    const handleIncrement = useCallback(() => {
        setCount(prevCount => prevCount + 1);
    }, []); // Empty dependency array: `handleIncrement` is stable.

    // `useMemo` memoizes a value. It only re-computes if `count` changes.
    const expensiveCalculation = useMemo(() => {
        console.log('Performing expensive calculation...');
        let sum = 0;
        for (let i = 0; i < 100000000; i++) {
            sum += i;
        }
        return sum + count; // Depends on count
    }, [count]); // Re-compute only when `count` changes.

    return (
        <div style={{ border: '1px solid lightgreen', padding: '10px', margin: '5px' }}>
            <h3>Parent Component with `useMemo` and `useCallback`</h3>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type to re-render parent"
            />
            <p>Parent Text: {text}</p>
            <p>Count: {count}</p>
            <p>Expensive Calculation Result: {expensiveCalculation}</p>
            <MemoizedChild name="Optimized Child" onButtonClick={handleIncrement} />
        </div>
    );
}


// --- 3. Lazy Loading Components with `React.lazy` and `Suspense` ---
// `React.lazy` lets you render a dynamic import as a regular component.
// `Suspense` lets you display a fallback while the lazy component is loading.

const LazyLoadedComponent = React.lazy(() => import('./LazyLoadedComponent'));

function LazyLoadingExample() {
    const [showLazy, setShowLazy] = useState(false);

    return (
        <div style={{ border: '1px solid lightcoral', padding: '10px', margin: '5px' }}>
            <h3>Lazy Loading Components</h3>
            <button onClick={() => setShowLazy(true)}>Load Lazy Component</button>
            {showLazy && (
                <Suspense fallback={<div>Loading lazy component...</div>}>
                    <LazyLoadedComponent />
                </Suspense>
            )}
        </div>
    );
}

// Create a dummy LazyLoadedComponent.jsx file for this example
// (This would typically be in a separate file)
/*
// LazyLoadedComponent.jsx
import React from 'react';

function LazyLoadedComponent() {
    return (
        <div style={{ marginTop: '10px', padding: '10px', border: '1px dashed gray' }}>
            <p>I am a lazily loaded component!</p>
        </div>
    );
}
export default LazyLoadedComponent;
*/


function App() {
    return (
        <div>
            <h1>Performance Optimization</h1>
            <p>Techniques to make your React apps faster and more responsive.</p>
            <ParentComponentWithMemoHooks />
            <hr />
            <LazyLoadingExample />
            <p><em>Open your browser's console to see render logs and observe optimizations.</em></p>
        </div>
    );
}

export default App;
