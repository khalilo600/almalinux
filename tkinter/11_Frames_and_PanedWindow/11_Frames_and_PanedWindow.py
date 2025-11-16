# ----------------------------------------------------------------
# 11_Frames_and_PanedWindow.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk

def main():
    root = tk.Tk()
    root.title("Frames and PanedWindow")
    root.geometry("600x500")

    # --- 1. Frame Widget Example ---
    frame_example_frame = ttk.LabelFrame(root, text="Frame Widget Example")
    frame_example_frame.pack(padx=10, pady=10, fill=tk.X)

    # Create a main frame inside the root
    main_frame = ttk.Frame(frame_example_frame, padding="10 10 10 10", borderwidth=2, relief="groove")
    main_frame.pack(fill=tk.BOTH, expand=True)

    # Create a header frame inside the main frame
    header_frame = ttk.Frame(main_frame, padding="5 5 5 5", borderwidth=1, relief="raised")
    header_frame.pack(fill=tk.X, pady=5)
    ttk.Label(header_frame, text="Header Section", font=("Arial", 14, "bold")).pack()

    # Create a content frame inside the main frame
    content_frame = ttk.Frame(main_frame, padding="5 5 5 5")
    content_frame.pack(fill=tk.BOTH, expand=True)
    ttk.Label(content_frame, text="This is the main content area, inside a Frame.").pack(pady=10)
    ttk.Button(content_frame, text="Action Button").pack()

    # --- 2. PanedWindow Widget Example ---
    paned_window_example_frame = ttk.LabelFrame(root, text="PanedWindow Widget Example")
    paned_window_example_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

    # Create a horizontal PanedWindow
    paned_window = ttk.PanedWindow(paned_window_example_frame, orient=tk.HORIZONTAL)
    paned_window.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)

    # Create two frames to be placed in the PanedWindow
    left_pane = ttk.Frame(paned_window, width=180, relief="sunken")
    right_pane = ttk.Frame(paned_window, relief="sunken")

    # Add widgets to the left pane
    ttk.Label(left_pane, text="Left Pane Content", font=("Arial", 12)).pack(padx=10, pady=10)
    ttk.Button(left_pane, text="Left Button").pack(pady=5)

    # Add widgets to the right pane
    ttk.Label(right_pane, text="Right Pane Content", font=("Arial", 12)).pack(padx=10, pady=10)
    ttk.Entry(right_pane, width=20).pack(pady=5)

    # Add the frames to the PanedWindow
    # The 'weight' option determines how extra space is distributed when resizing.
    paned_window.add(left_pane, weight=1) # Left pane gets 1 part of extra space
    paned_window.add(right_pane, weight=2) # Right pane gets 2 parts of extra space

    # --- Exit Button ---
    exit_button = ttk.Button(root, text="Exit", command=root.destroy)
    exit_button.pack(pady=10)

    root.mainloop()

if __name__ == "__main__":
    main()
