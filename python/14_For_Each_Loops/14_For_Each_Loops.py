# This script demonstrates 'for' loops in Python, which are used to iterate over a sequence.

# Looping through a list
fruits = ["apple", "banana", "cherry"]
print("--- Looping through a list ---")
for fruit in fruits:
  print(fruit)

# Looping through a string
print("\n--- Looping through a string ---")
for char in "Hello":
  print(char)

# Looping through a dictionary
print("\n--- Looping through a dictionary ---")
a_dict = {"name": "John", "age": 36}
for key, value in a_dict.items():
  print(f"{key}: {value}")
