# This script demonstrates error handling in Python using try-except blocks.

try:
  # This code might raise an error
  result = 10 / 0
  print(result)
except ZeroDivisionError:
  # This code will run if a ZeroDivisionError occurs
  print("Error: Cannot divide by zero!")

try:
  # This code might raise an error
  number = int("abc")
  print(number)
except ValueError:
  # This code will run if a ValueError occurs
  print("Error: Invalid number format!")
finally:
  # This code will always run, regardless of whether an error occurred
  print("This is the finally block.")
