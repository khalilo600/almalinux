# 09 Widgets: Menu

The `Menu` widget is used to create various types of menus in Tkinter applications, including top-level menubars, pull-down menus, and pop-up (context) menus.

## 1. Top-Level Menubar

A top-level menubar is typically placed at the top of the main window and contains several pull-down menus (e.g., File, Edit, Help).

### Steps to Create a Menubar

1.  **Create a `Menu` widget for the menubar:** `menubar = tk.Menu(root)`
2.  **Configure the root window to use this menubar:** `root.config(menu=menubar)`
3.  **Create individual pull-down menus:** `file_menu = tk.Menu(menubar, tearoff=0)`
    *   `tearoff=0` prevents the menu from being "torn off" (displayed as a separate window).
4.  **Add commands/items to the pull-down menus:**
    *   `add_command()`: Adds a regular menu item.
    *   `add_separator()`: Adds a horizontal separator line.
    *   `add_checkbutton()`: Adds a checkable menu item.
    *   `add_radiobutton()`: Adds a radio-style menu item.
5.  **Add the pull-down menus to the menubar:** `menubar.add_cascade(label="File", menu=file_menu)`

### Example

```python
import tkinter as tk
from tkinter import messagebox

def new_file():
    messagebox.showinfo("File", "New File selected")

def open_file():
    messagebox.showinfo("File", "Open File selected")

root = tk.Tk()
root.title("Menubar Example")

menubar = tk.Menu(root)
root.config(menu=menubar)

file_menu = tk.Menu(menubar, tearoff=0)
menubar.add_cascade(label="File", menu=file_menu)
file_menu.add_command(label="New", command=new_file)
file_menu.add_command(label="Open", command=open_file)
file_menu.add_separator()
file_menu.add_command(label="Exit", command=root.quit)

root.mainloop()
```

## 2. Pop-up (Context) Menus

A pop-up menu appears when the user right-clicks on a specific widget.

### Steps to Create a Pop-up Menu

1.  **Create a `Menu` widget:** `context_menu = tk.Menu(root, tearoff=0)`
2.  **Add commands/items to the menu.**
3.  **Bind a mouse event (typically `<Button-3>` for right-click) to the widget:**
    *   The event handler function should display the menu at the mouse's coordinates using `menu.post(event.x_root, event.y_root)`.

### Example

```python
import tkinter as tk

def cut_text():
    print("Cut selected")

def copy_text():
    print("Copy selected")

def paste_text():
    print("Paste selected")

root = tk.Tk()
root.title("Context Menu Example")

# Create a Text widget to demonstrate context menu
text_area = tk.Text(root, width=30, height=5)
text_area.pack(pady=20)
text_area.insert(tk.END, "Right-click here for context menu.")

# Create the context menu
context_menu = tk.Menu(root, tearoff=0)
context_menu.add_command(label="Cut", command=cut_text)
context_menu.add_command(label="Copy", command=copy_text)
context_menu.add_command(label="Paste", command=paste_text)

def show_context_menu(event):
    # Display the menu at the mouse's current position
    context_menu.post(event.x_root, event.y_root)

# Bind the right-click event to the text area
text_area.bind("<Button-3>", show_context_menu)

root.mainloop()
```

## 3. Menu Options

*   `accelerator`: Text to display next to the menu item, indicating a keyboard shortcut.
*   `underline`: Index of the character to underline, for keyboard navigation.
*   `image`: An image to display next to the menu item.
*   `compound`: Specifies how to display text and image together.
*   `state`: `NORMAL`, `DISABLED`.
