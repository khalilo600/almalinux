
// ----------------------------------------------------------------
// 27_Render_Props.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates the "render prop" pattern in React.
 * A component with a render prop takes a function that returns a React element
 * and calls it instead of implementing its own render logic.
 */


// --- 1. Mouse Tracker Component (Provider of Logic) ---
// This component tracks the mouse position and provides it to its children via a render prop.

class Mouse extends React.Component {
    constructor(props) {
        super(props);
        this.handleMouseMove = this.handleMouseMove.bind(this);
        this.state = { x: 0, y: 0 };
    }

    handleMouseMove(event) {
        this.setState({
            x: event.clientX,
            y: event.clientY
        });
    }

    render() {
        return (
            <div style={{ height: '200px', border: '1px solid #ccc', position: 'relative', overflow: 'hidden' }} onMouseMove={this.handleMouseMove}>
                {/* The magic happens here: call the render prop with the current state */}
                {this.props.render(this.state)}
            </div>
        );
    }
}


// --- 2. Cat Component (Consumer of Logic) ---
// This component renders a cat image at the given mouse position.

function Cat(props) {
    return (
        <img
            src="https://www.react.dev/images/docs/dark_cat.png" // Example image
            alt="Cat"
            style={{ position: 'absolute', left: props.mouse.x - 25, top: props.mouse.y - 25, width: '50px', height: '50px' }}
        />
    );
}


// --- 3. Mouse Tracker Example using `render` prop ---

class MouseTracker extends React.Component {
    render() {
        return (
            <div>
                <h2>Mouse Tracker with Render Prop</h2>
                <p>Move your mouse over the box below:</p>
                <Mouse render={mouse => (
                    // The `render` prop is a function that receives the mouse state.
                    <Cat mouse={mouse} />
                )} />
            </div>
        );
    }
}


// --- 4. Using `children` as a Render Prop ---
// The `children` prop can also be a function, making it a render prop.

class PositionLogger extends React.Component {
    constructor(props) {
        super(props);
        this.handleMouseMove = this.handleMouseMove.bind(this);
        this.state = { x: 0, y: 0 };
    }

    handleMouseMove(event) {
        this.setState({
            x: event.clientX,
            y: event.clientY
        });
    }

    render() {
        return (
            <div style={{ height: '150px', border: '1px dashed #999', position: 'relative', overflow: 'hidden', marginTop: '20px' }} onMouseMove={this.handleMouseMove}>
                {/* Call the `children` prop as a function */}
                {this.props.children(this.state)}
            </div>
        );
    }
}

function PositionDisplay() {
    return (
        <div>
            <h2>Position Logger with `children` as Render Prop</h2>
            <p>Move your mouse over the dashed box:</p>
            <PositionLogger>
                {mouse => (
                    <p>The mouse position is ({mouse.x}, {mouse.y})</p>
                )}
            </PositionLogger>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Render Props</h1>
            <MouseTracker />
            <hr />
            <PositionDisplay />
        </div>
    );
}

export default App;
