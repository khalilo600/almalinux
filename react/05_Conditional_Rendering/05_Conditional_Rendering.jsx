// ----------------------------------------------------------------
// 05_Conditional_Rendering.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates various ways to conditionally render content in React.
 */


// --- Supporting Components ---

function UserGreeting() {
    return <h1>Welcome back!</h1>;
}

function GuestGreeting() {
    return <h1>Please sign up.</h1>;
}

function LoginButton(props) {
    return (
        <button onClick={props.onClick}>
            Login
        </button>
    );
}

function LogoutButton(props) {
    return (
        <button onClick={props.onClick}>
            Logout
        </button>
    );
}


// --- 1. Conditional Rendering with `if` ---

function Greeting(props) {
    const isLoggedIn = props.isLoggedIn;
    if (isLoggedIn) {
        return <UserGreeting />;
    }
    return <GuestGreeting />;
}


// --- Main Component to Demonstrate All Techniques ---

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showWarning, setShowWarning] = useState(true);
    const unreadMessages = ['React is awesome!', 'Check your email'];
    // const unreadMessages = []; // Try with an empty array

    const handleLoginClick = () => setIsLoggedIn(true);
    const handleLogoutClick = () => setIsLoggedIn(false);
    const toggleWarning = () => setShowWarning(!showWarning);

    // --- 2. Using Element Variables ---
    let button;
    if (isLoggedIn) {
        button = <LogoutButton onClick={handleLogoutClick} />;
    } else {
        button = <LoginButton onClick={handleLoginClick} />;
    }

    return (
        <div>
            <h1>Conditional Rendering</h1>

            <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
                <h3>Example 1: Using an `if` statement</h3>
                <Greeting isLoggedIn={isLoggedIn} />
            </div>

            <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
                <h3>Example 2: Using Element Variables</h3>
                {button}
            </div>

            <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
                <h3>Example 3: Inline `if` with Logical `&&` Operator</h3>
                {/* This message only shows if there are unread messages. */}
                {unreadMessages.length > 0 &&
                    <h2>
                        You have {unreadMessages.length} unread messages.
                    </h2>
                }
            </div>

            <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
                <h3>Example 4: Inline `if-else` with Ternary Operator</h3>
                <p>The user is <b>{isLoggedIn ? 'currently' : 'not'}</b> logged in.</p>
            </div>

            <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
                <h3>Example 5: Preventing a Component from Rendering</h3>
                <WarningBanner warn={showWarning} />
                <button onClick={toggleWarning}>
                    {showWarning ? 'Hide' : 'Show'} Warning
                </button>
            </div>
        </div>
    );
}

// A component that returns `null` to hide itself.
function WarningBanner(props) {
    if (!props.warn) {
        return null;
    }

    return (
        <div style={{ backgroundColor: 'yellow', padding: '10px', marginBottom: '10px' }}>
            Warning!
        </div>
    );
}

export default App;
