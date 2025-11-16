# This script demonstrates user-defined functions (UDFs) in Python.

# A simple UDF to calculate the area of a rectangle
def rectangle_area(width, height):
  """Calculates the area of a rectangle."""
  return width * height

# Using the UDF
area = rectangle_area(10, 5)
print(f"The area of the rectangle is: {area}")

# A UDF with a default parameter value
def greet(name, greeting="Hello"):
  """Greets a person with an optional greeting."""
  print(f"{greeting}, {name}!")

greet("Alice")
greet("Bob", "Good morning")
