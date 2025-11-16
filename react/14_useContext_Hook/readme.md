# 14 `useContext` Hook

The `useContext` Hook is a fundamental Hook in React that lets you subscribe to React context from a function component. It allows you to consume values from a Context Provider without prop-drilling.

## What is Context?

Context provides a way to pass data through the component tree without having to pass props down manually at every level. It's designed to share data that can be considered "global" for a tree of React components, such as the current authenticated user, theme, or preferred language.

## When to Use Context

Context is primarily used when some data needs to be accessible by many components at different nesting levels. Apply it sparingly because it makes component reuse more difficult.

If you only want to avoid passing some props through many levels, component composition is often a simpler solution than context.

## Basic Usage of `useContext`

The `useContext` Hook takes a context object (the value returned from `React.createContext`) as its argument and returns the current context value for that context. The current context value is determined by the `value` prop of the nearest `Context.Provider` above the calling component in the tree.

### Steps to use `useContext`

1.  **Create a Context:** Use `React.createContext()` to create a Context object.

    ```jsx
    const MyContext = React.createContext(defaultValue);
    ```

2.  **Provide the Context:** Wrap the parent component (or the part of the component tree that needs access to the context) with `MyContext.Provider` and pass the value you want to share via the `value` prop.

    ```jsx
    <MyContext.Provider value={/* some value */}>
      <MyComponent />
    </MyContext.Provider>
    ```

3.  **Consume the Context:** In any descendant function component, use `useContext(MyContext)` to access the provided value.

    ```jsx
    import React, { useContext } from 'react';

    function MyComponent() {
      const contextValue = useContext(MyContext);
      // ... use contextValue
    }
    ```

### Example

```jsx
import React, { useState, useContext } from 'react';

// 1. Create a Context
const ThemeContext = React.createContext('light');

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    // 2. Provide the Context
    <ThemeContext.Provider value={theme}>
      <Toolbar />
      <button onClick={toggleTheme}>Toggle Theme</button>
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return (
    <div>
      <ThemedButton />
    </div>
  );
}

function ThemedButton() {
  // 3. Consume the Context
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme === 'dark' ? '#333' : '#eee', color: theme === 'dark' ? 'white' : 'black' }}>
      I am a {theme} button
    </button>
  );
}
```
