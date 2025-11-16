# This script demonstrates functions in Python.

# A simple function
def greet():
  """This function prints a greeting."""
  print("Hello from a function!")

# Calling the function
greet()

# A function with parameters
def greet_person(name):
  """This function greets a person by name."""
  print(f"Hello, {name}!")

greet_person("Alice")

# A function with a return value
def add(a, b):
  """This function adds two numbers and returns the result."""
  return a + b

result = add(5, 3)
print(f"The sum is: {result}")
