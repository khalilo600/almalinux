# 15 `useReducer` Hook

The `useReducer` Hook is an alternative to `useState` for managing more complex state logic in React function components. It is often preferred when you have complex state logic that involves multiple sub-values or when the next state depends on the previous one.

## Basic Usage

`useReducer` takes two arguments:

1.  A `reducer` function.
2.  An `initialState`.

It returns the current state and a `dispatch` function.

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

*   `state`: The current state value.
*   `dispatch`: A function that lets you update the state. It takes an `action` object as an argument.
*   `reducer`: A function that takes the current state and an action, and returns the new state. It's similar to a reducer in Redux.
*   `initialState`: The initial value of the state.

### The Reducer Function

The `reducer` function is where your state logic lives. It typically has a `switch` statement that handles different `action.type` values.

```jsx
function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}
```

### Example

```jsx
import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}
```

## When to Use `useReducer`

`useReducer` is generally preferred over `useState` when:

*   You have complex state logic that involves multiple sub-values.
*   The next state depends on the previous state.
*   You want to optimize performance for components that trigger deep updates because `dispatch` function identity is stable and won’t re-render child components unnecessarily.
*   You want to pass down a way to update the state to deeply nested components without prop-drilling (often combined with `useContext`).

## Lazy Initialization

You can specify the initial state lazily. To do this, you can pass an `init` function as the third argument to `useReducer`. The initial state will be set to `init(initialArg)`.

```jsx
function init(initialCount) {
  return { count: initialCount };
}

function Counter({ initialCount }) {
  const [state, dispatch] = useReducer(reducer, initialCount, init);
  // ...
}
```

This allows you to extract the logic for calculating the initial state outside of the component, which can be useful for complex initial state calculations.
