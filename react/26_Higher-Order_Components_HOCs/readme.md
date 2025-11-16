# 26 Higher-Order Components (HOCs)

A higher-order component (HOC) is an advanced technique in React for reusing component logic. HOCs are not part of the React API, per se. They are a pattern that emerges from React’s compositional nature.

Concretely, **a higher-order component is a function that takes a component and returns a new component.**

```jsx
const EnhancedComponent = higherOrderComponent(WrappedComponent);
```

HOCs are common in third-party React libraries, such as Redux’s `connect` and React Router’s `withRouter`.

## Why Use HOCs?

*   **Code Reusability:** Share common functionality between multiple components without repeating code.
*   **Logic Abstraction:** Abstract away complex logic (e.g., data fetching, authentication, subscriptions) from presentational components.
*   **Cross-Cutting Concerns:** Handle cross-cutting concerns like logging, analytics, or permissions.
*   **Render Hijacking:** Control the rendering of the wrapped component.
*   **Prop Manipulation:** Add, remove, or modify props passed to the wrapped component.

## Example: `withLogger` HOC

Let's create a simple HOC that logs when a component mounts and unmounts.

```jsx
import React, { useEffect } from 'react';

function withLogger(WrappedComponent) {
  return function WithLogger(props) {
    useEffect(() => {
      console.log(`${WrappedComponent.name} mounted.`);
      return () => {
        console.log(`${WrappedComponent.name} unmounted.`);
      };
    }, []);

    return <WrappedComponent {...props} />;
  };
}

// Usage
const MyComponent = (props) => <div>Hello, {props.name}</div>;
const MyComponentWithLogger = withLogger(MyComponent);

// Render <MyComponentWithLogger name="Alice" />
```

## Naming Convention

HOCs should:

*   **Be named with a prefix:** `with` or `connect` are common prefixes (e.g., `withRouter`, `connect`).
*   **Pass through unrelated props:** All props that are not consumed by the HOC itself should be passed through to the wrapped component.
*   **Give a display name for debugging:** Use `WrappedComponent.displayName || WrappedComponent.name || 'Component'` for the HOC's display name.

## Don't Mutate the Original Component

A HOC should *compose* the original component by wrapping it in a container component, rather than *mutating* it.

```jsx
// Don't do this!
function withLogger(WrappedComponent) {
  WrappedComponent.prototype.componentDidMount = function() {
    console.log(`${WrappedComponent.name} mounted.`);
  };
  return WrappedComponent;
}
```

Mutating the original component can lead to issues like:

*   **Side effects:** The HOC might change the original component in a way that affects other parts of the application.
*   **Loss of functionality:** The HOC might override methods or properties that the original component needs.

## Drawbacks of HOCs

*   **Prop Collisions:** If the HOC injects props with the same name as props already used by the wrapped component, it can lead to unexpected behavior.
*   **Wrapper Hell:** HOCs can lead to deeply nested component trees, making debugging and understanding the component hierarchy more difficult.
*   **Static Methods:** Static methods must be copied over to the new component.
*   **Refs:** Refs are not passed through. You need to use `React.forwardRef` to pass refs to the wrapped component.

With the introduction of Hooks, many use cases for HOCs can now be solved with custom Hooks, which often result in cleaner and more readable code. However, HOCs are still a valid and powerful pattern, especially in older codebases or when dealing with certain cross-cutting concerns.
