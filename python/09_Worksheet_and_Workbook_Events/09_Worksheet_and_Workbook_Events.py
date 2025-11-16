# This script demonstrates basic file I/O, which can be seen as an equivalent to workbook events.

# Writing to a file (like saving a workbook)
with open("my_file.txt", "w") as f:
  f.write("Hello from Python!\n")
  f.write("This is a new line.\n")

print("File 'my_file.txt' has been written.")

# Reading from a file (like opening a workbook)
with open("my_file.txt", "r") as f:
  content = f.read()
  print("\nContent of 'my_file.txt':")
  print(content)
