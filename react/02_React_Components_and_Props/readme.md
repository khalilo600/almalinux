# 02 React Components and Props

Components are the building blocks of a React application. They are like JavaScript functions that return React elements. Components let you split the UI into independent, reusable pieces.

## Function and Class Components

There are two main types of components in React:

*   **Function Components:** These are simple JavaScript functions that accept props and return a React element.

    ```jsx
    function Welcome(props) {
      return <h1>Hello, {props.name}</h1>;
    }
    ```

*   **Class Components:** These are ES6 classes that extend `React.Component`. They have more features than function components, such as state and lifecycle methods.

    ```jsx
    class Welcome extends React.Component {
      render() {
        return <h1>Hello, {this.props.name}</h1>;
      }
    }
    ```

With the introduction of Hooks, you can now use state and other React features in function components, so they are generally preferred over class components.

## Props

Props (short for "properties") are how components talk to each other. They are read-only and are passed from parent components to child components.

### Passing Props

You can pass props to a component by adding them as attributes in JSX.

```jsx
const element = <Welcome name="Sara" />; 
```

Inside the `Welcome` component, you can access the `name` prop via `props.name`.

### Composing Components

Components can refer to other components in their output. This lets us use the same component abstraction for any level of detail. A button, a form, a dialog, a screen: in React apps, all of those are commonly expressed as components.

```jsx
function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edite" />
    </div>
  );
}
```

## Rules of Props

*   **Props are Read-Only:** A component must never modify its own props. All React components must act like pure functions with respect to their props.

    *   **Pure function:** A function that always returns the same output for the same input and has no side effects.

*   **Props are passed down:** Data flows from parent to child.

## Extracting Components

Don't be afraid to split components into smaller components.

For example, consider this `Comment` component:

```jsx
function Comment(props) {
  return (
    <div className="Comment">
      <div className="UserInfo">
        <img className="Avatar"
          src={props.author.avatarUrl}
          alt={props.author.name}
        />
        <div className="UserInfo-name">
          {props.author.name}
        </div>
      </div>
      <div className="Comment-text">
        {props.text}
      </div>
      <div className="Comment-date">
        {formatDate(props.date)}
      </div>
    </div>
  );
}
```

We can extract a few components from it. First, we will extract `Avatar`:

```jsx
function Avatar(props) {
  return (
    <img className="Avatar"
      src={props.user.avatarUrl}
      alt={props.user.name}
    />
  );
}
```

Then we can extract `UserInfo`:

```jsx
function UserInfo(props) {
  return (
    <div className="UserInfo">
      <Avatar user={props.user} />
      <div className="UserInfo-name">
        {props.user.name}
      </div>
    </div>
  );
}
```

And finally, we can simplify the `Comment` component:

```jsx
function Comment(props) {
  return (
    <div className="Comment">
      <UserInfo user={props.author} />
      <div className="Comment-text">
        {props.text}
      </div>
      <div className="Comment-date">
        {formatDate(props.date)}
      </div>
    </div>
  );
}
```

