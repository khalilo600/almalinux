# This script demonstrates the collections module.
from collections import Counter, namedtuple

# Counter
my_list = ['a', 'b', 'c', 'a', 'b', 'a']
my_counter = Counter(my_list)
print(f"Counter: {my_counter}")

# namedtuple
Point = namedtuple('Point', ['x', 'y'])
p = Point(10, 20)
print(f"Named tuple: {p}")
print(f"x-coordinate: {p.x}")
