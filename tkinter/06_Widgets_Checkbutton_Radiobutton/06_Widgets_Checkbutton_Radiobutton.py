# ----------------------------------------------------------------
# 06_Widgets_Checkbutton_Radiobutton.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Widgets: Checkbutton and Radiobutton")
    root.geometry("400x450")

    # --- 1. Checkbutton Widget ---
    check_frame = ttk.LabelFrame(root, text="Checkbutton Example")
    check_frame.pack(padx=10, pady=10, fill=tk.X)

    # Tkinter variable to hold the state of the checkbutton
    # Use tk.IntVar for 0/1 or tk.BooleanVar for True/False
    agree_var = tk.IntVar()

    def on_checkbutton_toggle():
        if agree_var.get() == 1:
            status_label.config(text="You agreed to the terms!")
        else:
            status_label.config(text="You did NOT agree to the terms.")

    checkbutton = ttk.Checkbutton(check_frame,
                                  text="I agree to the terms and conditions",
                                  variable=agree_var,
                                  command=on_checkbutton_toggle)
    checkbutton.pack(pady=10)

    status_label = ttk.Label(check_frame, text="Please make a selection.")
    status_label.pack(pady=5)

    # --- 2. Radiobutton Widget ---
    radio_frame = ttk.LabelFrame(root, text="Radiobutton Example")
    radio_frame.pack(padx=10, pady=10, fill=tk.X)

    # Tkinter variable to hold the value of the selected radiobutton in the group
    # All radiobuttons in a group must share the same variable.
    selected_option = tk.StringVar()

    def on_radiobutton_select():
        messagebox.showinfo("Selection", f"You selected: {selected_option.get()}")
        radio_status_label.config(text=f"Current selection: {selected_option.get()}")

    # Create a group of radiobuttons
    radio1 = ttk.Radiobutton(radio_frame, text="Option A: Red", variable=selected_option, value="Red", command=on_radiobutton_select)
    radio2 = ttk.Radiobutton(radio_frame, text="Option B: Green", variable=selected_option, value="Green", command=on_radiobutton_select)
    radio3 = ttk.Radiobutton(radio_frame, text="Option C: Blue", variable=selected_option, value="Blue", command=on_radiobutton_select)

    radio1.pack(anchor=tk.W, pady=2) # anchor=tk.W aligns to the west (left)
    radio2.pack(anchor=tk.W, pady=2)
    radio3.pack(anchor=tk.W, pady=2)

    # Pre-select an option
    selected_option.set("Green")
    radio_status_label = ttk.Label(radio_frame, text=f"Current selection: {selected_option.get()}")
    radio_status_label.pack(pady=5)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
