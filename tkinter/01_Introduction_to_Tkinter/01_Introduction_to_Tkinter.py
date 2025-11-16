# ----------------------------------------------------------------
# 01_Introduction_to_Tkinter.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk # ttk provides themed widgets, often looks better

def main():
    # 1. Create the main window
    root = tk.Tk()
    root.title("My First Tkinter App") # Set the window title
    root.geometry("300x200") # Set initial window size (width x height)

    # 2. Create a widget (Label)
    # A Label widget is used to display text or images.
    label = ttk.Label(root, text="Hello, Tkinter!", font=("Arial", 16))

    # 3. Apply a layout manager to place the widget
    # The .pack() method organizes widgets in blocks.
    # padx and pady add horizontal and vertical padding around the widget.
    label.pack(padx=50, pady=50)

    # 4. Create another widget (Button)
    # A Button widget is a clickable button.
    # The 'command' argument specifies a function to call when the button is clicked.
    def on_button_click():
        label.config(text="Button Clicked!") # Change the label text

    button = ttk.Button(root, text="Click Me", command=on_button_click)
    button.pack(pady=10) # Place the button below the label

    # 5. Enter the main event loop
    # This method makes the application run and respond to user interactions.
    # It continuously checks for events (like button clicks, key presses, etc.)
    # and dispatches them to the appropriate handlers.
    root.mainloop()

if __name__ == "__main__":
    main()
