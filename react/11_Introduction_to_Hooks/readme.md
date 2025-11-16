# 11 Introduction to Hooks

Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class.

## Why Hooks?

Before Hooks, if you wanted to add state to a component, you had to convert it from a function component to a class component. Hooks allow you to use state and other React features in function components.

Hooks solve a wide variety of seemingly unconnected problems in React that we’ve encountered over five years of writing and maintaining tens of thousands of components. Whether you’re learning React, use it daily, or even prefer a different library with a similar component model, you might recognize some of these problems.

*   **It’s hard to reuse stateful logic between components:** React doesn’t offer a way to “attach” reusable behavior to a component (for example, connecting it to a store). Patterns like render props and higher-order components try to solve this, but they are cumbersome. With Hooks, you can extract stateful logic from a component so it can be tested independently and reused. Hooks allow you to reuse stateful logic without changing your component hierarchy.

*   **Complex components become hard to understand:** We’ve often had to maintain components that started out simple but grew into an unmanageable mess of stateful logic and side effects. Each lifecycle method often contains a mix of unrelated logic. For example, components might perform some data fetching in `componentDidMount` and `componentDidUpdate`. However, the same `componentDidMount` method might also contain some unrelated logic that sets up event listeners, with cleanup performed in `componentWillUnmount`. Related code that changes together gets split apart, but completely unrelated code ends up combined in a single method. Hooks let you split one component into smaller functions based on what pieces are related (such as setting up a subscription or fetching data), rather than forcing a split based on lifecycle methods.

*   **Classes confuse both people and machines:** In addition to making code reuse and code organization more difficult, we’ve found that classes can be a large barrier to learning React. You have to understand how `this` works in JavaScript, which is very different from how it works in most languages. You have to remember to bind the event handlers. Without modern syntax proposals, the code is very verbose.

## The Rules of Hooks

There are two important rules you must follow when using Hooks:

1.  **Only call Hooks at the top level.** Don’t call Hooks inside loops, conditions, or nested functions. This ensures that Hooks are called in the same order each time a component renders, which allows React to correctly preserve the state of Hooks between multiple `useState` and `useEffect` calls.

2.  **Only call Hooks from React function components.** Don’t call Hooks from regular JavaScript functions. (There is just one other valid place to call Hooks — your own custom Hooks. We’ll learn about them in a future lesson.)

## Common Hooks

React provides a few built-in Hooks. The most common ones are:

*   `useState`: Lets you add state to a function component.
*   `useEffect`: Lets you perform side effects in a function component (e.g., data fetching, subscriptions, manually changing the DOM).
*   `useContext`: Lets you subscribe to React context without introducing nesting.

We will explore these Hooks in detail in the upcoming lessons.
