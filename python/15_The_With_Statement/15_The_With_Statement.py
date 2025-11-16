# This script demonstrates the 'with' statement in Python, used for resource management.

# The 'with' statement ensures that resources are properly closed after use.
# It is commonly used with files.

try:
  with open("my_file.txt", "w") as f:
    f.write("This file was created using the 'with' statement.")
  print("File written successfully.")
except Exception as e:
  print(f"An error occurred: {e}")


# The 'with' statement automatically closes the file, even if errors occur.
# This is equivalent to:
# f = open("my_file.txt", "w")
# try:
#   f.write("...")
# finally:
#   f.close()
