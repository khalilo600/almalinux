# This script demonstrates creating tkinter widgets and events dynamically.
import tkinter as tk

def create_button(text):
    button = tk.Button(window, text=text, command=lambda: print(f"'{text}' button clicked"))
    button.pack()

window = tk.Tk()
window.title("Dynamic Events")

create_button("Button 1")
create_button("Button 2")

window.mainloop()
