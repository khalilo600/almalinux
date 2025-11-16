# 21 Introduction to Redux

Redux is an open-source JavaScript library for managing and centralizing application state. It is most commonly used with libraries like React or Angular for building user interfaces.

## Why Redux?

As applications grow, managing state across many components can become complex. Data might need to be passed down through many levels of components (prop drilling), or sibling components might need to communicate. Redux provides a predictable state container that helps you write consistent applications that run in different environments (client, server, and native), and are easy to test.

## Core Concepts

Redux follows three fundamental principles:

1.  **Single Source of Truth:** The entire state of your application is stored in a single object tree within a single *store*. This makes it easier to debug and inspect the application's state.

2.  **State is Read-Only:** The only way to change the state is to emit an *action*, an object describing what happened. This ensures that views and network requests don't directly write to the state, preventing race conditions and subtle bugs.

3.  **Changes are Made with Pure Functions:** To specify how the state tree is transformed by actions, you write *reducers*. Reducers are pure functions that take the previous state and an action, and return the next state. They must not mutate the original state object.

## The Redux Flow

The Redux data flow is unidirectional:

1.  **View (React Component):** Dispatches an action in response to a user interaction (e.g., clicking a button).
2.  **Action:** A plain JavaScript object that describes what happened. It must have a `type` property.
3.  **Reducer:** A pure function that takes the current state and the action, and returns a *new* state. It calculates the new state based on the action.
4.  **Store:** Holds the application state. When the state changes, the store notifies all subscribed views, which then re-render with the new data.

```
+-----------------+       +-----------------+       +-----------------+
|     View        | ----> |     Action      | ----> |     Reducer     |
| (React Component)|       | (Plain Object)  |       | (Pure Function) |
+-----------------+       +-----------------+       +-----------------+
        ^                                                   |
        |                                                   |
        +---------------------------------------------------+
                            |
                            | (New State)
                            v
                      +-----------+
                      |   Store   |
                      +-----------+
```

## Key Terms

*   **Store:** The object that holds the application state. There is only one store in a Redux application.
*   **Action:** A plain JavaScript object that describes what happened. It's the only way to trigger a state change.
*   **Reducer:** A pure function that takes the current state and an action, and returns the new state.
*   **Dispatch:** A function (provided by the store) that sends an action to the reducer.
*   **Selector:** A function that extracts specific pieces of data from the Redux store state.

## Redux with React

While Redux can be used with any UI library, it's most commonly used with React. The `react-redux` library provides official React bindings for Redux, making it easier to connect your React components to the Redux store.

We will cover `react-redux` in detail in a later lesson.
