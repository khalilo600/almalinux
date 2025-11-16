# ----------------------------------------------------------------
# 09_Widgets_Menu.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Widgets: Menu")
    root.geometry("500x400")

    # --- 1. Top-Level Menubar ---
    # Create the main menubar
    menubar = tk.Menu(root)
    root.config(menu=menubar) # Attach the menubar to the root window

    # --- File Menu ---
    file_menu = tk.Menu(menubar, tearoff=0) # tearoff=0 prevents the menu from being detachable
    menubar.add_cascade(label="File", menu=file_menu) # Add "File" to the menubar

    def new_file():
        messagebox.showinfo("File", "New File selected!")

    def open_file():
        messagebox.showinfo("File", "Open File selected!")

    file_menu.add_command(label="New", command=new_file, accelerator="Ctrl+N")
    file_menu.add_command(label="Open...", command=open_file, accelerator="Ctrl+O")
    file_menu.add_separator() # Adds a horizontal line separator
    file_menu.add_command(label="Exit", command=root.quit, accelerator="Alt+F4")

    # --- Edit Menu ---
    edit_menu = tk.Menu(menubar, tearoff=0)
    menubar.add_cascade(label="Edit", menu=edit_menu)

    def cut_text():
        messagebox.showinfo("Edit", "Cut selected!")
    def copy_text():
        messagebox.showinfo("Edit", "Copy selected!")
    def paste_text():
        messagebox.showinfo("Edit", "Paste selected!")

    edit_menu.add_command(label="Cut", command=cut_text)
    edit_menu.add_command(label="Copy", command=copy_text)
    edit_menu.add_command(label="Paste", command=paste_text)

    # --- Help Menu ---
    help_menu = tk.Menu(menubar, tearoff=0)
    menubar.add_cascade(label="Help", menu=help_menu)

    def show_about():
        messagebox.showinfo("About", "Tkinter Menu Example v1.0")

    help_menu.add_command(label="About", command=show_about)

    # --- 2. Pop-up (Context) Menu ---
    # Create a Text widget to demonstrate the context menu
    text_area = tk.Text(root, width=40, height=10, font=("Arial", 12))
    text_area.pack(pady=20, padx=20, fill=tk.BOTH, expand=True)
    text_area.insert(tk.END, "Right-click here for a context menu.\n\n")
    text_area.insert(tk.END, "You can also use the top-level menus.")

    # Create the context menu
    context_menu = tk.Menu(root, tearoff=0)
    context_menu.add_command(label="Cut", command=cut_text)
    context_menu.add_command(label="Copy", command=copy_text)
    context_menu.add_command(label="Paste", command=paste_text)
    context_menu.add_separator()
    context_menu.add_command(label="Select All", command=lambda: text_area.tag_add(tk.SEL, "1.0", tk.END))

    def show_context_menu(event):
        # Display the menu at the mouse's current position
        try:
            context_menu.post(event.x_root, event.y_root)
        finally:
            # make sure to release the grab (Tk 8.0+ only)
            context_menu.grab_release()

    # Bind the right-click event (<Button-3>) to the text area
    text_area.bind("<Button-3>", show_context_menu)

    # --- Keyboard Accelerators (Binding to root for global shortcuts) ---
    root.bind("<Control-n>", lambda event: new_file())
    root.bind("<Control-o>", lambda event: open_file())

    root.mainloop()

if __name__ == "__main__":
    main()
