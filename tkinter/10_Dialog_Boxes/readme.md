# 10 Dialog Boxes

Tkinter provides several standard dialog boxes through the `tkinter.messagebox` and `tkinter.simpledialog` modules. These dialogs are useful for displaying messages, asking questions, getting simple input, and more.

## 1. `tkinter.messagebox`

The `messagebox` module provides functions to display various types of message boxes. These are modal dialogs, meaning the user must interact with them before returning to the main application.

### Common Message Box Types

*   `showinfo(title, message)`: Displays an informational message.
*   `showwarning(title, message)`: Displays a warning message.
*   `showerror(title, message)`: Displays an error message.
*   `askquestion(title, message)`: Asks a yes/no question, returns `'yes'` or `'no'`.
*   `askokcancel(title, message)`: Asks an OK/Cancel question, returns `True` or `False`.
*   `askyesno(title, message)`: Asks a Yes/No question, returns `True` or `False`.
*   `askretrycancel(title, message)`: Asks a Retry/Cancel question, returns `True` or `False`.

### Example

```python
import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def show_info():
    messagebox.showinfo("Information", "This is an informational message.")

def ask_question():
    response = messagebox.askyesno("Question", "Do you want to proceed?")
    if response:
        print("User chose Yes")
    else:
        print("User chose No")

root = tk.Tk()
root.title("Messagebox Examples")

ttk.Button(root, text="Show Info", command=show_info).pack(pady=5)
ttk.Button(root, text="Ask Yes/No", command=ask_question).pack(pady=5)

root.mainloop()
```

## 2. `tkinter.simpledialog`

The `simpledialog` module provides functions for simple input dialogs.

### Common Simple Dialog Types

*   `askstring(title, prompt)`: Asks for a string input. Returns the string or `None` if canceled.
*   `askinteger(title, prompt, **options)`: Asks for an integer input. Returns the integer or `None` if canceled. Options include `minvalue`, `maxvalue`.
*   `askfloat(title, prompt, **options)`: Asks for a float input. Returns the float or `None` if canceled. Options include `minvalue`, `maxvalue`.

### Example

```python
import tkinter as tk
from tkinter import ttk
from tkinter import simpledialog

def get_string_input():
    user_input = simpledialog.askstring("Input", "What is your name?")
    if user_input:
        print(f"Hello, {user_input}!")
    else:
        print("No name entered.")

def get_integer_input():
    age = simpledialog.askinteger("Input", "How old are you?", minvalue=0, maxvalue=120)
    if age is not None:
        print(f"You are {age} years old.")
    else:
        print("No age entered.")

root = tk.Tk()
root.title("Simpledialog Examples")

ttk.Button(root, text="Get String", command=get_string_input).pack(pady=5)
ttk.Button(root, text="Get Integer", command=get_integer_input).pack(pady=5)

root.mainloop()
```

## 3. Custom Dialogs

For more complex dialogs, you can create your own custom top-level windows using `tk.Toplevel`. This allows you to design the dialog with any widgets and layout managers you need.

```python
import tkinter as tk
from tkinter import ttk

def open_custom_dialog():
    dialog = tk.Toplevel(root)
    dialog.title("Custom Dialog")
    dialog.geometry("200x100")
    dialog.transient(root) # Make dialog appear on top of root
    dialog.grab_set() # Make dialog modal
    dialog.focus_set() # Set focus to dialog

    ttk.Label(dialog, text="This is a custom dialog.").pack(pady=10)
    ttk.Button(dialog, text="Close", command=dialog.destroy).pack(pady=5)

    root.wait_window(dialog) # Wait for dialog to close

root = tk.Tk()
root.title("Custom Dialog Example")
ttk.Button(root, text="Open Custom Dialog", command=open_custom_dialog).pack(pady=20)
root.mainloop()
```
