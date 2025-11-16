# This script demonstrates advanced error handling in Python.

try:
    x = 1 / 0
except ZeroDivisionError as e:
    print(f"Caught an error: {e}")

# Raising exceptions
def check_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative.")
    print(f"Age is {age}")

try:
    check_age(-5)
except ValueError as e:
    print(f"Error: {e}")
