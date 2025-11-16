# 25 Testing React Components

Testing is an essential part of building robust and reliable React applications. It helps ensure that your components behave as expected and that changes don't introduce regressions.

## Testing Libraries

The React ecosystem offers several popular testing libraries:

*   **Jest:** A JavaScript testing framework maintained by Facebook. It's often used for unit testing and comes with features like assertion library, mocking, and test runners. It's typically configured out-of-the-box with Create React App.
*   **React Testing Library:** A set of utilities that help you test React components in a way that resembles how users interact with your application. Its guiding principle is to "test components the way users use them."
*   **Enzyme:** A JavaScript testing utility for React that makes it easier to assert, manipulate, and traverse your React Components' output. (Less common with modern React and Hooks).

This lesson will focus on **Jest** and **React Testing Library**, as they are the recommended combination for modern React testing.

## Types of Tests

*   **Unit Tests:** Test individual components or small, isolated units of code in isolation.
*   **Integration Tests:** Test how multiple components or units work together.
*   **End-to-End (E2E) Tests:** Test the entire application flow from a user's perspective, often using tools like Cypress or Playwright.

## Setting up Testing Environment (Create React App)

If you use Create React App, Jest and React Testing Library are already configured for you. You can simply create files with `.test.js` or `.spec.js` extensions, and Jest will find and run them.

## Writing Tests with React Testing Library and Jest

### Basic Component Test

Let's say you have a simple `Button` component:

```jsx
// Button.jsx
import React from 'react';

function Button({ onClick, children }) {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
```

Here's how you might test it:

```jsx
// Button.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

test('renders button with correct text', () => {
  render(<Button>Click Me</Button>);
  const buttonElement = screen.getByText(/click me/i);
  expect(buttonElement).toBeInTheDocument();
});

test('calls onClick prop when clicked', () => {
  const handleClick = jest.fn(); // Create a mock function
  render(<Button onClick={handleClick}>Click Me</Button>);
  const buttonElement = screen.getByText(/click me/i);
  fireEvent.click(buttonElement); // Simulate a click event
  expect(handleClick).toHaveBeenCalledTimes(1); // Assert that the mock function was called
});
```

### Testing State Updates

```jsx
// Counter.jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
```

```jsx
// Counter.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increments count when button is clicked', () => {
  render(<Counter />);
  const countElement = screen.getByText(/count: 0/i);
  expect(countElement).toBeInTheDocument();

  const incrementButton = screen.getByText(/increment/i);
  fireEvent.click(incrementButton);

  const updatedCountElement = screen.getByText(/count: 1/i);
  expect(updatedCountElement).toBeInTheDocument();
});
```

## Best Practices

*   **Test user behavior, not implementation details:** Focus on what the user sees and interacts with, rather than internal component state or methods.
*   **Use `screen` queries:** Prefer `getByRole`, `getByLabelText`, `getByText`, etc., over `getByTestId` or `querySelector`. This makes your tests more robust to UI changes.
*   **Avoid `snapshot` tests for complex components:** While useful for simple components, they can become brittle and hard to maintain for larger UIs.
*   **Mock external dependencies:** For API calls or other external services, mock them to ensure your tests are fast and isolated.
*   **Keep tests small and focused:** Each test should ideally cover a single piece of functionality.

```