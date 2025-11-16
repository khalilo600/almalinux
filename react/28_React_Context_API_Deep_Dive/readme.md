# 28 React Context API Deep Dive

The React Context API provides a way to pass data through the component tree without having to pass props down manually at every level. It's designed to share data that can be considered "global" for a tree of React components, such as the current authenticated user, theme, or preferred language.

## When to Use Context

Context is primarily used when some data needs to be accessible by many components at different nesting levels. Apply it sparingly because it makes component reuse more difficult.

*   **Avoid Prop Drilling:** When you have to pass props through many intermediate components that don't actually need the data themselves.
*   **Global Data:** For data that is considered "global" to a subtree of your application (e.g., theme, user authentication status, locale).

## Core Concepts

### `React.createContext`

Creates a Context object. When React renders a component that subscribes to this Context object, it will read the current context value from the closest matching `Provider` above it in the tree.

```jsx
const MyContext = React.createContext(defaultValue);
```

*   `defaultValue`: The `defaultValue` argument is used when a component consumes the context without a matching `Provider` above it in the tree. This can be helpful for testing components in isolation without wrapping them.

### `Context.Provider`

Every Context object comes with a `Provider` React component that allows consuming components to subscribe to context changes.

The `Provider` component accepts a `value` prop to be passed to consuming components that are descendants of this `Provider`. One `Provider` can be connected to many consumers. Providers can be nested to override values deeper within the tree.

```jsx
<MyContext.Provider value={/* some value */}>
  {/* ... components that need access to the context ... */}
</MyContext.Provider>
```

### `Context.Consumer` (Class Components)

The `Context.Consumer` component is a way to subscribe to context changes in class components. It requires a function as a child. The function receives the current context value and returns a React node.

```jsx
<MyContext.Consumer>
  {value => /* render something based on the context value */}
</MyContext.Consumer>
```

### `useContext` Hook (Function Components)

The `useContext` Hook is the modern way to consume context in function components. It takes a context object (the value returned from `React.createContext`) as its argument and returns the current context value for that context.

```jsx
import React, { useContext } from 'react';

function MyComponent() {
  const contextValue = useContext(MyContext);
  // ... use contextValue
}
```

## Updating Context from a Child Component

Context itself is not designed to be updated by child components directly. If you need to update the context value from a child, you typically pass a function down through the context.

```jsx
const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {}, // Provide a default function
});

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {/* ... */}
    </ThemeContext.Provider>
  );
}
```

## Considerations

*   **Performance:** Context uses a `===` comparison to determine if consumers should re-render. If the `value` prop of the `Provider` changes on every render (e.g., an object literal created inline), all consumers will re-render, even if the actual values inside the object haven't changed. Use `useMemo` to memoize the context value if it's an object.
*   **Complexity:** While useful for avoiding prop drilling, overuse of Context can make component relationships less explicit and harder to debug. For application-wide state management, Redux or similar libraries might be more suitable.
