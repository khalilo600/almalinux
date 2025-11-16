// ----------------------------------------------------------------
// 22_Redux_Store_Actions_and_Reducers.jsx
// ----------------------------------------------------------------

import React from 'react';
import { createStore, combineReducers } from 'redux'; // Requires `npm install redux`

/*
 * This file demonstrates the core Redux concepts: Store, Actions, and Reducers.
 * It builds upon the previous introduction to Redux.
 */


// --- 1. Action Types (Constants) ---
// It's a good practice to define action types as constants to avoid typos.
const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';
const SET_VISIBILITY_FILTER = 'SET_VISIBILITY_FILTER';

const VisibilityFilters = {
    SHOW_ALL: 'SHOW_ALL',
    SHOW_COMPLETED: 'SHOW_COMPLETED',
    SHOW_ACTIVE: 'SHOW_ACTIVE'
};


// --- 2. Action Creators ---
// Functions that create and return action objects.
function addTodo(text) {
    return {
        type: ADD_TODO,
        payload: {
            id: Date.now(), // Simple unique ID generation
            text,
            completed: false
        }
    };
}

function toggleTodo(id) {
    return {
        type: TOGGLE_TODO,
        payload: { id }
    };
}

function setVisibilityFilter(filter) {
    return {
        type: SET_VISIBILITY_FILTER,
        payload: { filter }
    };
}


// --- 3. Reducers ---
// Pure functions that take the current state and an action, and return the new state.

// Reducer for managing the list of todos
function todosReducer(state = [], action) {
    switch (action.type) {
        case ADD_TODO:
            return [
                ...state,
                action.payload
            ];
        case TOGGLE_TODO:
            return state.map(todo =>
                todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
            );
        default:
            return state;
    }
}

// Reducer for managing the visibility filter
function visibilityFilterReducer(state = VisibilityFilters.SHOW_ALL, action) {
    switch (action.type) {
        case SET_VISIBILITY_FILTER:
            return action.payload.filter;
        default:
            return state;
    }
}

// --- 4. Combining Reducers ---
// As your app grows, you'll have multiple reducers. `combineReducers` turns
// an object whose values are different reducing functions into a single reducing function.
const rootReducer = combineReducers({
    todos: todosReducer,
    visibilityFilter: visibilityFilterReducer
});


// --- 5. The Redux Store ---
// Create the store, passing the root reducer.
const store = createStore(rootReducer);


// --- React Component to Interact with the Redux Store ---

function ReduxApp() {
    const [currentTodos, setCurrentTodos] = React.useState(store.getState().todos);
    const [currentFilter, setCurrentFilter] = React.useState(store.getState().visibilityFilter);
    const [newTodoText, setNewTodoText] = React.useState('');

    React.useEffect(() => {
        // Subscribe to store changes
        const unsubscribe = store.subscribe(() => {
            setCurrentTodos(store.getState().todos);
            setCurrentFilter(store.getState().visibilityFilter);
            console.log('Redux state updated:', store.getState());
        });
        return () => unsubscribe(); // Unsubscribe on component unmount
    }, []);

    const getVisibleTodos = (todos, filter) => {
        switch (filter) {
            case VisibilityFilters.SHOW_ALL:
                return todos;
            case VisibilityFilters.SHOW_COMPLETED:
                return todos.filter(todo => todo.completed);
            case VisibilityFilters.SHOW_ACTIVE:
                return todos.filter(todo => !todo.completed);
            default:
                throw new Error('Unknown filter: ' + filter);
        }
    };

    const visibleTodos = getVisibleTodos(currentTodos, currentFilter);

    return (
        <div>
            <h1>Redux Store, Actions, and Reducers</h1>

            {/* Add Todo */}
            <input
                type="text"
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="Add new todo"
            />
            <button onClick={() => {
                store.dispatch(addTodo(newTodoText));
                setNewTodoText('');
            }}>
                Add Todo
            </button>

            {/* Todo List */}
            <ul>
                {visibleTodos.map(todo => (
                    <li
                        key={todo.id}
                        onClick={() => store.dispatch(toggleTodo(todo.id))}
                        style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}
                    >
                        {todo.text}
                    </li>
                ))}
            </ul>

            {/* Filter Buttons */}
            <div>
                <span>Show: </span>
                <button
                    onClick={() => store.dispatch(setVisibilityFilter(VisibilityFilters.SHOW_ALL))}
                    disabled={currentFilter === VisibilityFilters.SHOW_ALL}
                >
                    All
                </button>
                <button
                    onClick={() => store.dispatch(setVisibilityFilter(VisibilityFilters.SHOW_ACTIVE))}
                    disabled={currentFilter === VisibilityFilters.SHOW_ACTIVE}
                >
                    Active
                </button>
                <button
                    onClick={() => store.dispatch(setVisibilityFilter(VisibilityFilters.SHOW_COMPLETED))}
                    disabled={currentFilter === VisibilityFilters.SHOW_COMPLETED}
                >
                    Completed
                </button>
            </div>

            <p><em>(This example uses plain Redux. In a real React app, you'd use `react-redux` for better integration.)</em></p>
        </div>
    );
}


function App() {
    return <ReduxApp />;
}

export default App;
