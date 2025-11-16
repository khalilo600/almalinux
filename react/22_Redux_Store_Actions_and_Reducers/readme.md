# 22 Redux Store, Actions, and Reducers

This lesson dives deeper into the core building blocks of Redux: the Store, Actions, and Reducers. Understanding these three concepts is crucial for building any Redux application.

## The Redux Store

The Redux store is the single source of truth for your application's state. It has a few responsibilities:

*   Holds the application state.
*   Allows access to the state via `getState()`.
*   Allows the state to be updated via `dispatch(action)`.
*   Registers listeners via `subscribe(listener)`.
*   Handles unregistering of listeners via the function returned by `subscribe(listener)`.

You create a store using the `createStore` function from Redux, passing your root reducer to it.

```javascript
import { createStore } from 'redux';
import rootReducer from './reducers'; // Assuming you have a root reducer

const store = createStore(rootReducer);
```

## Actions

Actions are plain JavaScript objects that describe *what happened*. They are the only way to trigger a state change in Redux.

*   **`type` property:** Actions must have a `type` property that indicates the type of action being performed. This type is typically a string constant.
*   **Payload:** Actions can also carry a `payload` of information about what happened.

### Action Creators

Action creators are functions that create and return an action object. This helps to keep your actions consistent and makes them easier to test.

```javascript
// Action type constant
const ADD_TODO = 'ADD_TODO';

// Action creator
function addTodo(text) {
  return {
    type: ADD_TODO,
    payload: {
      id: Date.now(), // Example of generating unique ID
      text
    }
  };
}

// Dispatching the action
store.dispatch(addTodo('Learn Redux'));
```

## Reducers

Reducers are pure functions that specify how the application's state changes in response to actions.

*   **Pure Function:** Given the same arguments, it should always return the same result. It should not produce any side effects (e.g., API calls, routing transitions, mutating arguments).
*   **Arguments:** A reducer takes two arguments: the current `state` and the `action` that was dispatched.
*   **Return Value:** It returns the *new* state. It must not mutate the original state object; instead, it should return a new state object with the necessary changes.
*   **`switch` statement:** Reducers typically use a `switch` statement to handle different action types.

### Example Reducer

```javascript
const initialState = {
  todos: []
};

function todosReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state, // Copy existing state
        todos: [...state.todos, action.payload] // Add new todo
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
        )
      };
    default:
      return state; // Return current state for unknown actions
  }
}
```

## Combining Reducers

As your application grows, your state tree will grow, and you'll have multiple reducers. Redux provides the `combineReducers` utility to combine multiple reducers into a single root reducer.

```javascript
import { combineReducers } from 'redux';

const rootReducer = combineReducers({
  todos: todosReducer,
  user: userReducer,
  // ... other reducers
});
```

Each reducer managed by `combineReducers` will receive its own slice of the state, corresponding to the key it was assigned in the `combineReducers` object.
