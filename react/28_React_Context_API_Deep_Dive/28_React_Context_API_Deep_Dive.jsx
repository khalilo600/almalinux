// ----------------------------------------------------------------
// 28_React_Context_API_Deep_Dive.jsx
// ----------------------------------------------------------------

import React, { useState, useContext, useMemo } from 'react';

/*
 * This file provides a deep dive into the React Context API, demonstrating
 * how to create, provide, and consume context in both class and function components.
 */


// --- 1. Create a Context ---
// We create a ThemeContext with a default value (an object containing theme and a toggle function).
// The default value is used when a component consumes the context without a matching Provider above it.
const ThemeContext = React.createContext({
    theme: 'light',
    toggleTheme: () => {}, // Default empty function
});


// --- 2. Component that consumes the ThemeContext using `useContext` (Function Component) ---

function ThemedButton() {
    // `useContext` Hook is the modern way to consume context in function components.
    const { theme, toggleTheme } = useContext(ThemeContext);

    const buttonStyle = {
        background: theme === 'dark' ? '#333' : '#eee',
        color: theme === 'dark' ? 'white' : 'black',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        margin: '5px'
    };

    return (
        <button style={buttonStyle} onClick={toggleTheme}>
            I am a {theme} button (Toggle)
        </button>
    );
}


// --- 3. Component that consumes the ThemeContext using `Context.Consumer` (Class Component) ---

class ThemedMessage extends React.Component {
    render() {
        return (
            // `Context.Consumer` requires a function as a child.
            // The function receives the current context value.
            <ThemeContext.Consumer>
                {({ theme }) => (
                    <p style={{ color: theme === 'dark' ? 'white' : 'black' }}>
                        This message is also {theme} themed.
                    </p>
                )}
            </ThemeContext.Consumer>
        );
    }
}


// --- 4. Intermediate Component (doesn't care about the theme, just passes it down) ---

function Toolbar() {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Toolbar</h3>
            <ThemedButton />
            <ThemedMessage />
        </div>
    );
}


// --- 5. Main App Component (Provides the Context) ---

function App() {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    // Use `useMemo` to memoize the context value. This prevents unnecessary re-renders
    // of consuming components if the `value` object itself is re-created on every render.
    const themeContextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

    return (
        <div>
            <h1>React Context API Deep Dive</h1>
            <p>
                The Context API provides a way to pass data through the component tree
                without prop-drilling.
            </p>

            {/* The <Provider> makes the context value available to all its descendants. */}
            <ThemeContext.Provider value={themeContextValue}>
                <Toolbar />
            </ThemeContext.Provider>

            <hr />

            <h2>Example of Context without Provider (uses default value)</h2>
            <DefaultValueConsumer />
        </div>
    );
}


// --- Component to demonstrate default context value ---

function DefaultValueConsumer() {
    // This component consumes ThemeContext but is not wrapped by a Provider.
    // It will receive the default value defined in React.createContext.
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div style={{ border: '1px dashed #999', padding: '10px', margin: '10px 0' }}>
            <p>This component is outside the Provider. Default theme: {theme}</p>
            <button onClick={toggleTheme} disabled>
                (Cannot toggle from here)
            </button>
        </div>
    );
}


export default App;
