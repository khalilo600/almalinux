# 12 `useState` Hook

The `useState` Hook is a fundamental Hook in React that lets you add state to function components. It is the equivalent of `this.state` and `this.setState` in class components.

## Basic Usage

`useState` returns a pair of values:

1.  The current state value.
2.  A function that lets you update it.

```jsx
const [state, setState] = useState(initialState);
```

*   `state`: The current value of the state.
*   `setState`: A function that updates the state. When called, it queues a re-render of the component.
*   `initialState`: The initial value of the state. This can be a primitive value (number, string, boolean) or an object/array.

### Example

```jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
```

## Initial State

The `initialState` argument is the state used during the first render.

If the initial state is the result of an expensive computation, you can pass a function to `useState`. This function will only be executed once, during the initial render.

```jsx
const [state, setState] = useState(() => {
  const initialState = someExpensiveComputation(props);
  return initialState;
});
```

## Updating State

The `setState` function is used to update the state. It takes the new state value as an argument.

When updating state, you can pass either:

1.  **A new value directly:** `setCount(count + 1)`
2.  **A function:** If the new state depends on the previous state, you should pass a function to `setState`. This function will receive the previous state as its argument.

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Correct way to update state based on previous state
    setCount(prevCount => prevCount + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
```

## Multiple State Variables

You can use `useState` multiple times in a single component to declare multiple state variables.

```jsx
function ExampleWithManyStates() {
  const [age, setAge] = useState(42);
  const [fruit, setFruit] = useState('banana');
  const [todos, setTodos] = useState([{ text: 'Learn Hooks' }]);
  // ...
}
```

## State in Objects and Arrays

When state is an object or an array, you need to be careful when updating it. `useState` does not automatically merge objects like `this.setState` does in class components. You need to manually merge the old state with the new state.

```jsx
function UserProfile() {
  const [user, setUser] = useState({ name: 'John', age: 30 });

  const updateName = () => {
    setUser(prevUser => ({
      ...prevUser, // Copy all other properties from the previous state
      name: 'Jane' // Update only the name property
    }));
  };

  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <button onClick={updateName}>Change Name to Jane</button>
    </div>
  );
}
```
