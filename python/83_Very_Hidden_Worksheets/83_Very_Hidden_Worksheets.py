# This script demonstrates creating a hidden file on Unix-like systems.
import os

# Hidden files on Unix-like systems start with a dot
hidden_file_path = ".my_hidden_file.txt"

with open(hidden_file_path, "w") as f:
    f.write("This is a hidden file.")

print(f"'{hidden_file_path}' created as a hidden file.")
