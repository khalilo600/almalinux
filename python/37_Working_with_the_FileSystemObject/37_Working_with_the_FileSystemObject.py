# This script demonstrates working with files and directories using the os module.
import os

# Create a directory
if not os.path.exists("my_folder"):
    os.mkdir("my_folder")
    print("Created 'my_folder'")

# Create a file in the directory
with open(os.path.join("my_folder", "my_file.txt"), "w") as f:
    f.write("Hello from my_folder!")

# List files in the directory
files = os.listdir("my_folder")
print(f"Files in 'my_folder': {files}")
