# 15 Custom Widgets

While Tkinter provides a rich set of built-in widgets, you might sometimes need functionality or a visual appearance that isn't directly available. In such cases, you can create your own custom widgets.

There are two main approaches to creating custom widgets in Tkinter:

1.  **Composing existing widgets:** Combining multiple standard Tkinter widgets into a new, reusable component.
2.  **Subclassing existing widgets:** Inheriting from a standard Tkinter widget and extending its functionality or appearance.

## 1. Composing Existing Widgets

This is the most common and often the easiest way to create custom widgets. You create a new class that inherits from `tk.Frame` (or `ttk.Frame`) and then place other standard widgets inside it.

### Example: A Labeled Entry Widget

Let's create a custom widget that combines a `Label` and an `Entry` field, making it reusable for forms.

```python
import tkinter as tk
from tkinter import ttk

class LabeledEntry(ttk.Frame):
    def __init__(self, parent, label_text, entry_width=20, **kwargs):
        super().__init__(parent, **kwargs)

        self.label = ttk.Label(self, text=label_text)
        self.label.pack(side=tk.LEFT, padx=5, pady=5)

        self.entry_var = tk.StringVar()
        self.entry = ttk.Entry(self, textvariable=self.entry_var, width=entry_width)
        self.entry.pack(side=tk.LEFT, padx=5, pady=5, fill=tk.X, expand=True)

    def get_text(self):
        return self.entry_var.get()

    def set_text(self, text):
        self.entry_var.set(text)

# Usage
root = tk.Tk()
root.title("Custom Labeled Entry")

name_input = LabeledEntry(root, "Name:", entry_width=25)
name_input.pack(pady=10)

email_input = LabeledEntry(root, "Email:", entry_width=30)
email_input.pack(pady=10)

def submit():
    print(f"Name: {name_input.get_text()}")
    print(f"Email: {email_input.get_text()}")

ttk.Button(root, text="Submit", command=submit).pack(pady=10)

root.mainloop()
```

## 2. Subclassing Existing Widgets

This approach is used when you want to modify the behavior or appearance of a single existing widget significantly. You inherit directly from the widget class (e.g., `tk.Button`, `tk.Canvas`) and override its methods or add new ones.

### Example: A Clickable Label

Let's create a `ClickableLabel` that behaves like a button but looks like a label.

```python
import tkinter as tk
from tkinter import ttk

class ClickableLabel(ttk.Label):
    def __init__(self, parent, command=None, **kwargs):
        super().__init__(parent, **kwargs)
        self.command = command
        self.bind("<Button-1>", self._on_click) # Bind left mouse click

        # Optional: Change cursor on hover to indicate clickability
        self.bind("<Enter>", lambda e: self.config(cursor="hand2"))
        self.bind("<Leave>", lambda e: self.config(cursor=""))

    def _on_click(self, event):
        if self.command:
            self.command()

# Usage
root = tk.Tk()
root.title("Custom Clickable Label")

def on_label_click():
    print("Custom label was clicked!")

my_clickable_label = ClickableLabel(root, text="Click Me!", command=on_label_click,
                                    font=("Arial", 16, "underline"), foreground="blue")
my_clickable_label.pack(pady=20)

root.mainloop()
```

## When to Use Which Approach

*   **Composition:** Prefer composition when your custom widget is a collection of other widgets. It's generally simpler and more flexible.
*   **Subclassing:** Use subclassing when you need to fundamentally alter the behavior or drawing of a single existing widget.

Custom widgets promote code reusability and help keep your application's code organized and maintainable.
