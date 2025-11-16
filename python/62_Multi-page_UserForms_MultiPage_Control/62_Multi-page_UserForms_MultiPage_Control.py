# This script demonstrates creating a multi-page GUI with tkinter's Notebook widget.
import tkinter as tk
from tkinter import ttk

window = tk.Tk()
window.title("Tkinter Notebook")

notebook = ttk.Notebook(window)

page1 = ttk.Frame(notebook)
page2 = ttk.Frame(notebook)

notebook.add(page1, text='Page One')
notebook.add(page2, text='Page Two')

ttk.Label(page1, text="This is page one").pack()
ttk.Label(page2, text="This is page two").pack()

notebook.pack()
window.mainloop()
