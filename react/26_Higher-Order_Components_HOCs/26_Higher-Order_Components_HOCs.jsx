// ----------------------------------------------------------------
// 26_Higher-Order_Components_HOCs.jsx
// ----------------------------------------------------------------

import React, { useEffect, useState } from 'react';

/*
 * This file demonstrates the concept of Higher-Order Components (HOCs).
 * A HOC is a function that takes a component and returns a new component with enhanced functionality.
 */


// --- 1. Simple HOC: `withLogger` ---
// This HOC logs when the wrapped component mounts and unmounts.

function withLogger(WrappedComponent) {
    // Return a new functional component that wraps the original.
    function WithLogger(props) {
        useEffect(() => {
            console.log(`${WrappedComponent.displayName || WrappedComponent.name} mounted.`);
            return () => {
                console.log(`${WrappedComponent.displayName || WrappedComponent.name} unmounted.`);
            };
        }, []); // Empty dependency array means it runs once on mount and cleanup on unmount.

        // Render the WrappedComponent, passing all props through.
        return <WrappedComponent {...props} />;
    }

    // Give the HOC a display name for easier debugging in React DevTools.
    WithLogger.displayName = `WithLogger(${WrappedComponent.displayName || WrappedComponent.name})`;
    return WithLogger;
}


// --- Component to be wrapped ---
const MySimpleComponent = (props) => {
    return <p>Hello, {props.name}!</p>;
};
MySimpleComponent.displayName = 'MySimpleComponent'; // Set display name for HOC logging

// Apply the HOC
const MySimpleComponentWithLogger = withLogger(MySimpleComponent);


// --- 2. HOC for Data Fetching: `withData` ---
// This HOC fetches data and passes it as a prop to the wrapped component.

function withData(WrappedComponent, dataSourceUrl) {
    return function WithData(props) {
        const [data, setData] = useState(null);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);

        useEffect(() => {
            const fetchData = async () => {
                try {
                    const response = await fetch(dataSourceUrl);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const result = await response.json();
                    setData(result);
                } catch (err) {
                    setError(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchData();
        }, [dataSourceUrl]); // Re-fetch if URL changes

        if (loading) return <div>Loading data...</div>;
        if (error) return <div style={{ color: 'red' }}>Error: {error.message}</div>;

        // Pass the fetched data as a prop to the WrappedComponent
        return <WrappedComponent data={data} {...props} />;
    };
}

// --- Component to display fetched data ---
const UserList = ({ data }) => {
    return (
        <div>
            <h3>User List</h3>
            <ul>
                {data && data.map(user => (
                    <li key={user.id}>{user.name} ({user.email})</li>
                ))}
            </ul>
        </div>
    );
};
UserList.displayName = 'UserList';

// Apply the HOC to fetch user data
const UserListWithData = withData(UserList, 'https://jsonplaceholder.typicode.com/users?_limit=3');


// --- Main App Component ---

function App() {
    const [showLoggerComponent, setShowLoggerComponent] = useState(true);

    return (
        <div>
            <h1>Higher-Order Components (HOCs)</h1>
            <p>HOCs are functions that take a component and return a new component with enhanced functionality.</p>

            <h2>1. `withLogger` HOC Example</h2>
            <button onClick={() => setShowLoggerComponent(!showLoggerComponent)}>
                {showLoggerComponent ? 'Hide' : 'Show'} Logger Component
            </button>
            {showLoggerComponent && <MySimpleComponentWithLogger name="Alice" />}
            <p><em>(Check your browser console for mount/unmount logs)</em></p>

            <hr />

            <h2>2. `withData` HOC Example</h2>
            <UserListWithData />
        </div>
    );
}

export default App;
