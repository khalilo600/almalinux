// ----------------------------------------------------------------
// 03_Component_State_and_Lifecycle.jsx
// ----------------------------------------------------------------

import React from 'react';

/*
 * This file demonstrates how class components use state to manage their own data
 * and how they use lifecycle methods to run code at specific points in time.
 *
 * Note: With the introduction of React Hooks, these concepts can now be used in
 * function components as well, which is now the more common approach.
 * This example uses a class component to illustrate the traditional way.
 */


class Clock extends React.Component {
    // 1. The constructor is called when the component is first created.
    constructor(props) {
        super(props); // Always call super(props) first in a constructor.
        // 2. Initialize the component's state. `state` must be an object.
        this.state = {
            date: new Date(),
            counter: 0
        };
    }

    // 3. `componentDidMount` is a lifecycle method that runs after the component
    //    has been rendered to the DOM for the first time.
    //    This is a good place to set up subscriptions, timers, or data fetching.
    componentDidMount() {
        this.timerID = setInterval(
            () => this.tick(),
            1000
        );
        console.log('Clock component mounted and timer started.');
    }

    // 4. `componentWillUnmount` is a lifecycle method that runs just before
    //    the component is removed from the DOM.
    //    This is the perfect place to clean up any subscriptions or timers.
    componentWillUnmount() {
        clearInterval(this.timerID);
        console.log('Clock component unmounted and timer stopped.');
    }

    // A custom method for our component.
    tick() {
        // 5. Use `this.setState()` to update the component's state.
        //    NEVER modify state directly (e.g., this.state.date = new Date()).
        //    `setState` tells React that the state has changed, and React will
        //    then re-render the component.
        this.setState({
            date: new Date()
        });
    }

    // A method to demonstrate updating state based on previous state.
    incrementCounter = () => {
        // If your new state depends on the previous state, pass a function
        // to `setState` instead of an object.
        this.setState((prevState, props) => ({
            counter: prevState.counter + 1
        }));
    }

    // 6. The `render` method is required for all class components.
    //    It should be a "pure" function of props and state.
    render() {
        return (
            <div>
                <h1>State and Lifecycle</h1>
                <h2>It is {this.state.date.toLocaleTimeString()}.</h2>
                <p>Counter: {this.state.counter}</p>
                <button onClick={this.incrementCounter}>
                    Increment Counter
                </button>
            </div>
        );
    }
}


// An App component to demonstrate mounting and unmounting the Clock.
class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = { showClock: true };
    }

    toggleClock = () => {
        this.setState(prevState => ({
            showClock: !prevState.showClock
        }));
    }

    render() {
        return (
            <div>
                <button onClick={this.toggleClock}>
                    {this.state.showClock ? 'Hide Clock' : 'Show Clock'}
                </button>
                <hr />
                {/* The Clock component is conditionally rendered based on `this.state.showClock` */}
                {/* When it's removed, its `componentWillUnmount` will be called. */}
                {/* When it's added, its `componentDidMount` will be called. */}
                {this.state.showClock && <Clock />}
            </div>
        );
    }
}

export default App;
