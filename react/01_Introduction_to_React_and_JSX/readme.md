# 01 Introduction to React and JSX

## What is React?

React is a JavaScript library for building user interfaces. It was developed by Facebook and is now open-source.

React is not a framework, it's a library. This means it only handles the "view" layer of an application. It is used to build single-page applications and mobile applications.

### Key Features of React

*   **Component-Based:** React is all about building encapsulated components that manage their own state, then composing them to make complex UIs.
*   **Declarative:** You tell React what you want the UI to look like, and React will figure out how to update the DOM to match that state. This is in contrast to "imperative" programming where you manually manipulate the DOM.
*   **Learn Once, Write Anywhere:** React can be used to build web applications, mobile applications (with React Native), and even desktop applications (with Electron).

## What is JSX?

JSX stands for JavaScript XML. It is a syntax extension for JavaScript that looks similar to HTML. It is used with React to describe what the UI should look like.

JSX is not required to use React, but it is the recommended way to write React components.

### Why JSX?

React embraces the fact that rendering logic is inherently coupled with other UI logic: how events are handled, how the state changes over time, and how the data is prepared for display.

Instead of artificially separating technologies by putting markup and logic in separate files, React separates concerns with loosely coupled units called "components" that contain both.

### JSX Example

```jsx
const name = 'Josh Perez';
const element = <h1>Hello, {name}</h1>;

ReactDOM.render(
  element,
  document.getElementById('root')
);
```

In this example, `<h1>Hello, {name}</h1>` is JSX. It is not a string and it is not HTML. It gets compiled into a `React.createElement()` call.

### Embedding Expressions in JSX

You can embed any JavaScript expression in JSX by wrapping it in curly braces.

```jsx
function formatName(user) {
  return user.firstName + ' ' + user.lastName;
}

const user = {
  firstName: 'Harper',
  lastName: 'Perez'
};

const element = (
  <h1>
    Hello, {formatName(user)}!
  </h1>
);
```

## Setting up a React Environment

To run React code, you typically need a development environment. The easiest way to get started is by using [Create React App](https://create-react-app.dev/), which sets up a complete React application with a build pipeline.

```bash
npx create-react-app my-react-app
cd my-react-app
npm start
```
