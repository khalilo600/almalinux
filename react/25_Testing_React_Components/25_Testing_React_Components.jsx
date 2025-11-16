// ----------------------------------------------------------------
// 25_Testing_React_Components.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file provides conceptual examples of how to test React components
 * using Jest and React Testing Library.
 *
 * To run these tests, you would typically have a React project set up
 * (e.g., with Create React App) and create separate test files (e.g., `MyComponent.test.jsx`).
 *
 * This file itself is NOT a test file, but contains components and
 * comments explaining how they would be tested.
 */


// --- Component 1: A simple Button ---
// How to test:
// 1. Renders with correct text.
// 2. Calls onClick prop when clicked.

function Button({ onClick, children }) {
    return (
        <button onClick={onClick} style={{ padding: '8px 15px', margin: '5px', cursor: 'pointer' }}>
            {children}
        </button>
    );
}

/*
// Example Test File: Button.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button'; // Assuming Button.jsx is in the same directory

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
*/


// --- Component 2: A Counter with state ---
// How to test:
// 1. Renders initial count.
// 2. Increments count when button is clicked.

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Counter Component</h3>
            <p>Count: {count}</p>
            <Button onClick={() => setCount(count + 1)}>Increment</Button>
            <Button onClick={() => setCount(count - 1)}>Decrement</Button>
        </div>
    );
}

/*
// Example Test File: Counter.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('renders initial count of 0', () => {
  render(<Counter />);
  const countElement = screen.getByText(/count: 0/i);
  expect(countElement).toBeInTheDocument();
});

test('increments count when Increment button is clicked', () => {
  render(<Counter />);
  const incrementButton = screen.getByText(/increment/i);
  fireEvent.click(incrementButton);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});

test('decrements count when Decrement button is clicked', () => {
  render(<Counter />);
  const decrementButton = screen.getByText(/decrement/i);
  fireEvent.click(decrementButton);
  expect(screen.getByText(/count: -1/i)).toBeInTheDocument();
});
*/


// --- Component 3: A Form with input ---
// How to test:
// 1. Renders initial input value.
// 2. Updates input value on change.
// 3. Submits form with correct data.

function UserForm({ onSubmit }) {
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(username);
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>User Form</h3>
            <label htmlFor="username-input">Username:</label>
            <input
                id="username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <Button type="submit">Submit</Button>
        </form>
    );
}

/*
// Example Test File: UserForm.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import UserForm from './UserForm';

test('updates username on input change', () => {
  render(<UserForm onSubmit={() => {}} />);
  const usernameInput = screen.getByLabelText(/username:/i);
  fireEvent.change(usernameInput, { target: { value: 'testuser' } });
  expect(usernameInput.value).toBe('testuser');
});

test('calls onSubmit with correct username when form is submitted', () => {
  const handleSubmit = jest.fn();
  render(<UserForm onSubmit={handleSubmit} />);
  const usernameInput = screen.getByLabelText(/username:/i);
  fireEvent.change(usernameInput, { target: { value: 'testuser' } });
  fireEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(handleSubmit).toHaveBeenCalledTimes(1);
  expect(handleSubmit).toHaveBeenCalledWith('testuser');
});
*/


function App() {
    const handleFormSubmit = (username) => {
        alert(`Form submitted with username: ${username}`);
    };

    return (
        <div>
            <h1>Testing React Components</h1>
            <p>
                This file contains components and comments explaining how they would be tested
                using Jest and React Testing Library.
            </p>
            <p><em>(To run actual tests, you need a React project setup with a test runner.)</em></p>
            <hr />
            <Counter />
            <hr />
            <UserForm onSubmit={handleFormSubmit} />
        </div>
    );
}

export default App;
