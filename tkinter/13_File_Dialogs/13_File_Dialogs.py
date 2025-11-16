# ----------------------------------------------------------------
# 13_File_Dialogs.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import filedialog
from tkinter import messagebox
import os

def main():
    root = tk.Tk()
    root.title("File Dialog Examples")
    root.geometry("400x300")

    # --- 1. Open Single File Dialog ---
    def open_single_file():
        file_path = filedialog.askopenfilename(
            title="Select a Text File",
            initialdir=os.getcwd(), # Start in the current working directory
            filetypes=[("Text files", "*.txt"), ("Python files", "*.py"), ("All files", "*.*")]
        )
        if file_path:
            messagebox.showinfo("File Selected", f"Selected file: {file_path}")
            try:
                with open(file_path, 'r') as f:
                    content = f.read()
                    print(f"Content of {os.path.basename(file_path)}:\n{content[:200]}...") # Print first 200 chars
            except Exception as e:
                messagebox.showerror("Error", f"Could not read file: {e}")
        else:
            messagebox.showwarning("No Selection", "No file was selected.")

    ttk.Button(root, text="Open Single File", command=open_single_file).pack(pady=5)

    # --- 2. Open Multiple Files Dialog ---
    def open_multiple_files():
        file_paths = filedialog.askopenfilenames(
            title="Select Multiple Files",
            initialdir=os.getcwd(),
            filetypes=[("All files", "*.*")]
        )
        if file_paths:
            messagebox.showinfo("Files Selected", f"Selected {len(file_paths)} files.")
            for path in file_paths:
                print(f"Selected: {path}")
        else:
            messagebox.showwarning("No Selection", "No files were selected.")

    ttk.Button(root, text="Open Multiple Files", command=open_multiple_files).pack(pady=5)

    # --- 3. Save File Dialog ---
    def save_file_as():
        file_path = filedialog.asksaveasfilename(
            title="Save File As",
            initialdir=os.getcwd(),
            defaultextension=".txt", # Default extension if user doesn't provide one
            filetypes=[("Text files", "*.txt"), ("All files", "*.*")]
        )
        if file_path:
            messagebox.showinfo("File Saved", f"File will be saved to: {file_path}")
            try:
                with open(file_path, 'w') as f:
                    f.write("This content was saved from a Tkinter application.")
                messagebox.showinfo("Success", "Content saved successfully!")
            except Exception as e:
                messagebox.showerror("Error", f"Could not save file: {e}")
        else:
            messagebox.showwarning("No Selection", "Save operation cancelled.")

    ttk.Button(root, text="Save File As", command=save_file_as).pack(pady=5)

    # --- 4. Ask Directory Dialog ---
    def select_directory():
        dir_path = filedialog.askdirectory(
            title="Select a Directory",
            initialdir=os.getcwd()
        )
        if dir_path:
            messagebox.showinfo("Directory Selected", f"Selected directory: {dir_path}")
            print(f"Selected directory: {dir_path}")
        else:
            messagebox.showwarning("No Selection", "No directory was selected.")

    ttk.Button(root, text="Select Directory", command=select_directory).pack(pady=5)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
