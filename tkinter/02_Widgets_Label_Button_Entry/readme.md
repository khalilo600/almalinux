# 02 Widgets: Label, Button, Entry

Widgets are the basic building blocks of any Tkinter application. They are the graphical controls that users interact with. This lesson focuses on three fundamental widgets: `Label`, `Button`, and `Entry`.

## `tk.Label` Widget

The `Label` widget is used to display text or images. It's a static widget, meaning users cannot interact with it directly (e.g., type into it).

### Common Options

*   `text`: The text to display.
*   `font`: Specifies the font family, size, and style (e.g., `("Arial", 12, "bold")`).
*   `fg` (foreground): Text color.
*   `bg` (background): Background color.
*   `padx`, `pady`: Horizontal and vertical padding around the text.
*   `wraplength`: If the text is longer than this value, it will be wrapped to the next line.
*   `justify`: Specifies how multiple lines of text are justified (`LEFT`, `CENTER`, `RIGHT`).
*   `anchor`: Specifies where the text is positioned inside the label (`N`, `NE`, `E`, `SE`, `S`, `SW`, `W`, `NW`, `CENTER`).

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
label = ttk.Label(root, text="Hello, Tkinter!", font=("Helvetica", 14), foreground="blue")
label.pack()
root.mainloop()
```

## `tk.Button` Widget

The `Button` widget is used to create a clickable button. When clicked, it can trigger a Python function or method.

### Common Options

*   `text`: The text to display on the button.
*   `command`: A function or method to be called when the button is clicked.
*   `font`, `fg`, `bg`: Similar to `Label`.
*   `state`: `NORMAL` (default) or `DISABLED`.

### Example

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

## `tk.Entry` Widget

The `Entry` widget is used to get single-line text input from the user.

### Common Options

*   `textvariable`: A `StringVar` object that holds the current text in the entry widget. This is the recommended way to get and set the entry's text.
*   `width`: The width of the entry field in characters.
*   `show`: Character to display instead of the actual text (e.g., `*` for passwords).
*   `state`: `NORMAL` (default) or `DISABLED` or `READONLY`.

### Example

```python
import tkinter as tk
from tkinter import ttk

def submit_name():
    name = entry_var.get() # Get text from Entry
    print(f"Hello, {name}!")

root = tk.Tk()
entry_var = tk.StringVar() # Create a StringVar to hold the entry's text
entry = ttk.Entry(root, textvariable=entry_var, width=30)
entry.pack()
button = ttk.Button(root, text="Submit", command=submit_name)
button.pack()
root.mainloop()
```

## Using `ttk` (Themed Tkinter)

It's generally recommended to use `tkinter.ttk` (Themed Tkinter) widgets instead of the standard `tkinter` widgets. `ttk` widgets are styled according to the operating system's theme, giving your application a more native and modern look. They also offer more customization options.
