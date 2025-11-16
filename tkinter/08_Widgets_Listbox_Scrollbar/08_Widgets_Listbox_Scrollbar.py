# ----------------------------------------------------------------
# 08_Widgets_Listbox_Scrollbar.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Widgets: Listbox and Scrollbar")
    root.geometry("400x500")

    # --- 1. Listbox Widget ---
    listbox_frame = ttk.LabelFrame(root, text="Listbox Example")
    listbox_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    # Create a Listbox
    # selectmode=tk.SINGLE (default), tk.BROWSE, tk.MULTIPLE, tk.EXTENDED
    my_listbox = tk.Listbox(listbox_frame, height=8, selectmode=tk.EXTENDED, font=("Arial", 12))
    my_listbox.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

    # Insert items
    fruits = ["Apple", "Banana", "Orange", "Grape", "Strawberry", "Mango", "Pineapple", "Cherry", "Blueberry", "Raspberry", "Kiwi", "Lemon", "Lime", "Peach", "Pear"]
    for fruit in fruits:
        my_listbox.insert(tk.END, fruit)

    # --- 2. Scrollbar Widget ---
    # Create a Scrollbar and link it to the Listbox
    scrollbar = ttk.Scrollbar(listbox_frame, orient=tk.VERTICAL, command=my_listbox.yview)
    scrollbar.pack(side=tk.RIGHT, fill=tk.Y)

    # Configure the Listbox to use the scrollbar
    my_listbox.config(yscrollcommand=scrollbar.set)

    # --- Event Handling for Listbox ---
    def on_listbox_select(event):
        # Get selected indices
        selected_indices = my_listbox.curselection()
        if selected_indices:
            # Get the text of the first selected item
            selected_item_text = my_listbox.get(selected_indices[0])
            selection_label.config(text=f"Selected: {selected_item_text}")
            print(f"Selected item(s) indices: {selected_indices}")
            print(f"Selected item(s) text: {[my_listbox.get(i) for i in selected_indices]}")
        else:
            selection_label.config(text="No item selected")

    # Bind the virtual event <<ListboxSelect>>
    my_listbox.bind("<<ListboxSelect>>", on_listbox_select)

    selection_label = ttk.Label(listbox_frame, text="No item selected", font=("Arial", 10, "italic"))
    selection_label.pack(pady=5)

    # --- Button to get all selected items (for MULTIPLE/EXTENDED selectmode) ---
    def get_all_selections():
        selected_items = [my_listbox.get(i) for i in my_listbox.curselection()]
        if selected_items:
            messagebox.showinfo("All Selections", "You selected:\n" + "\n".join(selected_items))
        else:
            messagebox.showwarning("No Selection", "No items are selected.")

    get_selection_button = ttk.Button(root, text="Get All Selections", command=get_all_selections)
    get_selection_button.pack(pady=10)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
