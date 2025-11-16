# This script demonstrates interacting with the operating system.
import os

# Get the current working directory
cwd = os.getcwd()
print(f"Current working directory: {cwd}")

# List files in the current directory
files = os.listdir(cwd)
print(f"Files in the current directory: {files}")
