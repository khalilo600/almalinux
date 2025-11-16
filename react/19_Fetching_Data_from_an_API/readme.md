# 19 Fetching Data from an API

In modern web applications, it's very common for React components to fetch data from external APIs. This data can then be displayed in the UI.

## Where to Fetch Data?

In function components, the `useEffect` Hook is the primary place to perform data fetching. It allows you to perform side effects, including data fetching, after the component renders.

## Using `useEffect` for Data Fetching

When fetching data with `useEffect`, you typically follow these steps:

1.  **Declare state variables** to hold the fetched data, loading status, and any errors. You'll use `useState` for this.
2.  **Use `useEffect`** to perform the data fetching.
3.  **Handle loading states:** Set a loading state (`isLoading: true`) before fetching and set it to `false` after the request completes (whether successful or not).
4.  **Handle errors:** Use a `try...catch` block or `.catch()` for Promises to catch and store any errors.
5.  **Update state with fetched data:** Once the data is successfully fetched, update the data state variable.
6.  **Specify dependencies:** Use the dependency array of `useEffect` to control when the data fetching re-runs. An empty array (`[]`) means it runs only once on mount.

### Example with `fetch` API

```jsx
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        setData(json);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this effect runs once on mount

  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Fetched Data</h1>
      <p>Title: {data.title}</p>
      <p>Body: {data.body}</p>
    </div>
  );
}
```

## Aborting Fetch Requests (Cleanup)

When a component that initiated a fetch request unmounts before the request completes, you might get a warning about updating state on an unmounted component. To prevent this, you can use a cleanup function in `useEffect` to abort the fetch request.

```jsx
useEffect(() => {
  const abortController = new AbortController();
  const signal = abortController.signal;

  const fetchData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal });
      // ...
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log('Fetch aborted');
      } else {
        setError(error);
      }
    } finally {
      setLoading(false);
    }
  };

  fetchData();

  return () => {
    abortController.abort(); // Abort the fetch request on cleanup
  };
}, []);
```

## Other Data Fetching Libraries

While the native `fetch` API is powerful, many developers prefer using dedicated libraries for data fetching due to their additional features and ease of use:

*   **Axios:** A popular promise-based HTTP client for the browser and Node.js. It offers features like automatic JSON transformation, request/response interception, and cancellation.
*   **React Query / SWR:** These are more advanced data fetching libraries specifically designed for React. They provide powerful features like caching, revalidation, background fetching, and automatic retries, significantly simplifying data management in complex applications.
