# 06 Widgets: Checkbutton and Radiobutton

This lesson covers two common selection widgets in Tkinter: `Checkbutton` for independent on/off choices and `Radiobutton` for mutually exclusive choices.

## 1. `tk.Checkbutton` Widget

A `Checkbutton` widget allows the user to select one or more options from a set. Each checkbutton operates independently.

### Common Options

*   `text`: The text displayed next to the checkbutton.
*   `variable`: A Tkinter variable (usually `tk.IntVar` or `tk.BooleanVar`) that stores the state of the checkbutton.
*   `onvalue`, `offvalue`: The values assigned to the `variable` when the checkbutton is selected or deselected. Defaults to 1 and 0.
*   `command`: A function to call when the checkbutton is toggled.
*   `state`: `NORMAL`, `DISABLED`.

### Example

```python
import tkinter as tk
from tkinter import ttk

def show_selection():
    if check_var.get() == 1:
        print("Checkbox is checked")
    else:
        print("Checkbox is unchecked")

root = tk.Tk()
root.title("Checkbutton")

check_var = tk.IntVar() # Variable to hold the state (1 for checked, 0 for unchecked)
checkbutton = ttk.Checkbutton(root, text="Agree to terms", variable=check_var, command=show_selection)
checkbutton.pack(pady=10)

root.mainloop()
```

## 2. `tk.Radiobutton` Widget

A `Radiobutton` widget allows the user to select only one option from a set of choices. When one radiobutton in a group is selected, all others in the same group are automatically deselected.

### Common Options

*   `text`: The text displayed next to the radiobutton.
*   `variable`: A Tkinter variable (usually `tk.StringVar` or `tk.IntVar`) that stores the value of the currently selected radiobutton in the group. All radiobuttons in a group must share the same `variable`.
*   `value`: The unique value that this radiobutton will assign to the shared `variable` when selected.
*   `command`: A function to call when the radiobutton is selected.
*   `state`: `NORMAL`, `DISABLED`.

### Example

```python
import tkinter as tk
from tkinter import ttk

def show_selection():
    print(f"Selected option: {radio_var.get()}")

root = tk.Tk()
root.title("Radiobutton")

radio_var = tk.StringVar() # Variable to hold the value of the selected radiobutton

# Create a group of radiobuttons
radio1 = ttk.Radiobutton(root, text="Option A", variable=radio_var, value="A", command=show_selection)
radio2 = ttk.Radiobutton(root, text="Option B", variable=radio_var, value="B", command=show_selection)
radio3 = ttk.Radiobutton(root, text="Option C", variable=radio_var, value="C", command=show_selection)

radio1.pack(pady=5)
radio2.pack(pady=5)
radio3.pack(pady=5)

radio_var.set("B") # Pre-select Option B

root.mainloop()
```

## Using Tkinter Variables (`IntVar`, `StringVar`, `BooleanVar`)

For both `Checkbutton` and `Radiobutton`, it's crucial to use Tkinter's special variable classes (`tk.IntVar`, `tk.StringVar`, `tk.BooleanVar`, `tk.DoubleVar`) to manage their state. These variables allow widgets to automatically update when the variable's value changes, and vice-versa.

*   `tk.IntVar()`: For integer values (e.g., 0/1 for checkbuttons).
*   `tk.StringVar()`: For string values (e.g., for radiobutton groups).
*   `tk.BooleanVar()`: For boolean values (`True`/`False`).
