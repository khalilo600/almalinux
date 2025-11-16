# 03 Component State and Lifecycle

While props allow you to pass data from a parent to a child component, **state** allows a component to manage its own data. State is private and fully controlled by the component.

## State vs. Props

*   **Props:** Passed *into* the component from a parent. The component cannot change its props.
*   **State:** Managed *within* the component. It can change over time, usually in response to user actions. When state changes, the component re-renders.

## Adding State to a Class Component

State can only be used in class components (or in function components using Hooks, which we'll cover later).

To add state to a class component, you set `this.state` in the constructor. `this.state` should be an object.

```jsx
class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = { date: new Date() };
  }

  render() {
    return (
      <div>
        <h1>Hello, world!</h1>
        <h2>It is {this.state.date.toLocaleTimeString()}.</h2>
      </div>
    );
  }
}
```

## Updating State

You should **never** modify state directly, like `this.state.comment = 'Hello'`.

Instead, use the `setState()` method.

```jsx
this.setState({ comment: 'Hello' });
```

`setState()` schedules an update to a component's state object. When state changes, the component responds by re-rendering.

## The Data Flows Down

Parent components can pass state down to child components as props. The child component is not aware that the data it is receiving is from the parent's state.

## Component Lifecycle

In applications with many components, it’s very important to free up resources taken by the components when they are destroyed. We want to set up a timer whenever the `Clock` is rendered to the DOM for the first time. This is called "mounting" in React. We also want to clear that timer whenever the DOM produced by the `Clock` is removed. This is called "unmounting" in React.

We can declare special methods on the component class to run some code when a component mounts and unmounts:

*   `componentDidMount()`: This method runs after the component output has been rendered to the DOM. This is a good place to set up a timer or fetch data.
*   `componentWillUnmount()`: This method is called right before a component is unmounted and destroyed. This is a good place to clean up, like invalidating timers.

### Lifecycle Example

```jsx
class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = { date: new Date() };
  }

  componentDidMount() {
    this.timerID = setInterval(
      () => this.tick(),
      1000
    );
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  tick() {
    this.setState({
      date: new Date()
    });
  }

  render() {
    return (
      <div>
        <h1>Hello, world!</h1>
        <h2>It is {this.state.date.toLocaleTimeString()}.</h2>
      </div>
    );
  }
}
```

### Other Lifecycle Methods

There are other lifecycle methods, but these are the most common ones:

*   `shouldComponentUpdate()`: Lets React know if a component's output is not affected by the current change in state or props.
*   `getSnapshotBeforeUpdate()`: Enables your component to capture some information from the DOM (e.g. scroll position) before it is potentially changed.
*   `componentDidUpdate()`: Called immediately after updating occurs. Not called for the initial render.

With the introduction of Hooks, these lifecycle concepts are handled differently in function components, often in a more intuitive way.

```