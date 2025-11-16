# Lesson 18: React Error Boundaries

This lesson introduces React Error Boundaries.

To use this component, you can import it into your `App.js` file:

```javascript
import ErrorBoundary from './lesson-18-error-boundaries/ErrorBoundary';
import BuggyCounter from './lesson-18-error-boundaries/BuggyCounter';

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <p>These two counters are inside the same error boundary. If one crashes, the error boundary will replace both of them.</p>
        <BuggyCounter />
        <BuggyCounter />
      </ErrorBoundary>

      <p>These two counters are each inside of their own error boundary. So if one crashes, the other one is not affected.</p>
      <ErrorBoundary><BuggyCounter /></ErrorBoundary>
      <ErrorBoundary><BuggyCounter /></ErrorBoundary>
    </div>
  );
}

export default App;
```