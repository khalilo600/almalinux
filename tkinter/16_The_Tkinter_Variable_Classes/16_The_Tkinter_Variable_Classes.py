# ----------------------------------------------------------------
# 16_The_Tkinter_Variable_Classes.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Tkinter Variable Classes")
    root.geometry("500x600")

    # --- 1. StringVar Example ---
    string_frame = ttk.LabelFrame(root, text="tk.StringVar()")
    string_frame.pack(padx=10, pady=10, fill=tk.X)

    my_string_var = tk.StringVar()
    my_string_var.set("Hello Tkinter Variables!")

    def on_string_var_change(*args): # *args is required for trace_add callback
        current_value = my_string_var.get()
        print(f"StringVar trace: {current_value}")
        # Update a separate label to show the traced value
        traced_string_label.config(text=f"Traced: {current_value}")

    # Link Entry and Label to the same StringVar
    ttk.Entry(string_frame, textvariable=my_string_var, width=40).pack(pady=5)
    ttk.Label(string_frame, textvariable=my_string_var, font=("Arial", 14, "bold")).pack(pady=5)

    # Trace changes to the StringVar
    my_string_var.trace_add("write", on_string_var_change)
    traced_string_label = ttk.Label(string_frame, text="", font=("Courier New", 10, "italic"))
    traced_string_label.pack(pady=5)

    ttk.Button(string_frame, text="Set StringVar to 'New Text'", command=lambda: my_string_var.set("New Text from Button")).pack(pady=5)


    # --- 2. IntVar Example ---
    int_frame = ttk.LabelFrame(root, text="tk.IntVar()")
    int_frame.pack(padx=10, pady=10, fill=tk.X)

    my_int_var = tk.IntVar()
    my_int_var.set(50)

    def on_int_var_change(*args):
        current_value = my_int_var.get()
        print(f"IntVar trace: {current_value}")
        traced_int_label.config(text=f"Traced: {current_value}")

    # Link Scale and Spinbox to the same IntVar
    ttk.Scale(int_frame, from_=0, to=100, variable=my_int_var, orient=tk.HORIZONTAL, length=200).pack(pady=5)
    ttk.Spinbox(int_frame, from_=0, to=100, textvariable=my_int_var, width=5).pack(pady=5)
    ttk.Label(int_frame, textvariable=my_int_var, font=("Arial", 14)).pack(pady=5)

    my_int_var.trace_add("write", on_int_var_change)
    traced_int_label = ttk.Label(int_frame, text="", font=("Courier New", 10, "italic"))
    traced_int_label.pack(pady=5)


    # --- 3. DoubleVar Example ---
    double_frame = ttk.LabelFrame(root, text="tk.DoubleVar()")
    double_frame.pack(padx=10, pady=10, fill=tk.X)

    my_double_var = tk.DoubleVar()
    my_double_var.set(3.14)

    def on_double_var_change(*args):
        current_value = my_double_var.get()
        print(f"DoubleVar trace: {current_value}")
        traced_double_label.config(text=f"Traced: {current_value:.2f}")

    ttk.Scale(double_frame, from_=0.0, to=10.0, resolution=0.1, variable=my_double_var, orient=tk.HORIZONTAL, length=200).pack(pady=5)
    ttk.Label(double_frame, textvariable=my_double_var, font=("Arial", 14)).pack(pady=5)

    my_double_var.trace_add("write", on_double_var_change)
    traced_double_label = ttk.Label(double_frame, text="", font=("Courier New", 10, "italic"))
    traced_double_label.pack(pady=5)


    # --- 4. BooleanVar Example ---
    boolean_frame = ttk.LabelFrame(root, text="tk.BooleanVar()")
    boolean_frame.pack(padx=10, pady=10, fill=tk.X)

    my_boolean_var = tk.BooleanVar()
    my_boolean_var.set(True)

    def on_boolean_var_change(*args):
        current_value = my_boolean_var.get()
        print(f"BooleanVar trace: {current_value}")
        traced_boolean_label.config(text=f"Traced: {current_value}")

    ttk.Checkbutton(boolean_frame, text="Enable Feature", variable=my_boolean_var, command=on_boolean_var_change).pack(pady=5)
    ttk.Label(boolean_frame, textvariable=my_boolean_var, font=("Arial", 14)).pack(pady=5)

    my_boolean_var.trace_add("write", on_boolean_var_change)
    traced_boolean_label = ttk.Label(boolean_frame, text="", font=("Courier New", 10, "italic"))
    traced_boolean_label.pack(pady=5)


    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
