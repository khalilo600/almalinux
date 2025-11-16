# ----------------------------------------------------------------
# 10_Dialog_Boxes.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox
from tkinter import simpledialog

def main():
    root = tk.Tk()
    root.title("Dialog Boxes")
    root.geometry("500x400")

    # --- 1. messagebox Examples ---
    messagebox_frame = ttk.LabelFrame(root, text="tkinter.messagebox")
    messagebox_frame.pack(padx=10, pady=10, fill=tk.X)

    def show_info_dialog():
        messagebox.showinfo("Information", "This is an informational message.")

    def show_warning_dialog():
        messagebox.showwarning("Warning", "This is a warning message!")

    def show_error_dialog():
        messagebox.showerror("Error", "An error occurred!")

    def ask_question_dialog():
        response = messagebox.askquestion("Question", "Do you like Tkinter?")
        if response == 'yes':
            messagebox.showinfo("Response", "Great! Me too.")
        else:
            messagebox.showinfo("Response", "Oh, too bad.")

    def ask_yesno_dialog():
        response = messagebox.askyesno("Confirmation", "Are you sure you want to exit?")
        if response: # True for Yes, False for No
            root.quit()
        else:
            messagebox.showinfo("Stay", "Glad you decided to stay!")

    ttk.Button(messagebox_frame, text="Show Info", command=show_info_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(messagebox_frame, text="Show Warning", command=show_warning_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(messagebox_frame, text="Show Error", command=show_error_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(messagebox_frame, text="Ask Question", command=ask_question_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(messagebox_frame, text="Ask Yes/No", command=ask_yesno_dialog).pack(side=tk.LEFT, padx=5, pady=5)


    # --- 2. simpledialog Examples ---
    simpledialog_frame = ttk.LabelFrame(root, text="tkinter.simpledialog")
    simpledialog_frame.pack(padx=10, pady=10, fill=tk.X)

    def get_string_input():
        user_name = simpledialog.askstring("Name Input", "What is your name?")
        if user_name:
            messagebox.showinfo("Hello", f"Hello, {user_name}!")
        else:
            messagebox.showwarning("Input", "No name entered.")

    def get_integer_input():
        age = simpledialog.askinteger("Age Input", "How old are you?", minvalue=0, maxvalue=120)
        if age is not None:
            messagebox.showinfo("Age", f"You are {age} years old.")
        else:
            messagebox.showwarning("Input", "No age entered.")

    def get_float_input():
        price = simpledialog.askfloat("Price Input", "Enter a price:", minvalue=0.0, maxvalue=1000.0)
        if price is not None:
            messagebox.showinfo("Price", f"The price is ${price:.2f}.")
        else:
            messagebox.showwarning("Input", "No price entered.")

    ttk.Button(simpledialog_frame, text="Ask String", command=get_string_input).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(simpledialog_frame, text="Ask Integer", command=get_integer_input).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(simpledialog_frame, text="Ask Float", command=get_float_input).pack(side=tk.LEFT, padx=5, pady=5)


    # --- 3. Custom Dialog Example ---
    custom_dialog_frame = ttk.LabelFrame(root, text="Custom Dialog (tk.Toplevel)")
    custom_dialog_frame.pack(padx=10, pady=10, fill=tk.X)

    def open_custom_dialog():
        # Create a new top-level window
        dialog = tk.Toplevel(root)
        dialog.title("Custom Dialog")
        dialog.geometry("250x150")
        dialog.transient(root) # Make dialog appear on top of root
        dialog.grab_set() # Make dialog modal (blocks interaction with root)
        dialog.focus_set() # Set focus to dialog

        ttk.Label(dialog, text="This is a custom dialog!").pack(pady=15)
        ttk.Label(dialog, text="Enter something:").pack()
        custom_entry_var = tk.StringVar()
        custom_entry = ttk.Entry(dialog, textvariable=custom_entry_var)
        custom_entry.pack(pady=5)

        def on_dialog_close():
            messagebox.showinfo("Custom Dialog Input", f"You entered: {custom_entry_var.get()}")
            dialog.destroy()

        ttk.Button(dialog, text="OK", command=on_dialog_close).pack(pady=5)

        # Wait until the dialog window is closed
        root.wait_window(dialog)
        messagebox.showinfo("Root Window", "Custom dialog closed.")


    ttk.Button(custom_dialog_frame, text="Open Custom Dialog", command=open_custom_dialog).pack(pady=10)


    root.mainloop()

if __name__ == "__main__":
    main()
