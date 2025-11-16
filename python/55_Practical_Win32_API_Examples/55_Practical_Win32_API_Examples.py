# This script demonstrates getting the current user name on Windows using ctypes.
import ctypes

try:
    GetUserNameEx = ctypes.windll.secur32.GetUserNameExW
    NameDisplay = 3

    size = ctypes.pointer(ctypes.c_ulong(0))
    GetUserNameEx(NameDisplay, None, size)

    name = ctypes.create_unicode_buffer(size.contents.value)
    GetUserNameEx(NameDisplay, name, size)
    print(f"Current user: {name.value}")
except (AttributeError, NameError):
    print("This example is intended for Windows.")
