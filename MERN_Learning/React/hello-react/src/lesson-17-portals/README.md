# Lesson 17: React Portals

This lesson introduces React Portals.

To use this component, you can import it into your `App.js` file.

**Note:** You need to add a `div` with `id="modal-root"` to your `public/index.html` file for this example to work.

```html
<div id="root"></div>
<div id="modal-root"></div>
```

Then, in your `App.js`:

```javascript
import PortalsExample from './lesson-17-portals/PortalsExample';

function App() {
  return (
    <div className="App">
      <PortalsExample />
    </div>
  );
}

export default App;
```