# Lesson 7: Lists and Keys

This lesson introduces lists and keys in React.

To use this component, you can import it into your `App.js` file:

```javascript
import NumberList from './lesson-07-list-keys/ListKeys';

function App() {
  const numbers = [1, 2, 3, 4, 5];
  return (
    <div className="App">
      <NumberList numbers={numbers} />
    </div>
  );
}

export default App;
```