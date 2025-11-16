# 24 Advanced Redux: Middleware

Redux middleware provides a third-party extension point between dispatching an action and the moment it reaches the reducer. Middleware is used for a variety of asynchronous tasks, logging, crash reporting, and more.

## What is Middleware?

Middleware is a function that gets access to the `store.dispatch()` and `store.getState()` functions. It can intercept dispatched actions, perform some logic, and then either:

*   Pass the action on to the next middleware in the chain (or to the reducer).
*   Stop the action from reaching the reducer.
*   Dispatch new actions.

## Why Use Middleware?

Middleware is primarily used for side effects, especially asynchronous operations. Common use cases include:

*   **Logging:** Log every action and the state changes.
*   **Crash Reporting:** Send crash reports to a service.
*   **Asynchronous Operations:** Handle API calls, database interactions, etc. (e.g., Redux Thunk, Redux Saga, Redux Observable).
*   **Routing:** Integrate with a router.

## Applying Middleware

You apply middleware to your Redux store using the `applyMiddleware` function from Redux.

```javascript
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk'; // Example middleware
import rootReducer from './reducers';

const store = createStore(
  rootReducer,
  applyMiddleware(thunk, logger) // Apply multiple middleware
);
```

## Common Middleware

### 1. Redux Thunk

Redux Thunk is a middleware that allows you to write action creators that return a function instead of an action object. This function receives `dispatch` and `getState` as arguments, allowing you to perform asynchronous operations and dispatch actions based on their results.

**Installation:**
```bash
npm install redux-thunk
```

**Example:**
```javascript
// Action creator returning a function (thunk)
const fetchUser = (id) => {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_REQUEST' });
    try {
      const response = await fetch(`/api/users/${id}`);
      const user = await response.json();
      dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', payload: error.message });
    }
  };
};

// Dispatching the thunk
store.dispatch(fetchUser(1));
```

### 2. Redux Logger

Redux Logger is a simple middleware that logs all Redux actions and state changes to the console. It's very useful for debugging.

**Installation:**
```bash
npm install redux-logger
```

**Example:**
```javascript
import { createStore, applyMiddleware } from 'redux';
import { createLogger } from 'redux-logger';
import rootReducer from './reducers';

const logger = createLogger();
const store = createStore(
  rootReducer,
  applyMiddleware(logger)
);
```

### 3. Redux Saga / Redux Observable

These are more advanced middleware for handling complex side effects, especially long-running processes, race conditions, and cancellation. They use different paradigms (generators for Saga, RxJS Observables for Observable) to manage these effects.

## Custom Middleware

You can also write your own custom middleware. A middleware function has the signature `({ getState, dispatch }) => next => action => { ... }`.

```javascript
const myLogger = ({ getState }) => next => action => {
  console.log('dispatching', action);
  let result = next(action);
  console.log('next state', getState());
  return result;
};
```
