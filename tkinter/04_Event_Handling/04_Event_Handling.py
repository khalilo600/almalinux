# ----------------------------------------------------------------
# 04_Event_Handling.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Event Handling")
    root.geometry("500x400")

    # --- 1. Command Option for Button ---
    # Simplest form of event handling.
    def on_greet_click():
        messagebox.showinfo("Event", "Hello from the Greet Button!")

    greet_button = ttk.Button(root, text="Greet (Command)", command=on_greet_click)
    greet_button.pack(pady=10)

    # --- 2. Using the bind() method ---
    # More general and powerful for various events.

    # Label to display mouse coordinates
    mouse_coords_label = ttk.Label(root, text="Move mouse over me", font=("Arial", 12))
    mouse_coords_label.pack(pady=10)

    def on_mouse_motion(event):
        # event.x and event.y are coordinates relative to the widget
        mouse_coords_label.config(text=f"Mouse at: x={event.x}, y={event.y}")

    # Bind mouse motion event to the label
    mouse_coords_label.bind("<Motion>", on_mouse_motion)

    # Entry widget for key press events
    key_entry_label = ttk.Label(root, text="Type something in the entry below:")
    key_entry_label.pack(pady=5)

    key_entry = ttk.Entry(root, width=40, font=("Arial", 12))
    key_entry.pack(pady=5)

    def on_key_press(event):
        # event.char for the character, event.keysym for the key symbol
        messagebox.showinfo("Key Event", f"Key pressed: '{event.char}' (Keysym: {event.keysym})")
        # Returning 'break' prevents the event from propagating further
        # and also stops the default behavior (e.g., typing the character)
        # return 'break'

    # Bind any key press event to the entry widget
    key_entry.bind("<Key>", on_key_press)

    # --- 3. Binding to the entire window ---
    def on_window_click(event):
        print(f"Window clicked at ({event.x}, {event.y})")

    root.bind("<Button-1>", on_window_click) # Bind left mouse click to the root window

    # --- 4. Virtual Events ---
    # Define a custom virtual event
    root.event_add('<<MyCustomEvent>>', '<Control-Shift-C>')

    def on_custom_event(event):
        messagebox.showinfo("Custom Event", "Ctrl+Shift+C was pressed! (Custom Event Triggered)")

    # Bind a handler to the custom virtual event
    root.bind('<<MyCustomEvent>>', on_custom_event)

    custom_event_label = ttk.Label(root, text="Press Ctrl+Shift+C for a custom event!")
    custom_event_label.pack(pady=20)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=20)

    root.mainloop()

if __name__ == "__main__":
    main()
