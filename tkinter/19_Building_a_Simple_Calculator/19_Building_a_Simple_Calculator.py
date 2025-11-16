# ----------------------------------------------------------------
# 19_Building_a_Simple_Calculator.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk

class CalculatorApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Simple Calculator")
        self.geometry("300x400")
        self.resizable(False, False)

        self.expression = ""
        self.input_text = tk.StringVar()

        self._create_widgets()

    def _create_widgets(self):
        # Display Entry
        input_frame = ttk.Frame(self)
        input_frame.pack(side=tk.TOP, fill=tk.BOTH, expand=True)

        input_field = ttk.Entry(input_frame, textvariable=self.input_text, font=('arial', 18, 'bold'),
                                justify=tk.RIGHT, state='readonly')
        input_field.pack(ipadx=8, pady=8, fill=tk.BOTH, expand=True)

        # Buttons Frame
        buttons_frame = ttk.Frame(self)
        buttons_frame.pack(side=tk.BOTTOM, fill=tk.BOTH, expand=True)

        # Configure grid weights for buttons_frame
        for i in range(4):
            buttons_frame.columnconfigure(i, weight=1)
        for i in range(5): # 5 rows of buttons
            buttons_frame.rowconfigure(i, weight=1)

        # Define button layout
        button_chars = [
            ('7', '8', '9', '/'),
            ('4', '5', '6', '*'),
            ('1', '2', '3', '-'),
            ('0', '.', '+', 'C'),
            ('=',)
        ]

        for r_idx, row_chars in enumerate(button_chars):
            for c_idx, char in enumerate(row_chars):
                if char == '=':
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx, columnspan=4) # No fg option in ttk.Button
                elif char in ('/', '*', '-', '+'):
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx) # No fg option in ttk.Button
                elif char == 'C':
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx) # No fg option in ttk.Button
                else:
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx)

    def _add_button(self, parent_frame, text, row, column, columnspan=1):
        button = ttk.Button(parent_frame, text=text,
                            command=lambda: self._button_click(text))
        button.grid(row=row, column=column, columnspan=columnspan,
                    sticky=tk.NSEW, padx=1, pady=1)

    def _button_click(self, char):
        if char == 'C':
            self.expression = ""
        elif char == '=':
            try:
                # Evaluate the expression. Be cautious with eval() in real apps.
                self.expression = str(eval(self.expression))
            except Exception:
                self.expression = "Error"
        else:
            self.expression += str(char)
        self.input_text.set(self.expression)

if __name__ == "__main__":
    app = CalculatorApp()
    app.mainloop()
