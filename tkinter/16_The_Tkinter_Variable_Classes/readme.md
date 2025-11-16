# 16 The Tkinter Variable Classes

Tkinter provides special "variable classes" that are designed to hold values for certain widgets and automatically update the GUI when their values change, and vice-versa. These are crucial for building dynamic and interactive Tkinter applications.

The main Tkinter variable classes are:

*   `tk.StringVar()`: Holds a string value.
*   `tk.IntVar()`: Holds an integer value.
*   `tk.DoubleVar()`: Holds a float value.
*   `tk.BooleanVar()`: Holds a boolean value (`True` or `False`).

## Why Use Tkinter Variables?

Standard Python variables do not automatically notify Tkinter widgets when their values change. Tkinter variables, however, are designed to do exactly that. When you link a widget's `textvariable`, `variable`, or `onvalue`/`offvalue` option to a Tkinter variable, any change to the variable's value will automatically update the widget, and any user interaction with the widget that changes its value will update the variable.

## Common Methods

All Tkinter variable classes share common methods:

*   `get()`: Retrieves the current value stored in the variable.
*   `set(value)`: Sets the value of the variable. This will automatically update any linked widgets.
*   `trace_add(mode, callback)`: Registers a callback function to be executed when the variable is read (`'r'`), written to (`'w'`), or deleted (`'u'`). The callback function receives three arguments: `var_name`, `index`, `mode`.

## 1. `tk.StringVar()`

Used with widgets like `Entry`, `Label`, `Button`, `Radiobutton`, `Spinbox`, `OptionMenu`.

### Example

```python
import tkinter as tk
from tkinter import ttk

def update_label(*args): # *args to accept the trace callback arguments
    current_text = my_string_var.get()
    print(f"StringVar changed to: {current_text}")

root = tk.Tk()
root.title("StringVar Example")

my_string_var = tk.StringVar()
my_string_var.set("Initial Text")

# Link Entry and Label to the same StringVar
entry = ttk.Entry(root, textvariable=my_string_var)
entry.pack(pady=10)

label = ttk.Label(root, textvariable=my_string_var, font=("Arial", 14))
label.pack(pady=5)

# Trace changes to the StringVar
my_string_var.trace_add("write", update_label)

root.mainloop()
```

## 2. `tk.IntVar()`

Used with widgets like `Checkbutton`, `Radiobutton`, `Scale`, `Spinbox`.

### Example

```python
import tkinter as tk
from tkinter import ttk

def show_int_value():
    print(f"IntVar value: {my_int_var.get()}")

root = tk.Tk()
root.title("IntVar Example")

my_int_var = tk.IntVar()
my_int_var.set(10)

scale = ttk.Scale(root, from_=0, to=100, variable=my_int_var, command=lambda val: show_int_value())
scale.pack(pady=10)

checkbutton = ttk.Checkbutton(root, text="Toggle", variable=my_int_var, onvalue=100, offvalue=0, command=show_int_value)
checkbutton.pack(pady=5)

root.mainloop()
```

## 3. `tk.DoubleVar()`

Used with widgets like `Scale` where floating-point values are expected.

## 4. `tk.BooleanVar()`

Used with `Checkbutton` for `True`/`False` states. It's essentially an `IntVar` that maps `True` to 1 and `False` to 0.

### Example

```python
import tkinter as tk
from tkinter import ttk

def show_boolean_value():
    print(f"BooleanVar value: {my_boolean_var.get()}")

root = tk.Tk()
root.title("BooleanVar Example")

my_boolean_var = tk.BooleanVar()
my_boolean_var.set(True)

checkbutton = ttk.Checkbutton(root, text="Is Active", variable=my_boolean_var, command=show_boolean_value)
checkbutton.pack(pady=10)

root.mainloop()
```
