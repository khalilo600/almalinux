import tkinter as tk
from tkinter import ttk
window = tk.Tk()
window.title("Tkinter Widgets")
combo = ttk.Combobox(window, values=["Option 1", "Option 2"])
combo.pack()
listbox = tk.Listbox(window)
listbox.insert(1, "Item 1")
listbox.insert(2, "Item 2")
listbox.pack()
window.mainloop()
