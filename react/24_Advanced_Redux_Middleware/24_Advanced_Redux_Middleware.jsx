// ----------------------------------------------------------------
// 24_Advanced_Redux_Middleware.jsx
// ----------------------------------------------------------------

import React from 'react';
import { createStore, applyMiddleware } from 'redux';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { thunk } from 'redux-thunk'; // Requires `npm install redux-thunk`
import { createLogger } from 'redux-logger'; // Requires `npm install redux-logger`

/*
 * This file demonstrates the use of Redux Middleware, specifically Redux Thunk
 * for asynchronous operations and Redux Logger for debugging.
 */


// --- 1. Redux Store Setup ---

// Action Types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

// Action Creators
function increment() {
    return { type: INCREMENT };
}

function decrement() {
    return { type: DECREMENT };
}

// Async Action Creator (Thunk)
// This action creator returns a function instead of a plain action object.
// Redux Thunk middleware intercepts this function and calls it with `dispatch` and `getState`.
const fetchUser = (id) => {
    return async (dispatch, getState) => {
        dispatch({ type: FETCH_USER_REQUEST }); // Dispatch a request action

        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const user = await response.json();
            dispatch({ type: FETCH_USER_SUCCESS, payload: user }); // Dispatch success action with data
        } catch (error) {
            dispatch({ type: FETCH_USER_FAILURE, payload: error.message }); // Dispatch failure action
        }
    };
};


// Reducer
const initialState = {
    count: 0,
    user: null,
    loading: false,
    error: null
};

function rootReducer(state = initialState, action) {
    switch (action.type) {
        case INCREMENT:
            return { ...state, count: state.count + 1 };
        case DECREMENT:
            return { ...state, count: state.count - 1 };
        case FETCH_USER_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_USER_SUCCESS:
            return { ...state, loading: false, user: action.payload };
        case FETCH_USER_FAILURE:
            return { ...state, loading: false, user: null, error: action.payload };
        default:
            return state;
    }
}

// --- 2. Apply Middleware ---
// `applyMiddleware` enhances the store with middleware capabilities.
// `thunk` allows async actions. `logger` logs actions and state changes to console.
const logger = createLogger(); // Initialize Redux Logger
const store = createStore(rootReducer, applyMiddleware(thunk, logger));


// --- 3. React Components Connected to Redux ---

function Counter() {
    const count = useSelector(state => state.count);
    const dispatch = useDispatch();

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '5px' }}>
            <h3>Counter</h3>
            <p>Count: {count}</p>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
        </div>
    );
}

function UserFetcher() {
    const user = useSelector(state => state.user);
    const loading = useSelector(state => state.loading);
    const error = useSelector(state => state.error);
    const dispatch = useDispatch();

    const [userId, setUserId] = React.useState(1);

    const handleFetchUser = () => {
        dispatch(fetchUser(userId));
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '5px' }}>
            <h3>Fetch User with Redux Thunk</h3>
            <label>
                User ID (1-10):
                <input
                    type="number"
                    value={userId}
                    onChange={(e) => setUserId(parseInt(e.target.value) || 1)}
                    min="1"
                    max="10"
                />
            </label>
            <button onClick={handleFetchUser} disabled={loading}>
                {loading ? 'Fetching...' : 'Fetch User'}
            </button>

            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            {user && (
                <div>
                    <h4>User Details:</h4>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>
            )}
        </div>
    );
}


// --- Main App Component ---

function App() {
    return (
        <Provider store={store}>
            <div>
                <h1>Advanced Redux: Middleware</h1>
                <p>
                    Middleware provides a way to intercept actions before they reach the reducer.
                    This example uses Redux Thunk for async operations and Redux Logger for console output.
                </p>
                <Counter />
                <UserFetcher />
                <p><em>Open your browser's console to see Redux Logger output.</em></p>
            </div>
        </Provider>
    );
}

export default App;
