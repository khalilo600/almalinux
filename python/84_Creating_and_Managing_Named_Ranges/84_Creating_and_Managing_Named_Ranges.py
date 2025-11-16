# This script demonstrates using slice objects to name parts of a sequence.

data = [10, 20, 30, 40, 50, 60]

# Define named slices
FIRST_THREE = slice(0, 3)
LAST_THREE = slice(3, 6)

print(f"First three elements: {data[FIRST_THREE]}")
print(f"Last three elements: {data[LAST_THREE]}")
