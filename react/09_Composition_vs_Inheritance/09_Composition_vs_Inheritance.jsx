// ----------------------------------------------------------------
// 09_Composition_vs_Inheritance.jsx
// ----------------------------------------------------------------

import React from 'react';

/*
 * This file demonstrates React's powerful composition model.
 * React recommends using composition instead of inheritance to reuse code between components.
 */


// --- 1. Containment with `props.children` ---
// Some components don't know their children ahead of time. They can use the special
// `children` prop to pass children directly into their output.

function FancyBorder(props) {
    return (
        <div style={{ border: `2px solid ${props.color || 'blue'}`, padding: '15px', margin: '10px' }}>
            {/* `props.children` contains whatever was nested inside the <FancyBorder> tag */}
            {props.children}
        </div>
    );
}

function ContainmentExample() {
    return (
        <FancyBorder color="green">
            {/* These elements are passed as `props.children` to FancyBorder */}
            <h1 className="Dialog-title">Welcome</h1>
            <p className="Dialog-message">
                Thank you for visiting our spacecraft!
            </p>
        </FancyBorder>
    );
}


// --- 2. Specialization ---
// Sometimes you want a component to be a "special case" of another component.
// This is achieved by composing a more generic component and configuring it with props.

// A generic `Dialog` component
function Dialog(props) {
    return (
        <FancyBorder color="purple">
            <h1 className="Dialog-title">{props.title}</h1>
            <p className="Dialog-message">{props.message}</p>
        </FancyBorder>
    );
}

// A "specialized" component that uses the generic `Dialog`.
function WelcomeDialog() {
    return (
        <Dialog
            title="Welcome"
            message="This is a specialized WelcomeDialog, created using composition."
        />
    );
}

function WarningDialog() {
    return (
        <Dialog
            title="Warning!"
            message="This is a specialized WarningDialog."
        />
    );
}


// --- 3. Combining Containment and Specialization ---
// You can also have dedicated "holes" for content by using multiple props.

function SplitPane(props) {
    return (
        <div style={{ display: 'flex' }}>
            <div style={{ flex: 1, padding: '10px', borderRight: '1px solid #ccc' }}>
                {props.left}
            </div>
            <div style={{ flex: 1, padding: '10px' }}>
                {props.right}
            </div>
        </div>
    );
}

function SplitPaneExample() {
    return (
        <SplitPane
            left={
                <div>This is the left pane.</div>
            }
            right={
                <div>This is the right pane.</div>
            }
        />
    );
}


function App() {
    return (
        <div>
            <h1>Composition vs. Inheritance</h1>

            <h2>1. Containment Example</h2>
            <ContainmentExample />

            <h2>2. Specialization Example</h2>
            <WelcomeDialog />
            <WarningDialog />

            <h2>3. Split Pane Example</h2>
            <SplitPaneExample />
        </div>
    );
}

export default App;
