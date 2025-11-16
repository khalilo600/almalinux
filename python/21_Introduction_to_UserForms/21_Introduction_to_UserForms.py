# This script provides a very basic introduction to creating a GUI with tkinter.

import tkinter as tk

# Create the main window
window = tk.Tk()
window.title("My First GUI")

# Create a label
label = tk.Label(window, text="Hello, Tkinter!")
label.pack()

# Start the event loop
window.mainloop()

# This will open a small window with the text "Hello, Tkinter!".
