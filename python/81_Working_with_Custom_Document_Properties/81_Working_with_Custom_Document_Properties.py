# This script demonstrates getting file metadata using the os module.
import os
import time

file_path = "my_file.txt"

# Create a file if it doesn't exist
if not os.path.exists(file_path):
    with open(file_path, "w") as f:
        f.write("Some data.")

# Get file stats
stats = os.stat(file_path)

print(f"File: {file_path}")
print(f"Size: {stats.st_size} bytes")
print(f"Last modified: {time.ctime(stats.st_mtime)}")
