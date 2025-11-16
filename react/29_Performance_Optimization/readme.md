# 29 Performance Optimization

Optimizing the performance of your React applications is crucial for providing a smooth and responsive user experience. This lesson covers several techniques to improve React app performance.

## 1. `React.memo` for Function Components

`React.memo` is a higher-order component that memoizes your function components. If your component renders the same result given the same props, you can wrap it in `React.memo` to prevent unnecessary re-renders.

```jsx
const MyComponent = React.memo(function MyComponent(props) {
  /* render using props */
});
```

`React.memo` only re-renders the component if its props have changed. By default, it does a shallow comparison of props. You can provide a custom comparison function as the second argument.

## 2. `useMemo` and `useCallback` Hooks

These Hooks, covered in a previous lesson, are essential for optimizing performance by memoizing expensive calculations (`useMemo`) and preventing unnecessary re-creation of callback functions (`useCallback`).

*   **`useMemo`:** Memoizes a value. Only recomputes the value when one of its dependencies changes.
    ```jsx
    const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
    ```
*   **`useCallback`:** Memoizes a function. Only re-creates the function when one of its dependencies changes.
    ```jsx
    const memoizedCallback = useCallback(() => { doSomething(a, b); }, [a, b]);
    ```

## 3. Virtualization (Windowing)

If you render long lists of data, rendering all items at once can significantly impact performance. Virtualization (or "windowing") is a technique where you only render the items that are currently visible within the viewport, and dynamically load/unload items as the user scrolls.

Libraries like `react-window` and `react-virtualized` provide components for implementing virtualization.

## 4. Lazy Loading Components with `React.lazy` and `Suspense`

Lazy loading (or code splitting) allows you to load components only when they are needed, reducing the initial bundle size of your application.

*   **`React.lazy`:** Lets you render a dynamic import as a regular component.
    ```jsx
    const OtherComponent = React.lazy(() => import('./OtherComponent'));
    ```
*   **`React.Suspense`:** Lets you display a fallback UI (e.g., a loading spinner) while the lazy-loaded component is being loaded.
    ```jsx
    import React, { Suspense } from 'react';

    const OtherComponent = React.lazy(() => import('./OtherComponent'));

    function MyPage() {
      return (
        <Suspense fallback={<div>Loading...</div>}>
          <OtherComponent />
        </Suspense>
      );
    }
    ```

## 5. Optimizing Images

Large images can significantly slow down page load times.

*   **Compress images:** Use tools to compress images without losing too much quality.
*   **Responsive images:** Serve different image sizes based on the user's device and screen size.
*   **Lazy load images:** Load images only when they enter the viewport.
*   **Use modern image formats:** Formats like WebP offer better compression than JPEG or PNG.

## 6. Avoiding Unnecessary Re-renders

*   **Avoid inline functions/objects in props:** Creating new function or object references on every render can cause child components (especially memoized ones) to re-render unnecessarily. Use `useCallback` for functions and `useMemo` for objects.
*   **Key prop for lists:** Ensure you use stable, unique `key` props when rendering lists to help React efficiently update the DOM.
*   **Context API `value` prop:** If you pass an object as the `value` prop to a `Context.Provider`, memoize it with `useMemo` to prevent unnecessary re-renders of consumers.

## 7. Using the React Profiler

The React DevTools extension includes a "Profiler" tab that helps you visualize why components are rendering and how much time they take. This is an invaluable tool for identifying performance bottlenecks.
