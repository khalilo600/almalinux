# This script demonstrates GUI automation with PyAutoGUI.
# You may need to install it first: pip install pyautogui
# Be careful with this library as it controls your mouse and keyboard.

try:
    import pyautogui
    import time

    print("This script will type 'Hello, World!' in 5 seconds.")
    time.sleep(5)
    pyautogui.write("Hello, World!")
except ImportError:
    print("The 'pyautogui' library is not installed. Please install it using 'pip install pyautogui'")
