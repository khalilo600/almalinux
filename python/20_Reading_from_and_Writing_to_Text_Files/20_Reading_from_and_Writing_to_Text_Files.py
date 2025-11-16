# This script demonstrates reading from and writing to text files in Python.

# Writing to a text file
with open("my_text_file.txt", "w") as f:
  f.write("This is the first line.\n")
  f.write("This is the second line.\n")

print("File 'my_text_file.txt' has been written.")

# Reading from a text file
with open("my_text_file.txt", "r") as f:
  print("\n--- Reading the whole file ---")
  content = f.read()
  print(content)

with open("my_text_file.txt", "r") as f:
  print("\n--- Reading line by line ---")
  for line in f:
    print(line, end="")
