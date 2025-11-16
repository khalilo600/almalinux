# This script demonstrates zipping and unzipping files.
import zipfile
import os

# Create a file to be zipped
with open("my_file_to_zip.txt", "w") as f:
    f.write("This file will be zipped.")

# Create a zip file
with zipfile.ZipFile("my_archive.zip", "w") as zf:
    zf.write("my_file_to_zip.txt")

print("my_archive.zip created.")

# Unzip the file
with zipfile.ZipFile("my_archive.zip", "r") as zf:
    zf.extractall("unzipped_files")

print("Files unzipped to 'unzipped_files' directory.")
