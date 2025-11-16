# 23 Connecting React and Redux

While Redux can be used with any UI library, it's most commonly used with React. The `react-redux` library provides official React bindings for Redux, making it easier to connect your React components to the Redux store.

`react-redux` provides two main tools:

1.  **`<Provider>` Component:** Makes the Redux store available to any nested components that need to access the Redux store.
2.  **`useSelector` Hook:** Allows you to extract data from the Redux store state.
3.  **`useDispatch` Hook:** Allows you to dispatch actions to the Redux store.

## Installation

```bash
npm install react-redux
# or
yarn add react-redux
```

## The `<Provider>` Component

The `<Provider>` component is typically rendered once at the top level of your React application. It takes the Redux `store` as a prop.

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import store from './store'; // Your Redux store
import App from './App';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);
```

## The `useSelector` Hook

The `useSelector` Hook is used in function components to extract data from the Redux store state. It takes a selector function as an argument. The selector function receives the entire Redux state as its argument and should return the piece of state that the component needs.

```jsx
import React from 'react';
import { useSelector } from 'react-redux';

function CounterDisplay() {
  const count = useSelector(state => state.counter.count); // Assuming state.counter.count exists

  return <div>Count: {count}</div>;
}
```

`useSelector` will subscribe to the Redux store, and run your selector whenever an action is dispatched. If the selector returns a different value than last time, the component will re-render.

## The `useDispatch` Hook

The `useDispatch` Hook returns a reference to the `dispatch` function from the Redux store. You can use it to dispatch actions.

```jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { increment } from './actions'; // Your action creator

function CounterButtons() {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(increment())}>
      Increment
    </button>
  );
}
```

## Example: Connecting a Counter Component

Let's revisit our counter example and connect it to Redux using `react-redux`.

### `store.js`

```javascript
import { createStore } from 'redux';

const initialState = {
  count: 0
};

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const store = createStore(counterReducer);
export default store;
```

### `Counter.jsx`

```jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function Counter() {
  const count = useSelector(state => state.count); // Extract count from state
  const dispatch = useDispatch(); // Get the dispatch function

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>
        Increment
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;
```

### `App.jsx`

```jsx
import React from 'react';
import Counter from './Counter';

function App() {
  return (
    <div>
      <h1>React Redux Counter</h1>
      <Counter />
    </div>
  );
}

export default App;
```

### `index.js` (Entry Point)

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);
```
