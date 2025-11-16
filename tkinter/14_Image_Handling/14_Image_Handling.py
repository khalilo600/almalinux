# ----------------------------------------------------------------
# 14_Image_Handling.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk
from tkinter import messagebox
from PIL import Image, ImageTk # Requires: pip install Pillow
import os

# --- Helper function to create a dummy image if it doesn't exist ---
def create_dummy_image(filename="example.png", width=100, height=100, color="blue"):
    if not os.path.exists(filename):
        try:
            img = Image.new('RGB', (width, height), color=color)
            img.save(filename)
            print(f"Created dummy image: {filename}")
        except Exception as e:
            print(f"Could not create dummy image {filename}: {e}")
            messagebox.showerror("Error", f"Could not create dummy image {filename}. Please ensure Pillow is installed and try again.")
            return False
    return True

def main():
    root = tk.Tk()
    root.title("Image Handling")
    root.geometry("500x600")

    # Ensure dummy image exists for demonstration
    if not create_dummy_image("example.png", 150, 100, "lightblue"):
        root.destroy()
        return
    if not create_dummy_image("python_logo.gif", 100, 100, "orange"):
        root.destroy()
        return

    # --- 1. PhotoImage (GIF, PGM/PPM) ---
    gif_frame = ttk.LabelFrame(root, text="GIF Image (PhotoImage)")
    gif_frame.pack(padx=10, pady=10, fill=tk.X)

    try:
        # Load GIF image using PhotoImage
        gif_photo = tk.PhotoImage(file="python_logo.gif")
        gif_label = ttk.Label(gif_frame, image=gif_photo)
        gif_label.pack(pady=5)
        gif_label.image = gif_photo # Keep a reference!
    except tk.TclError as e:
        ttk.Label(gif_frame, text=f"Error loading GIF: {e}\n(Ensure python_logo.gif exists and is valid)").pack(pady=5)
    except FileNotFoundError:
        ttk.Label(gif_frame, text="python_logo.gif not found. Created a dummy one.").pack(pady=5)


    # --- 2. Using Pillow for PNG/JPEG ---
    pillow_frame = ttk.LabelFrame(root, text="PNG Image (Pillow)")
    pillow_frame.pack(padx=10, pady=10, fill=tk.X)

    try:
        # Open image with Pillow
        pil_image = Image.open("example.png")
        # Resize image (optional)
        pil_image = pil_image.resize((200, 150), Image.Resampling.LANCZOS)
        # Convert to Tkinter PhotoImage format
        tk_image = ImageTk.PhotoImage(pil_image)

        # Display in a Label
        image_label = ttk.Label(pillow_frame, image=tk_image)
        image_label.pack(pady=5)
        image_label.image = tk_image # Keep a reference!

        # Display in a Button
        def on_image_button_click():
            messagebox.showinfo("Image Button", "Image button clicked!")
        image_button = ttk.Button(pillow_frame, image=tk_image, command=on_image_button_click)
        image_button.pack(pady=5)
        image_button.image = tk_image # Keep a reference!

    except FileNotFoundError:
        ttk.Label(pillow_frame, text="example.png not found. Created a dummy one.").pack(pady=5)
    except Exception as e:
        ttk.Label(pillow_frame, text=f"Error loading PNG with Pillow: {e}\n(Ensure Pillow is installed: pip install Pillow)").pack(pady=5)


    # --- 3. Displaying Images on a Canvas ---
    canvas_frame = ttk.LabelFrame(root, text="Canvas Image")
    canvas_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    canvas = tk.Canvas(canvas_frame, width=250, height=150, bg="white", bd=2, relief=tk.SUNKEN)
    canvas.pack(pady=5)

    try:
        pil_image_canvas = Image.open("example.png")
        pil_image_canvas = pil_image_canvas.resize((100, 75), Image.Resampling.LANCZOS)
        tk_image_canvas = ImageTk.PhotoImage(pil_image_canvas)

        # Place image on canvas at (x, y) coordinates
        canvas.create_image(125, 75, image=tk_image_canvas, anchor=tk.CENTER)
        canvas.image = tk_image_canvas # Keep reference

        canvas.create_text(125, 20, text="Image on Canvas", font=("Arial", 10, "bold"), fill="darkblue")

    except FileNotFoundError:
        canvas.create_text(125, 75, text="example.png not found.", fill="red")
    except Exception as e:
        canvas.create_text(125, 75, text=f"Error: {e}", fill="red")


    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=10)

    root.mainloop()

if __name__ == "__main__":
    main()
