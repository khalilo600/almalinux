# This script demonstrates creating slices dynamically.

data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

def get_slice(start, end):
    return slice(start, end)

my_slice = get_slice(2, 5)
print(f"Dynamic slice: {data[my_slice]}")
