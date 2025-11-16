# ----------------------------------------------------------------
# 02_Widgets_Label_Button_Entry.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox # For showing message boxes

def main():
    root = tk.Tk()
    root.title("Widgets: Label, Button, Entry")
    root.geometry("400x300")
    root.resizable(False, False) # Prevent resizing

    # --- 1. Label Widget ---
    # Displays static text.
    title_label = ttk.Label(root, text="Widget Demonstration", font=("Arial", 18, "bold"), foreground="navy")
    title_label.pack(pady=10)

    info_label = ttk.Label(root, text="Enter your name below:", font=("Helvetica", 12))
    info_label.pack(pady=5)

    # --- 2. Entry Widget ---
    # Allows single-line text input.
    name_var = tk.StringVar() # A special Tkinter variable to hold the Entry's text
    name_entry = ttk.Entry(root, textvariable=name_var, width=30, font=("Arial", 12))
    name_entry.pack(pady=5)
    name_entry.focus() # Set focus to this entry when the app starts

    # --- 3. Button Widget ---
    # Triggers an action when clicked.
    def greet_user():
        user_name = name_var.get() # Get the current text from the Entry widget
        if user_name:
            messagebox.showinfo("Greeting", f"Hello, {user_name}!")
        else:
            messagebox.showwarning("Input Error", "Please enter your name!")

    greet_button = ttk.Button(root, text="Greet Me", command=greet_user)
    greet_button.pack(pady=10)

    # --- Dynamic Label Update ---
    # A label that updates its text based on the Entry widget's content
    dynamic_label_text = tk.StringVar()
    dynamic_label_text.set("Your name will appear here.")

    def update_dynamic_label(*args): # *args to accept potential event arguments
        current_name = name_var.get()
        if current_name:
            dynamic_label_text.set(f"You typed: {current_name}")
        else:
            dynamic_label_text.set("Your name will appear here.")

    # Link the StringVar to the update function
    name_var.trace_add("write", update_dynamic_label)

    dynamic_label = ttk.Label(root, textvariable=dynamic_label_text, font=("Courier New", 10), foreground="gray")
    dynamic_label.pack(pady=5)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
