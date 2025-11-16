# This script demonstrates how to find the length of a list, similar to finding the last row.

data = [10, 20, 30, 40, 50, 60]

# The len() function returns the number of elements in a list
number_of_elements = len(data)
print(f"The list has {number_of_elements} elements.")

# The index of the last element is len(data) - 1
last_element = data[len(data) - 1]
print(f"The last element is: {last_element}")
