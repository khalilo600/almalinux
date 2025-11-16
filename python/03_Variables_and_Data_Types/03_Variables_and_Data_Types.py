# This script demonstrates variables and data types in Python.

# Variables
# In Python, variables are created when you assign a value to them.

# String
a_string = "Hello, World!"
print(f"This is a string: {a_string}")

# Integer
an_integer = 10
print(f"This is an integer: {an_integer}")

# Float
a_float = 3.14
print(f"This is a float: {a_float}")

# Boolean
a_boolean = True
print(f"This is a boolean: {a_boolean}")


# Data Types
# Python has various built-in data types.

# Text Type: str
print(f"Type of a_string: {type(a_string)}")

# Numeric Types: int, float
print(f"Type of an_integer: {type(an_integer)}")
print(f"Type of a_float: {type(a_float)}")

# Sequence Types: list, tuple
a_list = ["apple", "banana", "cherry"]
print(f"This is a list: {a_list}")
print(f"Type of a_list: {type(a_list)}")

a_tuple = ("apple", "banana", "cherry")
print(f"This is a tuple: {a_tuple}")
print(f"Type of a_tuple: {type(a_tuple)}")

# Mapping Type: dict
a_dict = {"name": "John", "age": 36}
print(f"This is a dictionary: {a_dict}")
print(f"Type of a_dict: {type(a_dict)}")

# Set Types: set
a_set = {"apple", "banana", "cherry"}
print(f"This is a set: {a_set}")
print(f"Type of a_set: {type(a_set)}")