# 17 Custom Hooks

Custom Hooks are a mechanism to reuse stateful logic (not state itself) between different components. They are JavaScript functions whose names start with "use" and that may call other Hooks.

## Why Custom Hooks?

*   **Reusability:** Extract common stateful logic into a reusable function.
*   **Readability:** Make your components cleaner by moving complex logic out of them.
*   **Testability:** Custom Hooks can be tested independently.
*   **Avoid HOCs/Render Props:** Provide a simpler alternative to Higher-Order Components and Render Props for sharing logic.

## How to Create a Custom Hook

1.  **Create a JavaScript function:** The function name must start with `use` (e.g., `useFriendStatus`).
2.  **Inside the function, call other Hooks:** You can use `useState`, `useEffect`, `useContext`, etc., inside your custom Hook.
3.  **Return values:** Your custom Hook can return any values (state, functions, objects) that your component needs.

### Example: `useFriendStatus`

Let's say we have a chat application and we want to display whether a friend is online or offline. We can create a custom Hook to encapsulate this logic.

```jsx
import { useState, useEffect } from 'react';

function useFriendStatus(friendID) {
  const [isOnline, setIsOnline] = useState(null);

  useEffect(() => {
    function handleStatusChange(status) {
      setIsOnline(status.isOnline);
    }

    ChatAPI.subscribeToFriendStatus(friendID, handleStatusChange);
    return () => {
      ChatAPI.unsubscribeFromFriendStatus(friendID, handleStatusChange);
    };
  }, [friendID]); // Only re-run if friendID changes

  return isOnline;
}
```

Now, any component can use this Hook to subscribe to a friend's status:

```jsx
function FriendListItem(props) {
  const isOnline = useFriendStatus(props.friend.id);

  if (isOnline === null) {
    return 'Loading...';
  }
  return isOnline ? 'Online' : 'Offline';
}
```

## Rules of Hooks (Apply to Custom Hooks Too)

The rules of Hooks (only call Hooks at the top level, only call Hooks from React function components or other custom Hooks) apply to custom Hooks as well.

## Passing Information Between Custom Hooks

You can pass information between custom Hooks by having one custom Hook call another.

```jsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
}

function useBreakPoint() {
  const width = useWindowWidth();
  if (width < 768) {
    return 'small';
  } else if (width < 1024) {
    return 'medium';
  } else {
    return 'large';
  }
}
```

