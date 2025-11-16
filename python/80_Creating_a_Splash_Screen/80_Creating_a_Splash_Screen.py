# This script demonstrates creating a simple splash screen with tkinter.
import tkinter as tk

def main_window():
    splash_root.destroy()
    root = tk.Tk()
    root.title("Main Application")
    label = tk.Label(root, text="This is the main application.")
    label.pack()
    root.mainloop()

splash_root = tk.Tk()
splash_root.title("Splash Screen")
splash_label = tk.Label(splash_root, text="Loading...")
splash_label.pack()

splash_root.after(3000, main_window)
splash_root.mainloop()
