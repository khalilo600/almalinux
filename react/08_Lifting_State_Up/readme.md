# 08 Lifting State Up

Often, several components need to reflect the same changing data. In such cases, it is recommended to lift the shared state up to their closest common ancestor.

## The Problem

Imagine you have two components that need to share state, but are siblings in the component tree. For example, a temperature input component and a display component that shows if the water would boil at that temperature.

If both components maintain their own state, they will be out of sync.

## The Solution: Lifting State Up

Instead of each component managing its own local state, you can move the state to their closest common parent. The parent component then passes the state down to the child components via props.

The flow looks like this:

1.  **Move the state:** The shared state is moved from the child components to their common parent.
2.  **Pass state down:** The parent passes the state down to the children as props.
3.  **Pass handlers down:** If a child component needs to update the state, the parent provides a callback function (an event handler) as a prop. The child calls this function whenever the state needs to change.

### Example

Let's consider a temperature calculator. We have an `Input` component and a `BoilingVerdict` component.

1.  We create a parent component called `Calculator` that will own the shared state.
2.  The `Calculator` component will render both the `Input` and the `BoilingVerdict`.
3.  The `temperature` state and the `handleTemperatureChange` method are defined in the `Calculator`.
4.  The `temperature` is passed down to both children as a prop.
5.  The `handleTemperatureChange` function is passed down to the `Input` component so it can update the state in the `Calculator`.

```jsx
class Calculator extends React.Component {
  constructor(props) {
    super(props);
    this.handleChange = this.handleChange.bind(this);
    this.state = {temperature: '', scale: 'c'};
  }

  handleChange(e) {
    this.setState({temperature: e.target.value});
  }

  render() {
    const temperature = this.state.temperature;
    return (
      <fieldset>
        <legend>Enter temperature in Celsius:</legend>
        <input
          value={temperature}
          onChange={this.handleChange} />
        <BoilingVerdict
          celsius={parseFloat(temperature)} />
      </fieldset>
    );
  }
}

function BoilingVerdict(props) {
  if (props.celsius >= 100) {
    return <p>The water would boil.</p>;
  }
  return <p>The water would not boil.</p>;
}
```

Now, both child components are in sync. When the user types in the input, the `Calculator`'s state is updated, and both the `Input` and the `BoilingVerdict` are re-rendered with the new temperature value.

This pattern is very common in React applications and is the primary way to manage state between multiple components. There is a "single source of truth" for any data that changes in a React application.

```