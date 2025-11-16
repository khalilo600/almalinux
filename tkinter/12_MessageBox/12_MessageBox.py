# ----------------------------------------------------------------
# 12_MessageBox.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("MessageBox Examples")
    root.geometry("400x500")

    # --- 1. Informational Message Boxes ---
    info_frame = ttk.LabelFrame(root, text="Informational Dialogs")
    info_frame.pack(padx=10, pady=10, fill=tk.X)

    def show_info_dialog():
        messagebox.showinfo("Information", "This is a general information message.")

    def show_warning_dialog():
        messagebox.showwarning("Warning", "Something might be wrong or unexpected!")

    def show_error_dialog():
        messagebox.showerror("Error", "An critical error has occurred!")

    ttk.Button(info_frame, text="Show Info", command=show_info_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(info_frame, text="Show Warning", command=show_warning_dialog).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(info_frame, text="Show Error", command=show_error_dialog).pack(side=tk.LEFT, padx=5, pady=5)


    # --- 2. Question/Confirmation Message Boxes ---
    question_frame = ttk.LabelFrame(root, text="Question/Confirmation Dialogs")
    question_frame.pack(padx=10, pady=10, fill=tk.X)

    def ask_question_dialog():
        # Returns 'yes' or 'no'
        response = messagebox.askquestion("Question", "Do you want to save changes?")
        if response == 'yes':
            messagebox.showinfo("Result", "Changes will be saved.")
        else:
            messagebox.showinfo("Result", "Changes will NOT be saved.")

    def ask_okcancel_dialog():
        # Returns True for OK, False for Cancel
        response = messagebox.askokcancel("Confirm Action", "Are you sure you want to delete this item?")
        if response:
            messagebox.showinfo("Result", "Item deleted.")
        else:
            messagebox.showinfo("Result", "Deletion cancelled.")

    def ask_yesno_dialog():
        # Returns True for Yes, False for No
        response = messagebox.askyesno("Proceed?", "Do you wish to continue with the operation?")
        if response:
            messagebox.showinfo("Result", "Operation continued.")
        else:
            messagebox.showinfo("Result", "Operation stopped.")

    def ask_yesnocancel_dialog():
        # Returns True for Yes, False for No, None for Cancel
        response = messagebox.askyesnocancel("Save?", "Do you want to save before quitting?")
        if response is True:
            messagebox.showinfo("Result", "Saving and quitting.")
        elif response is False:
            messagebox.showinfo("Result", "Quitting without saving.")
        else: # response is None
            messagebox.showinfo("Result", "Operation cancelled.")

    def ask_retrycancel_dialog():
        # Returns True for Retry, False for Cancel
        response = messagebox.askretrycancel("Connection Error", "Failed to connect. Retry?")
        if response:
            messagebox.showinfo("Result", "Retrying connection...")
        else:
            messagebox.showinfo("Result", "Connection attempt cancelled.")


    ttk.Button(question_frame, text="Ask Question", command=ask_question_dialog).pack(pady=5)
    ttk.Button(question_frame, text="Ask OK/Cancel", command=ask_okcancel_dialog).pack(pady=5)
    ttk.Button(question_frame, text="Ask Yes/No", command=ask_yesno_dialog).pack(pady=5)
    ttk.Button(question_frame, text="Ask Yes/No/Cancel", command=ask_yesnocancel_dialog).pack(pady=5)
    ttk.Button(question_frame, text="Ask Retry/Cancel", command=ask_retrycancel_dialog).pack(pady=5)


    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
