# 18 React Router

React Router is a standard library for routing in React. It enables the navigation among views of various components in a React Application, allows changing the browser URL, and keeps the UI in sync with the URL.

## Why use a Router?

Single-page applications (SPAs) load a single HTML page and dynamically update that page as the user interacts with the application. This provides a fluid user experience, but it means the browser's built-in navigation (back/forward buttons, URL changes) doesn't work as expected without a routing library.

React Router provides:

*   **Declarative Routing:** Define your routes as React components.
*   **Dynamic Routing:** Routes are rendered as part of the application's UI, not configured statically.
*   **Nested Routing:** Routes can be nested, allowing for complex UI layouts.
*   **History Management:** Integrates with the browser's history API to manage URL changes.

## Installation

React Router is not part of the React core library. You need to install it separately:

```bash
npm install react-router-dom
# or
yarn add react-router-dom
```

## Core Components

React Router provides several components to enable routing:

*   `<BrowserRouter>`: Uses the HTML5 history API (pushState, replaceState, and the popstate event) to keep your UI in sync with the URL. This is the recommended router for web applications.
*   `<Routes>`: A new component introduced in React Router v6. It's a wrapper for all your individual `<Route>`s. It will only render the first `<Route>` that matches the current URL.
*   `<Route>`: Renders UI when its path matches the current URL.
    *   `path`: The URL path to match.
    *   `element`: The React element to render when the path matches.
*   `<Link>`: Provides declarative, accessible navigation around your application. It renders an `<a>` tag with a real `href` that points to the resource.
*   `<NavLink>`: A special version of `<Link>` that adds styling attributes to the rendered element when it matches the current URL. Useful for navigation menus.
*   `useNavigate()`: A Hook that lets you programmatically navigate.
*   `useParams()`: A Hook that lets you access URL parameters.

## Basic Example

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h2>Home</h2>;
}

function About() {
  return <h2>About</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
```

## Route Parameters

You can define routes with parameters to capture dynamic segments of the URL.

```jsx
<Route path="/users/:id" element={<UserProfile />} />
```

Inside the `UserProfile` component, you can access the `id` parameter using the `useParams` Hook:

```jsx
import { useParams } from 'react-router-dom';

function UserProfile() {
  let { id } = useParams();
  return <h3>User ID: {id}</h3>;
}
```
