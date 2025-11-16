# ----------------------------------------------------------------
# 18_Object_Oriented_Tkinter.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

# --- 1. Simple OOP Tkinter Application (inheriting from tk.Tk) ---
class CounterApp(tk.Tk):
    def __init__(self):
        super().__init__() # Call the constructor of tk.Tk
        self.title("OOP Counter App")
        self.geometry("300x150")
        self.resizable(False, False)

        self.count = 0
        # Tkinter variable to automatically update the label
        self.count_var = tk.StringVar(value=str(self.count))

        self._create_widgets()

    def _create_widgets(self):
        # Display label
        self.label = ttk.Label(self, textvariable=self.count_var, font=("Arial", 24))
        self.label.pack(pady=20)

        # Buttons frame
        button_frame = ttk.Frame(self)
        button_frame.pack()

        # Increment button
        increment_button = ttk.Button(button_frame, text="Increment", command=self.increment_count)
        increment_button.pack(side=tk.LEFT, padx=5)

        # Decrement button
        decrement_button = ttk.Button(button_frame, text="Decrement", command=self.decrement_count)
        decrement_button.pack(side=tk.LEFT, padx=5)

    def increment_count(self):
        self.count += 1
        self.count_var.set(str(self.count))

    def decrement_count(self):
        self.count -= 1
        self.count_var.set(str(self.count))


# --- 2. Composing Custom Widgets (inheriting from ttk.Frame) ---
class CustomInputFrame(ttk.Frame):
    def __init__(self, parent, label_text, button_text, command, **kwargs):
        super().__init__(parent, **kwargs)

        self.label = ttk.Label(self, text=label_text)
        self.label.pack(side=tk.LEFT, padx=5)

        self.entry_var = tk.StringVar()
        self.entry = ttk.Entry(self, textvariable=self.entry_var, width=20)
        self.entry.pack(side=tk.LEFT, padx=5)

        self.button = ttk.Button(self, text=button_text, command=command)
        self.button.pack(side=tk.LEFT, padx=5)

    def get_entry_text(self):
        return self.entry_var.get()

    def clear_entry(self):
        self.entry_var.set("")


class OOPApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Modular OOP Tkinter App")
        self.geometry("400x250")

        self._create_main_widgets()

    def _create_main_widgets(self):
        ttk.Label(self, text="Welcome to the OOP App!", font=("Arial", 16, "bold")).pack(pady=10)

        # Create an instance of our custom input frame
        self.input_frame = CustomInputFrame(self,
                                            label_text="Your Name:",
                                            button_text="Submit Name",
                                            command=self._submit_name_action,
                                            padding=10)
        self.input_frame.pack(pady=10)

        self.display_label = ttk.Label(self, text="Name will appear here.", font=("Arial", 12))
        self.display_label.pack(pady=10)

        ttk.Button(self, text="Exit", command=self.destroy).pack(pady=20)

    def _submit_name_action(self):
        name = self.input_frame.get_entry_text()
        if name:
            self.display_label.config(text=f"Hello, {name}!")
            self.input_frame.clear_entry()
        else:
            messagebox.showwarning("Input Error", "Please enter a name.")


if __name__ == "__main__":
    # Run the simple counter app
    print("--- Running CounterApp ---")
    counter_app = CounterApp()
    counter_app.mainloop()

    # Run the modular OOP app
    print("\n--- Running OOPApp ---")
    oop_app = OOPApp()
    oop_app.mainloop()
