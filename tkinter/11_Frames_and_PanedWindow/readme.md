# 11 Frames and PanedWindow

This lesson explores two important container widgets in Tkinter: `Frame` for grouping and organizing other widgets, and `PanedWindow` for creating resizable panes within an application.

## 1. `tk.Frame` Widget

A `Frame` widget is a rectangular region that can be used to group other widgets. It acts as a container, allowing you to organize your GUI into logical sections. Frames are particularly useful when you want to apply a different layout manager or styling to a subset of widgets.

### Common Options

*   `width`, `height`: Dimensions of the frame.
*   `bg`, `borderwidth`, `relief`: Background color, border width, and border style (e.g., `FLAT`, `RAISED`, `SUNKEN`, `GROOVE`, `RIDGE`).
*   `padx`, `pady`: Internal padding.

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Frame Example")

# Create a main frame
main_frame = ttk.Frame(root, padding="10 10 10 10", borderwidth=2, relief="groove")
main_frame.pack(fill=tk.BOTH, expand=True)

# Create a header frame inside the main frame
header_frame = ttk.Frame(main_frame, padding="5 5 5 5", borderwidth=1, relief="raised")
header_frame.pack(fill=tk.X)
ttk.Label(header_frame, text="Header Section", font=("Arial", 14, "bold")).pack()

# Create a content frame inside the main frame
content_frame = ttk.Frame(main_frame, padding="5 5 5 5")
content_frame.pack(fill=tk.BOTH, expand=True)
ttk.Label(content_frame, text="This is the main content area.").pack(pady=10)
ttk.Button(content_frame, text="Click Me").pack()

root.mainloop()
```

## 2. `tk.PanedWindow` Widget

A `PanedWindow` widget allows you to create a layout with multiple panes (sections) that can be resized by the user. It's ideal for applications that need adjustable sections, like IDEs or file explorers.

### Common Options

*   `orient`: Orientation of the panes (`tk.HORIZONTAL` or `tk.VERTICAL`).
*   `sashwidth`: Width of the sash (the draggable divider between panes).
*   `sashrelief`: Relief style for the sash.

### Adding Panes

You add widgets (or other frames) to a `PanedWindow` using the `add()` method. Each widget added becomes a resizable pane.

```python
paned_window.add(widget1)
paned_window.add(widget2)
```

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("PanedWindow Example")
root.geometry("400x300")

# Create a horizontal PanedWindow
paned_window = ttk.PanedWindow(root, orient=tk.HORIZONTAL)
paned_window.pack(fill=tk.BOTH, expand=True)

# Create two frames to be placed in the PanedWindow
left_frame = ttk.Frame(paned_window, width=150, relief="sunken")
right_frame = ttk.Frame(paned_window, relief="sunken")

# Add widgets to the frames
ttk.Label(left_frame, text="Left Pane").pack(padx=10, pady=10)
ttk.Button(left_frame, text="Button 1").pack(pady=5)

ttk.Label(right_frame, text="Right Pane").pack(padx=10, pady=10)
ttk.Button(right_frame, text="Button 2").pack(pady=5)

# Add the frames to the PanedWindow
paned_window.add(left_frame, weight=1) # weight allows this pane to expand
paned_window.add(right_frame, weight=2) # This pane expands more

root.mainloop()
```

## Combining Frames and PanedWindow

You can nest `Frame` widgets within `PanedWindow` panes, or vice-versa, to create complex and flexible layouts. Frames are excellent for organizing widgets within a pane, and `PanedWindow` is great for making those organized sections resizable.
