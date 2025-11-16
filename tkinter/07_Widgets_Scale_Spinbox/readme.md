# 07 Widgets: Scale and Spinbox

This lesson introduces two widgets for selecting numerical values: `Scale` for choosing a value from a range by dragging a slider, and `Spinbox` for selecting from a fixed set of values or a range by clicking up/down arrows.

## 1. `tk.Scale` Widget

The `Scale` widget provides a graphical slider that allows the user to select a numerical value from a defined range. It's useful for adjusting settings like volume, brightness, or speed.

### Common Options

*   `from_`, `to`: The minimum and maximum values of the scale. (Note: `from_` is used because `from` is a Python keyword).
*   `orient`: Orientation of the scale (`tk.HORIZONTAL` or `tk.VERTICAL`). Default is `tk.VERTICAL`.
*   `resolution`: The step size for the scale.
*   `tickinterval`: The interval at which numeric labels are displayed along the scale.
*   `label`: Text label displayed above/left of the scale.
*   `command`: A function to call when the slider is moved. The function receives the current value as an argument.
*   `variable`: A Tkinter variable (e.g., `tk.DoubleVar`, `tk.IntVar`) to link to the scale's value.

### Example

```python
import tkinter as tk
from tkinter import ttk

def on_scale_change(value):
    print(f"Scale value: {float(value):.2f}")

root = tk.Tk()
root.title("Scale Widget")

scale = ttk.Scale(root, from_=0, to=100, orient=tk.HORIZONTAL, command=on_scale_change)
scale.set(50) # Set initial value
scale.pack(pady=10)

root.mainloop()
```

## 2. `tk.Spinbox` Widget

The `Spinbox` widget is an entry widget with a pair of up/down arrows. Clicking the arrows changes the value in the entry field, either by cycling through a predefined list of values or by incrementing/decrementing a numerical range.

### Common Options

*   `from_`, `to`: The minimum and maximum numerical values for the spinbox.
*   `increment`: The step size when clicking the arrows.
*   `values`: A tuple or list of values to cycle through. If `values` is provided, `from_`, `to`, and `increment` are ignored.
*   `wrap`: Boolean. If true, cycling past `to` (or the last value) wraps around to `from_` (or the first value).
*   `command`: A function to call when the value changes (by clicking arrows or typing). The function receives no arguments.
*   `textvariable`: A Tkinter variable (e.g., `tk.StringVar`, `tk.IntVar`) to link to the spinbox's value.

### Example

```python
import tkinter as tk
from tkinter import ttk

def on_spinbox_change():
    print(f"Spinbox value: {spin_var.get()}")

root = tk.Tk()
root.title("Spinbox Widget")

spin_var = tk.IntVar()
spinbox = ttk.Spinbox(root, from_=0, to=10, increment=1, textvariable=spin_var, command=on_spinbox_change)
spinbox.set(5) # Set initial value
spinbox.pack(pady=10)

root.mainloop()
```

## Using Tkinter Variables

Both `Scale` and `Spinbox` can be linked to Tkinter variables (`tk.IntVar`, `tk.DoubleVar`, `tk.StringVar`) using their `variable` or `textvariable` options. This allows for easy access and manipulation of their values from other parts of your application.
