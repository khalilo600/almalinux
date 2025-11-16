# This script demonstrates working with lists, which is similar to cells and ranges in a spreadsheet.

# A list of numbers
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

# Accessing a single element (like a cell)
print(f"The first element is: {data[0]}")
print(f"The third element is: {data[2]}")

# Accessing a range of elements (slicing)
print(f"The first three elements are: {data[0:3]}")
print(f"Elements from index 3 to 6 are: {data[3:7]}")

# Modifying elements
data[1] = 25
print(f"The modified list is: {data}")

# Appending to a list
data.append(110)
print(f"The list after appending is: {data}")
