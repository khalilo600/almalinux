// ----------------------------------------------------------------
// 18_React_Router.jsx
// ----------------------------------------------------------------

import React from 'react';
// Import necessary components from react-router-dom
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useParams,
    useNavigate,
    NavLink
} from 'react-router-dom';

/*
 * This file demonstrates the basic usage of React Router for navigation
 * in a Single-Page Application (SPA).
 *
 * To run this example, you would typically install react-router-dom:
 * `npm install react-router-dom` or `yarn add react-router-dom`
 */


// --- 1. Basic Components for Different Routes ---

function Home() {
    return (
        <div>
            <h2>Home</h2>
            <p>Welcome to the home page!</p>
        </div>
    );
}

function About() {
    return (
        <div>
            <h2>About</h2>
            <p>This is the about page.</p>
        </div>
    );
}

function Contact() {
    return (
        <div>
            <h2>Contact</h2>
            <p>Feel free to contact us!</p>
        </div>
    );
}


// --- 2. Component with Route Parameters ---

function UserProfile() {
    // `useParams` hook allows access to URL parameters.
    let { userId } = useParams();
    return (
        <div>
            <h2>User Profile</h2>
            <p>Displaying profile for user ID: <strong>{userId}</strong></p>
        </div>
    );
}


// --- 3. Component with Programmatic Navigation ---

function Dashboard() {
    let navigate = useNavigate();

    const goToHome = () => {
        navigate('/'); // Navigates to the home page
    };

    const goToUser = (id) => {
        navigate(`/users/${id}`); // Navigates to a specific user profile
    };

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome to your dashboard!</p>
            <button onClick={goToHome}>Go to Home</button>
            <button onClick={() => goToUser(123)}>View User 123</button>
        </div>
    );
}


// --- Main App Component ---

function App() {
    return (
        // BrowserRouter should wrap your entire application.
        <Router>
            <div>
                <h1>React Router Example</h1>

                {/* Navigation Links */}
                <nav>
                    <ul style={{ listStyleType: 'none', padding: 0 }}>
                        <li style={{ display: 'inline', marginRight: '10px' }}>
                            {/* `Link` is used for client-side navigation without full page reloads. */}
                            <Link to="/">Home</Link>
                        </li>
                        <li style={{ display: 'inline', marginRight: '10px' }}>
                            <NavLink
                                to="/about"
                                style={({ isActive }) => ({ color: isActive ? 'green' : 'blue' })}
                            >
                                About
                            </NavLink>
                        </li>
                        <li style={{ display: 'inline', marginRight: '10px' }}>
                            <Link to="/contact">Contact</Link>
                        </li>
                        <li style={{ display: 'inline', marginRight: '10px' }}>
                            <Link to="/users/456">User 456 Profile</Link>
                        </li>
                        <li style={{ display: 'inline', marginRight: '10px' }}>
                            <Link to="/dashboard">Dashboard</Link>
                        </li>
                    </ul>
                </nav>

                <hr />

                {/* Routes define which component to render based on the URL. */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    {/* Route with a parameter `:userId` */}
                    <Route path="/users/:userId" element={<UserProfile />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    {/* Catch-all route for 404 Not Found */}
                    <Route path="*" element={<h2>404 Not Found</h2>} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
