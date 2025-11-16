# 08 Widgets: Listbox and Scrollbar

This lesson covers two widgets essential for displaying and navigating lists of items: `Listbox` for presenting a selection of text items, and `Scrollbar` for adding scrolling functionality to widgets like `Listbox` or `Text`.

## 1. `tk.Listbox` Widget

The `Listbox` widget displays a list of text items from which the user can select one or more.

### Common Options

*   `height`: The number of lines (text items) to display without a scrollbar.
*   `width`: The width of the listbox in characters.
*   `selectmode`: Specifies how items can be selected.
    *   `SINGLE` (default): Only one item can be selected at a time.
    *   `BROWSE`: Similar to `SINGLE`, but allows dragging the selection.
    *   `MULTIPLE`: Multiple items can be selected independently.
    *   `EXTENDED`: Multiple items can be selected by dragging or using Shift/Control keys.
*   `yscrollcommand`, `xscrollcommand`: Used to connect scrollbars.

### Basic Usage

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Listbox Widget")

listbox = tk.Listbox(root, height=5, selectmode=tk.SINGLE)
listbox.pack(pady=10)

# Insert items into the listbox
for item in ["Apple", "Banana", "Orange", "Grape", "Strawberry", "Mango"]:
    listbox.insert(tk.END, item)

root.mainloop()
```

### Getting Selected Items

*   `listbox.curselection()`: Returns a tuple of the indices of the currently selected items.
*   `listbox.get(index)`: Retrieves the text of an item at a given index.

## 2. `tk.Scrollbar` Widget

A `Scrollbar` widget provides a slider that allows the user to scroll through the contents of another widget (like `Listbox`, `Text`, or `Canvas`) when the content is too large to fit.

### Common Options

*   `orient`: Orientation of the scrollbar (`tk.HORIZONTAL` or `tk.VERTICAL`).
*   `command`: A function to call when the scrollbar is moved. This function is typically the `yview` or `xview` method of the widget it's scrolling.

### Connecting a Scrollbar to a Listbox

To connect a scrollbar to a listbox, you need to:

1.  Create both the `Listbox` and `Scrollbar` widgets.
2.  Configure the `Listbox`'s `yscrollcommand` (or `xscrollcommand`) option to the `set` method of the `Scrollbar`.
3.  Configure the `Scrollbar`'s `command` option to the `yview` (or `xview`) method of the `Listbox`.

### Example with Scrollbar

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Listbox with Scrollbar")

frame = ttk.Frame(root)
frame.pack(pady=10, padx=10, fill=tk.BOTH, expand=True)

listbox = tk.Listbox(frame, height=8, selectmode=tk.EXTENDED)
listbox.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

scrollbar = ttk.Scrollbar(frame, orient=tk.VERTICAL, command=listbox.yview)
scrollbar.pack(side=tk.RIGHT, fill=tk.Y)

listbox.config(yscrollcommand=scrollbar.set)

for i in range(1, 50):
    listbox.insert(tk.END, f"Item {i}")

root.mainloop()
```

## Event Handling for Listbox

You can bind events to the `Listbox` to react to user selections.

*   `<<ListboxSelect>>`: This virtual event is triggered when the selection in the listbox changes.

```python
def on_listbox_select(event):
    selected_indices = listbox.curselection()
    if selected_indices:
        selected_item = listbox.get(selected_indices[0])
        print(f"Selected: {selected_item}")

listbox.bind("<<ListboxSelect>>", on_listbox_select)
```
