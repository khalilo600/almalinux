# 14 Image Handling

Tkinter can display images in various widgets, primarily `Label`, `Button`, and `Canvas`. Tkinter's built-in image support is somewhat limited, primarily supporting GIF and PGM/PPM formats directly. For other popular formats like JPEG, PNG, or BMP, you typically need to use the Pillow (PIL Fork) library.

## 1. `PhotoImage` (GIF, PGM/PPM)

The `tkinter.PhotoImage` class is used for displaying images in GIF and PGM/PPM formats.

### Basic Usage

```python
import tkinter as tk

root = tk.Tk()
root.title("GIF Image")

# Make sure 'python_logo.gif' exists in the same directory
# You can download a sample GIF or create one.
try:
    photo = tk.PhotoImage(file="python_logo.gif")
    label = tk.Label(root, image=photo)
    label.pack()
except tk.TclError:
    label = tk.Label(root, text="Error: python_logo.gif not found or invalid format.")
    label.pack()

root.mainloop()
```

## 2. Using Pillow for Other Image Formats (JPEG, PNG, BMP, etc.)

Pillow is a powerful image processing library for Python. It extends Tkinter's capabilities to handle a wide range of image formats.

### Installation

```bash
pip install Pillow
```

### Steps to Display Images with Pillow

1.  **Import `Image` and `ImageTk` from `PIL`:** `from PIL import Image, ImageTk`
2.  **Open the image file:** `image = Image.open("my_image.png")`
3.  **Convert the image to a Tkinter-compatible format:** `photo = ImageTk.PhotoImage(image)`
4.  **Use the `photo` object in a `Label`, `Button`, or `Canvas`:**

### Example with PNG

```python
import tkinter as tk
from tkinter import ttk
from PIL import Image, ImageTk # pip install Pillow

root = tk.Tk()
root.title("PNG Image with Pillow")

try:
    # Open the image file
    pil_image = Image.open("example.png")
    # Convert to Tkinter PhotoImage format
    tk_image = ImageTk.PhotoImage(pil_image)

    # Display in a Label
    label = ttk.Label(root, image=tk_image)
    label.pack(pady=10)

    # Keep a reference to the image object to prevent it from being garbage-collected
    label.image = tk_image

except FileNotFoundError:
    label = ttk.Label(root, text="Error: example.png not found. Please create one.")
    label.pack()
except Exception as e:
    label = ttk.Label(root, text=f"Error loading image: {e}")
    label.pack()

root.mainloop()
```

## 3. Displaying Images on a `Canvas`

The `Canvas` widget is particularly flexible for image handling, allowing you to place images at specific coordinates, move them, and combine them with other drawings.

```python
import tkinter as tk
from PIL import Image, ImageTk

root = tk.Tk()
root.title("Canvas Image")

canvas = tk.Canvas(root, width=300, height=200, bg="white")
canvas.pack()

try:
    pil_image = Image.open("example.png")
    tk_image = ImageTk.PhotoImage(pil_image)

    # Place image on canvas at (x, y) coordinates
    canvas.create_image(150, 100, image=tk_image, anchor=tk.CENTER)
    canvas.image = tk_image # Keep reference

except FileNotFoundError:
    canvas.create_text(150, 100, text="Error: example.png not found.", fill="red")

root.mainloop()
```

## Important Notes

*   **Reference Holding:** When using `ImageTk.PhotoImage`, you *must* keep a reference to the `ImageTk.PhotoImage` object. If you don't, Python's garbage collector might reclaim the image object, causing the image to disappear from your Tkinter widget. Assign it to a variable that persists (e.g., `widget.image = photo`).
*   **Image Resizing:** Pillow can also be used to resize images before displaying them, which is useful for optimizing performance and fitting images into specific widget sizes.
