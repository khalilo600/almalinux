# 03 Layout Management: Pack, Grid, Place

Tkinter provides three geometry managers (layout managers) to arrange widgets within a parent window or frame: `pack()`, `grid()`, and `place()`. Each has its own strengths and is suitable for different layout scenarios.

## 1. `pack()` Geometry Manager

The `pack()` manager is the simplest to use. It organizes widgets in blocks before placing them in the parent widget. It's good for simple layouts where widgets are stacked vertically or horizontally.

### Common Options

*   `side`: Specifies which side of the parent widget to pack against (`TOP`, `BOTTOM`, `LEFT`, `RIGHT`). Default is `TOP`.
*   `padx`, `pady`: External padding (space outside the widget's border).
*   `ipadx`, `ipady`: Internal padding (space inside the widget's border).
*   `fill`: Specifies if the widget should expand to fill any extra space in the parent (`NONE`, `X`, `Y`, `BOTH`).
*   `expand`: Boolean. If true, widget expands to fill any extra space allocated to its parent.

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Pack Layout")

ttk.Label(root, text="Label 1").pack(side=tk.LEFT, padx=5, pady=5)
ttk.Label(root, text="Label 2").pack(side=tk.LEFT, padx=5, pady=5)
ttk.Label(root, text="Label 3").pack(side=tk.RIGHT, padx=5, pady=5)

root.mainloop()
```

## 2. `grid()` Geometry Manager

The `grid()` manager organizes widgets in a table-like structure (rows and columns). It's very flexible and suitable for more complex layouts.

### Common Options

*   `row`, `column`: Specifies the row and column where the widget should be placed. (0-indexed)
*   `rowspan`, `columnspan`: Specifies how many rows/columns the widget should span.
*   `padx`, `pady`, `ipadx`, `ipady`: Similar to `pack()`.
*   `sticky`: Specifies how the widget should be aligned within its cell if the cell is larger than the widget. Uses compass directions (`N`, `S`, `E`, `W`, `NW`, `NE`, `SW`, `SE`, `NSEW`).
*   `weight` (on `rowconfigure`/`columnconfigure`): Specifies how extra space is distributed among rows/columns.

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Grid Layout")

# Configure grid weights to make columns/rows expandable
root.columnconfigure(0, weight=1)
root.columnconfigure(1, weight=1)
root.rowconfigure(0, weight=1)
root.rowconfigure(1, weight=1)

ttk.Label(root, text="Name:").grid(row=0, column=0, sticky="w", padx=5, pady=5)
ttk.Entry(root).grid(row=0, column=1, sticky="ew", padx=5, pady=5)
ttk.Label(root, text="Email:").grid(row=1, column=0, sticky="w", padx=5, pady=5)
ttk.Entry(root).grid(row=1, column=1, sticky="ew", padx=5, pady=5)
ttk.Button(root, text="Submit").grid(row=2, column=0, columnspan=2, pady=10)

root.mainloop()
```

## 3. `place()` Geometry Manager

The `place()` manager allows you to position widgets at absolute positions or relative to their parent's size. It offers the most precise control but is generally less flexible for responsive layouts.

### Common Options

*   `x`, `y`: Absolute position in pixels from the top-left corner of the parent.
*   `relx`, `rely`: Relative position (0.0 to 1.0) from the top-left corner of the parent.
*   `width`, `height`: Absolute width/height in pixels.
*   `relwidth`, `relheight`: Relative width/height (0.0 to 1.0) to the parent's size.
*   `anchor`: Specifies where the widget is positioned relative to the `x`, `y` coordinates.

### Example

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Place Layout")
root.geometry("300x200")

ttk.Label(root, text="Top Left").place(x=10, y=10)
ttk.Label(root, text="Center").place(relx=0.5, rely=0.5, anchor=tk.CENTER)
ttk.Label(root, text="Bottom Right").place(relx=1.0, rely=1.0, anchor=tk.SE)

root.mainloop()
```

## Choosing a Layout Manager

*   **`pack()`:** Best for simple, linear arrangements (e.g., toolbars, lists).
*   **`grid()`:** Best for complex, tabular layouts (e.g., forms, calculators). It's generally the most powerful and flexible.
*   **`place()`:** Best for precise positioning or overlaying widgets, but can be difficult to manage for responsive designs. Avoid it for general-purpose layouts.

It's generally recommended to stick to one geometry manager within a single parent widget. Mixing them in the same parent can lead to unpredictable behavior. However, you can use different managers in different frames (e.g., a `Frame` using `grid()` inside a `root` window using `pack()`).
