# Lesson 6: Conditional Rendering

This lesson introduces conditional rendering in React.

To use this component, you can import it into your `App.js` file:

```javascript
import Greeting from './lesson-06-conditional-rendering/ConditionalRendering';

function App() {
  return (
    <div className="App">
      <Greeting isLoggedIn={true} />
    </div>
  );
}

export default App;
```