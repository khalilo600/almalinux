import tkinter as tk
from tkinter import messagebox

def show_message():
    messagebox.showinfo("Info", "This is an info message.")

window = tk.Tk()
window.title("Advanced Tkinter")
button = tk.Button(window, text="Show Message", command=show_message)
button.pack()
window.mainloop()
