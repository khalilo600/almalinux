# 19 Building a Simple Calculator

This lesson guides you through building a basic calculator application using Tkinter. This project will integrate several concepts learned in previous lessons, including widgets, layout management, and event handling.

## Project Goal

Create a calculator with:

*   A display area to show input and results.
*   Buttons for numbers (0-9).
*   Buttons for basic arithmetic operations (+, -, *, /).
*   Buttons for clear (C) and equals (=).

## Step-by-Step Implementation

### 1. Basic Structure

Start with a main application class that inherits from `tk.Tk`.

```python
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

        # ... buttons will go here ...
```

### 2. Number and Operator Buttons

Use `grid()` layout manager for the buttons to create a calculator-like grid.

```python
        # Row 1: 7, 8, 9, /
        self._add_button(buttons_frame, '7', 1, 0)
        self._add_button(buttons_frame, '8', 1, 1)
        self._add_button(buttons_frame, '9', 1, 2)
        self._add_button(buttons_frame, '/', 1, 3, fg='orange')

        # Row 2: 4, 5, 6, *
        self._add_button(buttons_frame, '4', 2, 0)
        self._add_button(buttons_frame, '5', 2, 1)
        self._add_button(buttons_frame, '6', 2, 2)
        self._add_button(buttons_frame, '*', 2, 3, fg='orange')

        # Row 3: 1, 2, 3, -
        self._add_button(buttons_frame, '1', 3, 0)
        self._add_button(buttons_frame, '2', 3, 1)
        self._add_button(buttons_frame, '3', 3, 2)
        self._add_button(buttons_frame, '-', 3, 3, fg='orange')

        # Row 4: 0, ., +, C
        self._add_button(buttons_frame, '0', 4, 0)
        self._add_button(buttons_frame, '.', 4, 1)
        self._add_button(buttons_frame, '+', 4, 2, fg='orange')
        self._add_button(buttons_frame, 'C', 4, 3, fg='red')

        # Row 5: =
        self._add_button(buttons_frame, '=', 5, 0, columnspan=4, fg='green')
```

### 3. Event Handling Logic

Implement methods to handle button clicks:

*   `_add_button(parent, text, row, column, columnspan=1, fg='black')`: A helper to create and place buttons.
*   `_button_click(char)`: Appends numbers/operators to the `expression`.
*   `_clear_display()`: Clears the `expression`.
*   `_calculate()`: Evaluates the `expression` and displays the result. Use `eval()` carefully, or a safer alternative.

```python
    def _button_click(self, char):
        if char == 'C':
            self.expression = ""
        elif char == '=':
            try:
                self.expression = str(eval(self.expression))
            except Exception as e:
                self.expression = "Error"
        else:
            self.expression += str(char)
        self.input_text.set(self.expression)
```

### Full Code Structure

```python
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
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx, columnspan=4, fg='green')
                elif char in ('/', '*', '-', '+'):
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx, fg='orange')
                elif char == 'C':
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx, fg='red')
                else:
                    self._add_button(buttons_frame, char, r_idx + 1, c_idx)

    def _add_button(self, parent_frame, text, row, column, columnspan=1, fg='black'):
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
```
