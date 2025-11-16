# ----------------------------------------------------------------
# 15_Custom_Widgets.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

# --- 1. Custom Widget by Composition: LabeledEntry ---
# Combines a Label and an Entry widget into a single reusable component.
class LabeledEntry(ttk.Frame):
    def __init__(self, parent, label_text, entry_width=25, entry_show="", **kwargs):
        super().__init__(parent, **kwargs)

        # Configure grid for this frame to make it responsive
        self.columnconfigure(1, weight=1)

        self.label = ttk.Label(self, text=label_text)
        self.label.grid(row=0, column=0, sticky=tk.W, padx=5, pady=5)

        self.entry_var = tk.StringVar()
        self.entry = ttk.Entry(self, textvariable=self.entry_var, width=entry_width, show=entry_show)
        self.entry.grid(row=0, column=1, sticky=tk.EW, padx=5, pady=5)

    def get_text(self):
        return self.entry_var.get()

    def set_text(self, text):
        self.entry_var.set(text)

    def clear_text(self):
        self.entry_var.set("")

# --- 2. Custom Widget by Subclassing: ClickableLabel ---
# Inherits from ttk.Label and adds button-like click functionality.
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

def main():
    root = tk.Tk()
    root.title("Custom Widgets")
    root.geometry("400x500")

    # --- LabeledEntry Usage ---
    labeled_entry_frame = ttk.LabelFrame(root, text="Custom LabeledEntry Widget")
    labeled_entry_frame.pack(padx=10, pady=10, fill=tk.X)

    username_input = LabeledEntry(labeled_entry_frame, "Username:", entry_width=30)
    username_input.pack(pady=5, fill=tk.X)

    password_input = LabeledEntry(labeled_entry_frame, "Password:", entry_width=30, entry_show="*")
    password_input.pack(pady=5, fill=tk.X)

    def login():
        user = username_input.get_text()
        pwd = password_input.get_text()
        if user == "admin" and pwd == "password":
            messagebox.showinfo("Login", "Login Successful!")
        else:
            messagebox.showerror("Login", "Invalid Credentials!")
        username_input.clear_text()
        password_input.clear_text()

    ttk.Button(labeled_entry_frame, text="Login", command=login).pack(pady=10)

    # --- ClickableLabel Usage ---
    clickable_label_frame = ttk.LabelFrame(root, text="Custom ClickableLabel Widget")
    clickable_label_frame.pack(padx=10, pady=10, fill=tk.X)

    def on_custom_label_click():
        messagebox.showinfo("Clickable Label", "You clicked the custom label!")

    my_clickable_label = ClickableLabel(clickable_label_frame, text="Click This Special Label!",
                                        command=on_custom_label_click,
                                        font=("Arial", 14, "underline"), foreground="blue")
    my_clickable_label.pack(pady=20)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
