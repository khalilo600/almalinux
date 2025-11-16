# 27 Render Props

The term "render prop" refers to a technique for sharing code between React components using a prop whose value is a function.

A component with a render prop takes a function that returns a React element and calls it instead of implementing its own render logic.

## Why Use Render Props?

*   **Code Reusability:** Share stateful logic between components without using HOCs or duplicating code.
*   **Flexibility:** Provides more explicit control over what is rendered compared to HOCs.
*   **Decoupling:** Separates concerns between the component that provides the data/logic and the component that renders the UI.

## Basic Example

Let's say we have a `Mouse` component that tracks the position of the mouse cursor. We want to reuse this logic in different components to render different things based on the mouse position.

```jsx
import React from 'react';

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
      <div style={{ height: '100%' }} onMouseMove={this.handleMouseMove}>
        {/* Instead of rendering something ourselves,
            we render a prop that is a function. */}
        {this.props.render(this.state)}
      </div>
    );
  }
}

function Cat(props) {
  return (
    <img src="/cat.gif" style={{ position: 'absolute', left: props.mouse.x, top: props.mouse.y }} />
  );
}

class MouseTracker extends React.Component {
  render() {
    return (
      <div>
        <h1>Move the mouse around!</h1>
        <Mouse render={mouse => (
          <Cat mouse={mouse} />
        )}/>
      </div>
    );
  }
}
```

In this example, the `Mouse` component doesn't render anything itself. Instead, it calls the `render` prop with its current state (`{ x, y }`), and the `render` prop (which is a function) returns the `Cat` component, which then renders the cat image at the mouse position.

## Using `children` as a Render Prop

You can also use the `children` prop as a render prop. This is a common pattern because it allows for a more natural nesting in JSX.

```jsx
<Mouse>
  {mouse => (
    <Cat mouse={mouse} />
  )}
</Mouse>
```

## Drawbacks of Render Props

*   **Nested JSX:** Can lead to deeply nested JSX, making the code harder to read and maintain (similar to "wrapper hell" with HOCs).
*   **Prop Naming:** Can lead to confusion if not named clearly.
*   **Performance:** If the render prop function is defined inline, it will be re-created on every render, which can cause unnecessary re-renders of child components. This can be mitigated using `React.PureComponent` or `React.memo`.

## Render Props vs. HOCs vs. Hooks

*   **Render Props:** Provide a function as a prop to share logic. Explicit and flexible.
*   **HOCs:** Wrap a component with another component to share logic. Can lead to wrapper hell.
*   **Hooks:** The modern way to reuse stateful logic in function components. Generally preferred over HOCs and Render Props for most use cases due to their simplicity and directness.

While Hooks have largely superseded HOCs and Render Props for many common use cases, understanding these patterns is still valuable, especially when working with older codebases or specific libraries that utilize them.
