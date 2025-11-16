# 01 Introduction to Tkinter

Tkinter is Python's de-facto standard GUI (Graphical User Interface) package. It is a thin object-oriented layer on top of Tcl/Tk. Tkinter is the fastest and easiest way to create GUI applications in Python.

## Key Features

*   **Cross-platform:** Tkinter applications run on Windows, macOS, and Linux.
*   **Included with Python:** Tkinter is built into Python, so you don't need to install anything extra.
*   **Simple and easy to learn:** It has a straightforward API, making it accessible for beginners.
*   **Rich set of widgets:** Provides a variety of standard GUI elements like buttons, labels, text boxes, etc.

## Basic Structure of a Tkinter Application

A typical Tkinter application involves these steps:

1.  **Import the Tkinter module:** `import tkinter as tk`
2.  **Create the main window (root window):** `root = tk.Tk()`
3.  **Add one or more widgets to the window:** Widgets are the elements of the GUI (e.g., `tk.Label`, `tk.Button`).
4.  **Apply a layout manager:** Organize the widgets within the window (e.g., `pack()`, `grid()`, `place()`).
5.  **Enter the main event loop:** `root.mainloop()` This makes the application run and respond to user interactions.

## First Tkinter Program: "Hello, Tkinter!"

```python
import tkinter as tk

# 1. Create the main window
root = tk.Tk()
root.title("My First Tkinter App") # Set the window title

# 2. Create a widget (Label)
label = tk.Label(root, text="Hello, Tkinter!")

# 3. Apply a layout manager to place the widget
label.pack(padx=20, pady=20) # Add some padding

# 4. Enter the main event loop
root.mainloop()
```

## Widgets

Widgets are the graphical controls the user interacts with. Some common widgets include:

*   `Label`: Displays text or images.
*   `Button`: A clickable button.
*   `Entry`: A single-line text input field.
*   `Text`: A multi-line text input field.
*   `Frame`: A container widget to group other widgets.
*   `Canvas`: For drawing shapes, images, and other complex layouts.

## Layout Managers

Tkinter provides three geometry managers to arrange widgets in the parent window:

*   **`pack()`:** Organizes widgets in blocks before placing them in the parent widget.
*   **`grid()`:** Organizes widgets in a table-like structure.
*   **`place()`:** Places widgets at a specific position relative to their parent.

We will explore these widgets and layout managers in detail in subsequent lessons.
