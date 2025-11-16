// ----------------------------------------------------------------
// 17_Custom_Hooks.jsx
// ----------------------------------------------------------------

import React, { useState, useEffect } from 'react';

/*
 * This file demonstrates how to create and use Custom Hooks.
 * Custom Hooks are JavaScript functions whose names start with "use"
 * and that may call other Hooks. They allow you to reuse stateful logic.
 */


// --- Mock Chat API (for demonstration purposes) ---
const ChatAPI = {
    listeners: {},
    subscribeToFriendStatus(friendID, callback) {
        console.log(`Subscribing to friend ${friendID} status.`);
        this.listeners[friendID] = callback;
        // Simulate async status update
        setTimeout(() => {
            const isOnline = friendID % 2 === 0; // Even IDs are online
            callback({ isOnline });
        }, 1000);
    },
    unsubscribeFromFriendStatus(friendID, callback) {
        console.log(`Unsubscribing from friend ${friendID} status.`);
        delete this.listeners[friendID];
    },
    getFriendStatus(friendID) {
        // Simulate fetching current status
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ isOnline: friendID % 2 === 0 });
            }, 500);
        });
    }
};


// --- 1. Custom Hook: `useFriendStatus` ---
// This custom hook encapsulates the logic for subscribing to a friend's online status.

function useFriendStatus(friendID) {
    const [isOnline, setIsOnline] = useState(null);

    useEffect(() => {
        function handleStatusChange(status) {
            setIsOnline(status.isOnline);
        }

        ChatAPI.subscribeToFriendStatus(friendID, handleStatusChange);

        // The cleanup function runs when the component unmounts or before the effect re-runs.
        return () => {
            ChatAPI.unsubscribeFromFriendStatus(friendID, handleStatusChange);
        };
    }, [friendID]); // Re-run effect only if friendID changes.

    return isOnline;
}


// --- 2. Component using `useFriendStatus` ---

function FriendListItem(props) {
    const isOnline = useFriendStatus(props.friend.id);

    if (isOnline === null) {
        return <li>Loading...</li>;
    }
    return (
        <li style={{ color: isOnline ? 'green' : 'red' }}>
            {props.friend.name} - {isOnline ? 'Online' : 'Offline'}
        </li>
    );
}


// --- 3. Another Custom Hook: `useWindowWidth` ---
// This hook tracks the window's width.

function useWindowWidth() {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []); // Empty dependency array: runs once on mount, cleans up on unmount.

    return width;
}


// --- 4. Component using `useWindowWidth` ---

function WindowSizeDisplay() {
    const width = useWindowWidth();
    return (
        <div>
            <h3>Window Size Display</h3>
            <p>Window width: {width}px</p>
        </div>
    );
}


// --- 5. Custom Hook calling another Custom Hook: `useBreakPoint` ---

function useBreakPoint() {
    const width = useWindowWidth(); // Calls useWindowWidth custom hook
    if (width < 768) {
        return 'small';
    } else if (width < 1024) {
        return 'medium';
    } else {
        return 'large';
    }
}

function BreakPointDisplay() {
    const breakpoint = useBreakPoint();
    return (
        <div>
            <h3>Breakpoint Display</h3>
            <p>Current breakpoint: {breakpoint}</p>
        </div>
    );
}


function App() {
    const friends = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
    ];

    return (
        <div>
            <h1>Custom Hooks</h1>
            <p>Custom Hooks allow you to reuse stateful logic across components.</p>

            <h2>Friend Status:</h2>
            <ul>
                {friends.map(friend => (
                    <FriendListItem key={friend.id} friend={friend} />
                ))}
            </ul>

            <hr />
            <WindowSizeDisplay />
            <hr />
            <BreakPointDisplay />
        </div>
    );
}

export default App;
