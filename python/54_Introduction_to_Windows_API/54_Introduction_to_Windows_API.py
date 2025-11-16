# This script demonstrates using ctypes to interact with system libraries.
# This example is for Windows and shows a message box.
import ctypes

try:
    ctypes.windll.user32.MessageBoxW(0, "Hello from ctypes!", "ctypes Example", 0)
except (AttributeError, NameError):
    print("This example is intended for Windows.")
