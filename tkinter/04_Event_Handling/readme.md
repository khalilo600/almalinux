# 04 Event Handling

Event handling is a fundamental aspect of GUI programming. It allows your application to respond to user interactions (like mouse clicks, key presses) or system events. Tkinter provides a robust mechanism for binding events to functions.

## 1. Command Option for Widgets

Many widgets, especially `Button` and `Radiobutton`, have a `command` option. This is the simplest way to handle an event: you assign a function to be called when the widget is activated.

```python
import tkinter as tk
from tkinter import ttk

def on_button_click():
    print("Button was clicked!")

root = tk.Tk()
button = ttk.Button(root, text="Click Me", command=on_button_click)
button.pack()
root.mainloop()
```

## 2. The `bind()` Method

The `bind()` method is more general and powerful. It allows you to associate a Python function (an event handler) with an event sequence on a specific widget, or even on the entire application window.

### Syntax

```python
widget.bind(event_sequence, handler, add=None)
```

*   `event_sequence`: A string representing the event (e.g., `<Button-1>`, `<Key>`, `<Return>`).
*   `handler`: The function to be called when the event occurs. This function will receive an `Event` object as its argument.
*   `add`: Optional. If `'+'`, the handler is added to the existing handlers for that event. If `''` (default), it replaces existing handlers.

### Common Event Sequences

| Event Sequence      | Description                                     |
| :------------------ | :---------------------------------------------- |
| `<Button-1>`        | Left mouse button click                         |
| `<Button-2>`        | Middle mouse button click                       |
| `<Button-3>`        | Right mouse button click                        |
| `<Double-Button-1>` | Left mouse button double click                  |
| `<Motion>`          | Mouse movement                                  |
| `<B1-Motion>`       | Mouse movement with left button held down       |
| `<Key>`             | Any key press                                   |
| `<Return>`          | Enter key press                                 |
| `<Control-c>`       | Ctrl + C key combination                        |
| `<FocusIn>`         | Widget gains keyboard focus                     |
| `<FocusOut>`        | Widget loses keyboard focus                     |
| `<Enter>`           | Mouse pointer enters the widget area            |
| `<Leave>`           | Mouse pointer leaves the widget area            |
| `<Configure>`       | Widget changes size or position                 |

### The `Event` Object

When an event handler is called via `bind()`, it receives an `Event` object as an argument. This object contains information about the event, such as:

*   `event.x`, `event.y`: Mouse coordinates relative to the widget.
*   `event.char`: The character pressed (for keyboard events).
*   `event.keysym`: The keysym of the key pressed (for keyboard events).
*   `event.widget`: The widget that generated the event.
*   `event.type`: The type of event.

### Example with `bind()`

```python
import tkinter as tk
from tkinter import ttk

def on_key_press(event):
    print(f"Key pressed: {event.char} (Keysym: {event.keysym})")

def on_mouse_click(event):
    print(f"Mouse clicked at ({event.x}, {event.y}) on {event.widget}")

root = tk.Tk()
root.title("Event Handling")

entry = ttk.Entry(root)
entry.pack(pady=10)
entry.bind("<Key>", on_key_press) # Bind key press event to the entry widget

canvas = tk.Canvas(root, width=200, height=100, bg="lightgray")
canvas.pack(pady=10)
canvas.bind("<Button-1>", on_mouse_click) # Bind left mouse click to the canvas

root.mainloop()
```

## 3. Event Propagation

Events can propagate up the widget hierarchy. If a widget doesn't handle an event, its parent might. You can stop event propagation by returning `'break'` from your event handler.

## 4. Virtual Events

Tkinter also supports "virtual events," which are custom events that you can define and generate. This is useful for creating custom notifications within your application.

```python
root.event_add('<<MyCustomEvent>>', '<Control-Shift-C>') # Define a custom event
root.bind('<<MyCustomEvent>>', lambda e: print("Custom event triggered!"))
```
