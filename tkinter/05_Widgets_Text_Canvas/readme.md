# 05 Widgets: Text and Canvas

This lesson introduces two powerful Tkinter widgets: `Text` for multi-line text editing and display, and `Canvas` for drawing graphics and creating custom widgets.

## 1. `tk.Text` Widget

The `Text` widget is a versatile widget for displaying and editing multi-line text. It supports various text formatting options, including fonts, colors, embedded images, and even embedded widgets.

### Common Options

*   `height`, `width`: Height and width of the text widget in text units.
*   `font`: Font of the text.
*   `bg`, `fg`: Background and foreground colors.
*   `wrap`: Specifies how lines are wrapped (`none`, `char`, `word`). Default is `char`.
*   `state`: `NORMAL` (editable) or `DISABLED` (read-only).
*   `yscrollcommand`, `xscrollcommand`: Used to connect scrollbars.

### Basic Usage

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Text Widget")

text_widget = tk.Text(root, height=10, width=40, wrap="word")
text_widget.pack(pady=10)

text_widget.insert(tk.END, "This is a multi-line text widget.\n")
text_widget.insert(tk.END, "You can type and edit text here.\n")
text_widget.insert(tk.END, "It supports various formatting options.")

root.mainloop()
```

### Getting and Setting Text

*   `text_widget.get(start_index, end_index)`: Retrieves text. `start_index` and `end_index` are typically in the format `"line.column"`. `tk.END` refers to the end of the text.
*   `text_widget.insert(index, text)`: Inserts text at a specific index.
*   `text_widget.delete(start_index, end_index)`: Deletes text within a range.

## 2. `tk.Canvas` Widget

The `Canvas` widget is used to draw custom shapes, lines, text, images, and even other widgets. It's ideal for creating custom graphical interfaces, games, or data visualizations.

### Common Options

*   `width`, `height`: Width and height of the canvas in pixels.
*   `bg`: Background color.
*   `borderwidth`, `relief`: Border appearance.

### Drawing Items

The `Canvas` widget provides methods to create various graphical items:

*   `create_line(x1, y1, x2, y2, ...)`: Draws a line.
*   `create_rectangle(x1, y1, x2, y2, ...)`: Draws a rectangle.
*   `create_oval(x1, y1, x2, y2, ...)`: Draws an oval (or circle).
*   `create_polygon(x1, y1, x2, y2, ..., ...)`: Draws a polygon.
*   `create_text(x, y, text, ...)`: Draws text.
*   `create_image(x, y, image, ...)`: Draws an image.
*   `create_window(x, y, window, ...)`: Embeds another Tkinter widget.

### Example

```python
import tkinter as tk

root = tk.Tk()
root.title("Canvas Widget")

canvas = tk.Canvas(root, width=300, height=200, bg="white")
canvas.pack(pady=10)

# Draw a rectangle
canvas.create_rectangle(50, 50, 250, 150, fill="lightblue", outline="blue")

# Draw a circle
canvas.create_oval(100, 75, 200, 125, fill="lightgreen", outline="green")

# Draw a line
canvas.create_line(0, 0, 300, 200, fill="red", width=2)

# Draw text
canvas.create_text(150, 20, text="Hello from Canvas!", font=("Arial", 12, "bold"))

root.mainloop()
```

## Combining Text and Canvas

You can use both widgets in the same application, for example, to display text alongside a custom drawing or interactive element.

