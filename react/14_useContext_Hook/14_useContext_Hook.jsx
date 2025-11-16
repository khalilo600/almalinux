// ----------------------------------------------------------------
// 14_useContext_Hook.jsx
// ----------------------------------------------------------------

import React, { useState, useContext } from 'react';

/*
 * This file demonstrates the usage of the `useContext` Hook, which allows
 * function components to subscribe to React context.
 */


// --- 1. Create a Context ---
// `React.createContext` returns a Context object.
// The argument passed (e.g., 'light') is the default value.
const ThemeContext = React.createContext('light');
const UserContext = React.createContext({ name: 'Guest', isAuthenticated: false });


// --- 2. Component that consumes the ThemeContext ---

function ThemedButton() {
    // `useContext` takes a context object and returns the current context value
    // for that context. The current context value is determined by the `value`
    // prop of the nearest <MyContext.Provider> above the calling component in the tree.
    const theme = useContext(ThemeContext);
    const user = useContext(UserContext); // Can consume multiple contexts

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
        <button style={buttonStyle}>
            I am a {theme} button. User: {user.name}
        </button>
    );
}


// --- 3. Intermediate Component (doesn't care about the theme, just passes it down) ---

function Toolbar() {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Toolbar</h3>
            <ThemedButton />
        </div>
    );
}


// --- 4. Main App Component (Provides the Context) ---

function App() {
    const [theme, setTheme] = useState('light');
    const [currentUser, setCurrentUser] = useState({ name: 'Alice', isAuthenticated: true });

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const login = () => {
        setCurrentUser({ name: 'Bob', isAuthenticated: true });
    };

    const logout = () => {
        setCurrentUser({ name: 'Guest', isAuthenticated: false });
    };

    return (
        <div>
            <h1>`useContext` Hook</h1>
            <p>
                `useContext` allows you to pass data deeply into the component tree
                without manually passing props down at every level.
            </p>

            {/* Provide the ThemeContext to all components below it */}
            <ThemeContext.Provider value={theme}>
                {/* Provide the UserContext to all components below it */}
                <UserContext.Provider value={currentUser}>
                    <Toolbar />
                    <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
                    {currentUser.isAuthenticated ? (
                        <button onClick={logout}>Logout ({currentUser.name})</button>
                    ) : (
                        <button onClick={login}>Login</button>
                    )}
                </UserContext.Provider>
            </ThemeContext.Provider>

            <hr />
            <h3>Without Context (Prop Drilling Example)</h3>
            <p>
                If we didn't use Context, we would have to pass the theme and user
                props through every intermediate component, even if they don't
                directly use them.
            </p>
            <ToolbarWithoutContext theme={theme} user={currentUser} />
        </div>
    );
}


// --- Prop Drilling Example (for comparison) ---

function ThemedButtonWithoutContext(props) {
    const buttonStyle = {
        background: props.theme === 'dark' ? '#333' : '#eee',
        color: props.theme === 'dark' ? 'white' : 'black',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        margin: '5px'
    };
    return (
        <button style={buttonStyle}>
            I am a {props.theme} button. User: {props.user.name} (via props)
        </button>
    );
}

function ToolbarWithoutContext(props) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Toolbar (Prop Drilling)</h3>
            <ThemedButtonWithoutContext theme={props.theme} user={props.user} />
        </div>
    );
}


export default App;
