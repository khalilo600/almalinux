
// ----------------------------------------------------------------
// 19_Fetching_Data_from_an_API.jsx
// ----------------------------------------------------------------

import React, { useState, useEffect } from 'react';

/*
 * This file demonstrates how to fetch data from an external API in React
 * using the `useEffect` Hook and the native `fetch` API.
 */


// --- 1. Basic Data Fetching Example ---

function BasicDataFetcher() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []); // Empty dependency array: runs once on mount.

    if (loading) return <div>Loading posts...</div>;
    if (error) return <div style={{ color: 'red' }}>Error: {error.message}</div>;

    return (
        <div>
            <h3>Basic Data Fetching</h3>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <strong>{post.title}</strong>
                        <p>{post.body.substring(0, 50)}...</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}


// --- 2. Data Fetching with Dynamic Parameters and Cleanup ---

function DynamicDataFetcher() {
    const [userId, setUserId] = useState(1);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // AbortController helps to cancel fetch requests if the component unmounts
        // or if the dependency changes before the request completes.
        const abortController = new AbortController();
        const signal = abortController.signal;

        setLoading(true);
        setError(null);
        setUser(null); // Clear previous user data

        const fetchUser = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, { signal });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setUser(data);
            } catch (error) {
                // Check if the error is due to abortion
                if (error.name === 'AbortError') {
                    console.log('Fetch aborted for userId:', userId);
                } else {
                    setError(error);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUser();

        // Cleanup function: abort the fetch request if the component unmounts
        // or if `userId` changes before the current request completes.
        return () => {
            abortController.abort();
        };
    }, [userId]); // Re-run effect whenever `userId` changes.

    return (
        <div>
            <h3>Dynamic Data Fetching with Cleanup</h3>
            <label>
                Enter User ID:
                <input
                    type="number"
                    value={userId}
                    onChange={(e) => setUserId(parseInt(e.target.value) || 1)}
                    min="1"
                    max="10"
                />
            </label>
            {loading && <p>Loading user {userId}...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
            {user && (
                <div>
                    <h4>User Details (ID: {user.id})</h4>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                </div>
            )}
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Fetching Data from an API</h1>
            <BasicDataFetcher />
            <hr />
            <DynamicDataFetcher />
        </div>
    );
}

export default App;
