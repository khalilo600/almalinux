# ----------------------------------------------------------------
# 03_Layout_Management_Pack_Grid_Place.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk

def create_pack_layout(parent):
    frame = ttk.LabelFrame(parent, text="Pack Manager")
    frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    ttk.Label(frame, text="Top (default)").pack(pady=5)
    ttk.Label(frame, text="Left").pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Label(frame, text="Right").pack(side=tk.RIGHT, padx=5, pady=5)
    ttk.Label(frame, text="Bottom").pack(side=tk.BOTTOM, pady=5)
    ttk.Button(frame, text="Fill X").pack(fill=tk.X, padx=5, pady=5)
    ttk.Button(frame, text="Expand").pack(expand=True, fill=tk.BOTH, padx=5, pady=5)

def create_grid_layout(parent):
    frame = ttk.LabelFrame(parent, text="Grid Manager")
    frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    # Configure grid weights for responsiveness
    frame.columnconfigure(0, weight=1)
    frame.columnconfigure(1, weight=2) # Second column gets more space
    frame.rowconfigure(0, weight=1)
    frame.rowconfigure(1, weight=1)
    frame.rowconfigure(2, weight=1)

    ttk.Label(frame, text="Name:").grid(row=0, column=0, sticky=tk.W, padx=5, pady=5)
    ttk.Entry(frame).grid(row=0, column=1, sticky=tk.EW, padx=5, pady=5)

    ttk.Label(frame, text="Email:").grid(row=1, column=0, sticky=tk.W, padx=5, pady=5)
    ttk.Entry(frame).grid(row=1, column=1, sticky=tk.EW, padx=5, pady=5)

    ttk.Button(frame, text="Submit").grid(row=2, column=0, columnspan=2, pady=10)

def create_place_layout(parent):
    frame = ttk.LabelFrame(parent, text="Place Manager")
    frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    # Place widgets at absolute positions
    ttk.Label(frame, text="Absolute (10,10)").place(x=10, y=10)
    ttk.Button(frame, text="Relative (Center)").place(relx=0.5, rely=0.5, anchor=tk.CENTER)
    ttk.Label(frame, text="Relative (Bottom Right)").place(relx=1.0, rely=1.0, anchor=tk.SE)

    # Place with relative width/height
    ttk.Label(frame, text="50% Width", background="lightblue").place(relx=0.25, rely=0.1, relwidth=0.5, height=20)


def main():
    root = tk.Tk()
    root.title("Tkinter Layout Managers")
    root.geometry("600x700") # Larger window to accommodate all examples

    # Create a Notebook (tabbed interface) to show different layouts
    notebook = ttk.Notebook(root)
    notebook.pack(expand=True, fill=tk.BOTH, padx=10, pady=10)

    # Frame for Pack Manager
    pack_frame = ttk.Frame(notebook)
    notebook.add(pack_frame, text="Pack")
    create_pack_layout(pack_frame)

    # Frame for Grid Manager
    grid_frame = ttk.Frame(notebook)
    notebook.add(grid_frame, text="Grid")
    create_grid_layout(grid_frame)

    # Frame for Place Manager
    place_frame = ttk.Frame(notebook)
    notebook.add(place_frame, text="Place")
    create_place_layout(place_frame)

    root.mainloop()

if __name__ == "__main__":
    main()
