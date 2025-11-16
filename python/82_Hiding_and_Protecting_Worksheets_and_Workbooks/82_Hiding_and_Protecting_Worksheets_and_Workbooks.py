# This script demonstrates changing file permissions on Unix-like systems.
import os
import stat

file_path = "my_protected_file.txt"

# Create a file
with open(file_path, "w") as f:
    f.write("This file has restricted permissions.")

# Set read-only permissions for the owner
os.chmod(file_path, stat.S_IRUSR)

print(f"'{file_path}' is now read-only for the owner.")
