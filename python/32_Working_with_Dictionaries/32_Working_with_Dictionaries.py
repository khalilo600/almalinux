# This script demonstrates working with dictionaries in Python.

# Creating a dictionary
my_dict = {"name": "Alice", "age": 30}
print(f"My dictionary: {my_dict}")

# Accessing values
print(f"Name: {my_dict['name']}")

# Adding a new key-value pair
my_dict["city"] = "New York"
print(f"Updated dictionary: {my_dict}")

# Looping through a dictionary
for key, value in my_dict.items():
    print(f"{key}: {value}")
