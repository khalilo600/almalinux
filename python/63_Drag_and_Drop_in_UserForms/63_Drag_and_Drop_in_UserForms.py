# This script demonstrates a simple drag and drop example with tkinter.
# This requires the 'tkinterdnd2' library. You may need to install it: pip install tkinterdnd2

try:
    import tkinter as tk
    from tkinterdnd2 import DND_FILES, TkinterDnD

    def drop(event):
        entry.delete(0, tk.END)
        entry.insert(0, event.data)

    root = TkinterDnD.Tk()
    entry = tk.Entry(root, width=80)
    entry.pack()
    entry.drop_target_register(DND_FILES)
    entry.dnd_bind('<<Drop>>', drop)
    root.mainloop()
except ImportError:
    print("The 'tkinterdnd2' library is not installed. Please install it using 'pip install tkinterdnd2'")
