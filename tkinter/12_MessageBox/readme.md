# 12 MessageBox

The `tkinter.messagebox` module provides functions to display various types of message boxes. These are modal dialogs, meaning the user must interact with them before returning to the main application. This lesson focuses specifically on the `messagebox` module.

## Common Message Box Types

*   `showinfo(title, message, **options)`: Displays an informational message. Returns `None`.
*   `showwarning(title, message, **options)`: Displays a warning message. Returns `None`.
*   `showerror(title, message, **options)`: Displays an error message. Returns `None`.
*   `askquestion(title, message, **options)`: Asks a yes/no question. Returns `'yes'` or `'no'`.
*   `askokcancel(title, message, **options)`: Asks an OK/Cancel question. Returns `True` for OK, `False` for Cancel.
*   `askyesno(title, message, **options)`: Asks a Yes/No question. Returns `True` for Yes, `False` for No.
*   `askyesnocancel(title, message, **options)`: Asks a Yes/No/Cancel question. Returns `True` for Yes, `False` for No, `None` for Cancel.
*   `askretrycancel(title, message, **options)`: Asks a Retry/Cancel question. Returns `True` for Retry, `False` for Cancel.

### Common Options for Message Boxes

*   `icon`: Specifies the icon to display (`info`, `warning`, `error`).
*   `default`: Specifies the default button (e.g., `tk.YES`, `tk.NO`, `tk.OK`, `tk.CANCEL`, `tk.RETRY`).

## Example Usage

```python
import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def show_info_dialog():
    messagebox.showinfo("Information", "This is an informational message.")

def show_warning_dialog():
    messagebox.showwarning("Warning", "This is a warning message!")

def show_error_dialog():
    messagebox.showerror("Error", "An error occurred!")

def ask_question_dialog():
    response = messagebox.askquestion("Question", "Do you like Tkinter?")
    if response == 'yes':
        messagebox.showinfo("Response", "You chose Yes!")
    else:
        messagebox.showinfo("Response", "You chose No!")

def ask_yesno_dialog():
    response = messagebox.askyesno("Confirmation", "Are you sure you want to proceed?")
    if response: # True for Yes
        messagebox.showinfo("Proceed", "Proceeding with the action.")
    else: # False for No
        messagebox.showinfo("Cancel", "Action cancelled.")

root = tk.Tk()
root.title("MessageBox Examples")

ttk.Button(root, text="Show Info", command=show_info_dialog).pack(pady=5)
ttk.Button(root, text="Show Warning", command=show_warning_dialog).pack(pady=5)
ttk.Button(root, text="Show Error", command=show_error_dialog).pack(pady=5)
ttk.Button(root, text="Ask Question", command=ask_question_dialog).pack(pady=5)
ttk.Button(root, text="Ask Yes/No", command=ask_yesno_dialog).pack(pady=5)

root.mainloop()
```

## Important Considerations

*   **Modality:** All `messagebox` dialogs are modal, meaning they block interaction with the parent window until they are closed.
*   **Return Values:** Pay attention to the return values of the `ask...` functions, as they differ (strings like `'yes'/'no'` vs. booleans `True`/`False`).
*   **Blocking:** The script execution pauses until the user closes the message box.
