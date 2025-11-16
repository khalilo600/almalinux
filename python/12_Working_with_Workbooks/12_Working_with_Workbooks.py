# This script demonstrates working with multiple files, similar to workbooks in Excel.

# Writing to multiple files
with open("file1.txt", "w") as f1:
  f1.write("This is file 1.")

with open("file2.txt", "w") as f2:
  f2.write("This is file 2.")

print("Created file1.txt and file2.txt")

# Reading from multiple files
with open("file1.txt", "r") as f1:
  content1 = f1.read()
  print(f"\nContent of file1.txt:\n{content1}")

with open("file2.txt", "r") as f2:
  content2 = f2.read()
  print(f"\nContent of file2.txt:\n{content2}")
