# 04 Handling Events

Handling events with React elements is very similar to handling events on DOM elements. There are some syntax differences:

*   React events are named using camelCase, rather than lowercase.
*   With JSX you pass a function as the event handler, rather than a string.

For example, the HTML:

```html
<button onclick="activateLasers()">
  Activate Lasers
</button>
```

is slightly different in React:

```jsx
<button onClick={activateLasers}>
  Activate Lasers
</button>
```

## Passing Arguments to Event Handlers

Inside a loop, it is common to want to pass an extra parameter to an event handler. For example, if `id` is the row ID, either of the following would work:

```jsx
<button onClick={(e) => this.deleteRow(id, e)}>Delete Row</button>
<button onClick={this.deleteRow.bind(this, id)}>Delete Row</button>
```

The two approaches are equivalent.

## `this` in Event Handlers

In JavaScript, class methods are not bound by default. If you forget to bind `this.handleClick` and pass it to `onClick`, `this` will be `undefined` when the function is actually called.

This is not React-specific behavior; it is a part of how functions work in JavaScript. Generally, if you refer to a method without `()` after it, such as `onClick={this.handleClick}`, you should bind that method.

There are a few ways to make sure `this` is bound correctly:

### 1. Bind in Constructor (Recommended)

This is the approach recommended in the official React docs for older class components.

```jsx
class Toggle extends React.Component {
  constructor(props) {
    super(props);
    this.state = {isToggleOn: true};

    // This binding is necessary to make `this` work in the callback
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState(prevState => ({
      isToggleOn: !prevState.isToggleOn
    }));
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.state.isToggleOn ? 'ON' : 'OFF'}
      </button>
    );
  }
}
```

### 2. Public Class Fields Syntax (Arrow Function)

This is a more modern and concise way to handle binding.

```jsx
class Toggle extends React.Component {
  state = {isToggleOn: true};

  // This syntax ensures `this` is bound within handleClick.
  handleClick = () => {
    this.setState(prevState => ({
      isToggleOn: !prevState.isToggleOn
    }));
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.state.isToggleOn ? 'ON' : 'OFF'}
      </button>
    );
  }
}
```

### 3. Use an Arrow Function in the Callback

You can use an arrow function directly in the `onClick` prop.

```jsx
<button onClick={() => this.handleClick()}>
  Click me
</button>
```

The problem with this syntax is that a different callback is created each time the component renders. In most cases, this is fine. However, if this callback is passed as a prop to lower components, those components might do an extra re-rendering.

## Events in Function Components

Handling events in function components is more straightforward, especially with Hooks. You just define a function and pass it to the event handler. There is no `this` to worry about.

```jsx
function MyButton() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
```

