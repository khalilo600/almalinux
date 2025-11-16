# 13 `useEffect` Hook

The `useEffect` Hook lets you perform side effects in function components. It serves the same purpose as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` in React class components, but unified into a single API.

## Basic Usage

```jsx
useEffect(() => {
  // Code to run after every render
  // This is where you perform side effects
});
```

By default, `useEffect` runs after every completed render of the component.

## Cleanup

Effects often need to clean up after themselves. For example, if you set up a subscription, you need to unsubscribe when the component unmounts to prevent memory leaks.

You can do this by returning a function from `useEffect`. This cleanup function runs before the component is removed from the UI, and also before the effect runs again (if it's not a one-time effect).

```jsx
useEffect(() => {
  const subscription = subscribeToFriendStatus(props.friend.id);
  return () => {
    unsubscribeFromFriendStatus(props.friend.id, subscription);
  };
});
```

## The Dependency Array

The second argument to `useEffect` is an optional array of dependencies. This array controls when the effect re-runs.

*   **No dependency array:** The effect runs after every render.
*   **Empty array (`[]`):** The effect runs only once after the initial render (like `componentDidMount`) and the cleanup runs only when the component unmounts (like `componentWillUnmount`). This is useful for setting up subscriptions or fetching data that doesn't change.
*   **Array with values (`[prop1, state1]`):** The effect runs after the initial render and then only if any of the values in the dependency array change.

### Example with Dependency Array

```jsx
useEffect(() => {
  document.title = `You clicked ${count} times`;
}, [count]); // Only re-run the effect if count changes
```

## When to Use `useEffect`

You can think of `useEffect` as a place to put code that needs to interact with the outside world or perform actions that don't directly affect the render output. Common use cases include:

*   Fetching data from an API.
*   Setting up subscriptions (e.g., to a WebSocket).
*   Manually changing the DOM (e.g., setting the document title).
*   Timers (e.g., `setTimeout`, `setInterval`).

## Rules of Hooks (Reminder)

Remember the two rules of Hooks:

1.  **Only call Hooks at the top level.** Don’t call Hooks inside loops, conditions, or nested functions.
2.  **Only call Hooks from React function components.** Don’t call Hooks from regular JavaScript functions.
