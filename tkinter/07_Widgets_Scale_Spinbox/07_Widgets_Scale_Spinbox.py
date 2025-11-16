# ----------------------------------------------------------------
# 07_Widgets_Scale_Spinbox.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Widgets: Scale and Spinbox")
    root.geometry("400x500")

    # --- 1. Scale Widget ---
    scale_frame = ttk.LabelFrame(root, text="Scale Widget Example")
    scale_frame.pack(padx=10, pady=10, fill=tk.X)

    # Tkinter variable to hold the scale's value
    volume_var = tk.DoubleVar()

    def on_volume_change(value):
        # The command callback receives the current value as a string
        current_volume = float(value)
        volume_label.config(text=f"Volume: {current_volume:.1f}%")
        print(f"Volume changed to: {current_volume:.1f}%")

    volume_scale = ttk.Scale(scale_frame,
                             from_=0, to=100,
                             orient=tk.HORIZONTAL, # Horizontal slider
                             command=on_volume_change,
                             variable=volume_var,
                             length=250) # Length of the slider
    volume_scale.set(75) # Set initial value
    volume_scale.pack(pady=10)

    volume_label = ttk.Label(scale_frame, text=f"Volume: {volume_var.get():.1f}%", font=("Arial", 12))
    volume_label.pack(pady=5)

    # --- 2. Spinbox Widget ---
    spinbox_frame = ttk.LabelFrame(root, text="Spinbox Widget Example")
    spinbox_frame.pack(padx=10, pady=10, fill=tk.X)

    # Tkinter variable to hold the spinbox's value
    quantity_var = tk.IntVar()

    def on_quantity_change():
        # The command callback does not receive arguments, so get value from variable
        current_quantity = quantity_var.get()
        quantity_label.config(text=f"Quantity: {current_quantity}")
        print(f"Quantity changed to: {current_quantity}")

    # Spinbox with a numerical range
    quantity_spinbox = ttk.Spinbox(spinbox_frame,
                                   from_=1, to=10,
                                   increment=1,
                                   textvariable=quantity_var,
                                   command=on_quantity_change,
                                   width=5,
                                   font=("Arial", 12))
    quantity_spinbox.set(3) # Set initial value
    quantity_spinbox.pack(pady=10)

    quantity_label = ttk.Label(spinbox_frame, text=f"Quantity: {quantity_var.get()}", font=("Arial", 12))
    quantity_label.pack(pady=5)

    # Spinbox with predefined values
    choice_var = tk.StringVar()
    def on_choice_change():
        messagebox.showinfo("Choice", f"You chose: {choice_var.get()}")

    choice_spinbox = ttk.Spinbox(spinbox_frame,
                                 values=("Apple", "Banana", "Orange", "Grape"),
                                 textvariable=choice_var,
                                 command=on_choice_change,
                                 wrap=True, # Wrap around when reaching ends
                                 width=15,
                                 font=("Arial", 12))
    choice_spinbox.set("Banana")
    choice_spinbox.pack(pady=10)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
