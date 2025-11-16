# ----------------------------------------------------------------
# 05_Widgets_Text_Canvas.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import scrolledtext # For a Text widget with built-in scrollbar
from tkinter import messagebox

def main():
    root = tk.Tk()
    root.title("Widgets: Text and Canvas")
    root.geometry("600x600")

    # --- 1. Text Widget ---
    # A multi-line text editing and display widget.
    text_frame = ttk.LabelFrame(root, text="Text Widget")
    text_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    # Using scrolledtext for a Text widget with an integrated scrollbar
    text_area = scrolledtext.ScrolledText(text_frame, wrap=tk.WORD, width=50, height=10, font=("Arial", 10))
    text_area.pack(padx=5, pady=5, fill=tk.BOTH, expand=True)

    initial_text = """This is a ScrolledText widget.
It's great for displaying and editing multi-line text.
You can type here, and it will automatically handle scrolling when the text exceeds the visible area.

Tkinter's Text widget is very powerful and supports:
- Different fonts and colors
- Embedded images
- Embedded widgets
- Tags for applying styles to specific text ranges.

Try typing some more text to see the scrollbar in action!
"""
    text_area.insert(tk.END, initial_text)

    # Example of getting and setting text
    def get_text_content():
        content = text_area.get("1.0", tk.END) # "1.0" means line 1, character 0
        print("Text Widget Content:\n", content)
        messagebox.showinfo("Text Content", "Check console for full text.")

    def clear_text_content():
        text_area.delete("1.0", tk.END)
        text_area.insert(tk.END, "Text cleared!")

    ttk.Button(text_frame, text="Get Text", command=get_text_content).pack(side=tk.LEFT, padx=5, pady=5)
    ttk.Button(text_frame, text="Clear Text", command=clear_text_content).pack(side=tk.LEFT, padx=5, pady=5)


    # --- 2. Canvas Widget ---
    # Used for drawing graphics, shapes, images, and custom widgets.
    canvas_frame = ttk.LabelFrame(root, text="Canvas Widget")
    canvas_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    canvas = tk.Canvas(canvas_frame, width=400, height=200, bg="white", bd=2, relief=tk.SUNKEN)
    canvas.pack(padx=5, pady=5)

    # Draw a rectangle
    canvas.create_rectangle(50, 50, 150, 150, fill="lightblue", outline="blue", width=2)

    # Draw an oval (circle)
    canvas.create_oval(180, 70, 280, 130, fill="lightgreen", outline="green", width=2)

    # Draw a line
    canvas.create_line(20, 20, 380, 180, fill="red", width=3, dash=(5, 2))

    # Draw text
    canvas.create_text(200, 30, text="Drawing on Canvas", font=("Arial", 14, "bold"), fill="purple")

    # Draw a polygon (triangle)
    canvas.create_polygon(300, 10, 350, 60, 250, 60, fill="yellow", outline="orange", width=2)

    # Example of binding an event to a canvas item
    def on_rectangle_click(event):
        messagebox.showinfo("Canvas Event", "Rectangle clicked!")

    # Get the ID of the rectangle item
    rect_id = canvas.find_closest(100, 100)[0] # Find item closest to (100,100)
    canvas.tag_bind(rect_id, "<Button-1>", on_rectangle_click)

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=10)

    root.mainloop()

if __name__ == "__main__":
    main()
