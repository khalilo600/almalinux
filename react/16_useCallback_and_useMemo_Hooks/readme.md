# 16 `useCallback` and `useMemo` Hooks

The `useCallback` and `useMemo` Hooks are optimization Hooks in React. They help prevent unnecessary re-renders of components, which can improve performance in certain scenarios.

## `useCallback` Hook

The `useCallback` Hook returns a memoized callback function.

```jsx
const memoizedCallback = useCallback(
  () => {
    doSomething(a, b);
  },
  [a, b],
);
```

*   `useCallback(fn, deps)` is equivalent to `memoize(fn)` where `fn` is a function and `deps` is an array of dependencies.
*   It returns a memoized version of the callback function that only changes if one of the `deps` has changed.
*   This is useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders (e.g., `React.memo`).

### When to use `useCallback`

Use `useCallback` when you are passing a callback function to a child component that is optimized with `React.memo`. If the callback function is re-created on every render of the parent component, the child component will re-render unnecessarily, even if its props haven't logically changed.

## `useMemo` Hook

The `useMemo` Hook returns a memoized value.

```jsx
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
```

*   `useMemo(computeExpensiveValue, deps)` is equivalent to `memoize(computeExpensiveValue())` where `computeExpensiveValue` is a function that returns a value and `deps` is an array of dependencies.
*   It will only recompute the memoized value when one of the `deps` has changed.
*   This optimization helps to avoid expensive calculations on every render.

### When to use `useMemo`

Use `useMemo` when you have an expensive calculation that you don't want to re-run on every render. If the dependencies of the calculation haven't changed, `useMemo` will return the previously computed value.

## Key Differences

*   `useCallback` returns a memoized **function**.
*   `useMemo` returns a memoized **value**.

Both Hooks take a dependency array as their second argument. If the dependencies haven't changed, they return the previously memoized function or value.

## Example

```jsx
import React, { useState, useCallback, useMemo } from 'react';

function ExpensiveComponent({ count, onIncrement }) {
  // Simulate an expensive calculation
  const expensiveValue = useMemo(() => {
    console.log('Computing expensive value...');
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result;
  }, []); // This will only run once

  return (
    <div>
      <p>Expensive Value: {expensiveValue}</p>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>Increment Count</button>
    </div>
  );
}

// Memoize the ExpensiveComponent to prevent unnecessary re-renders
const MemoizedExpensiveComponent = React.memo(ExpensiveComponent);

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // `useCallback` memoizes the `handleIncrement` function.
  // It will only be re-created if `count` changes.
  const handleIncrement = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []); // Empty dependency array means it's created once.

  return (
    <div>
      <h1>`useCallback` and `useMemo` Hooks</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something to re-render App"
      />
      <p>Text: {text}</p>
      <MemoizedExpensiveComponent count={count} onIncrement={handleIncrement} />
    </div>
  );
}
```
