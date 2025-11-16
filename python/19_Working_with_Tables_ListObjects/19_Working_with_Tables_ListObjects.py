# This script demonstrates working with lists of dictionaries, similar to tables.

# A list of dictionaries representing a table of people
people = [
  {"name": "Alice", "age": 30, "city": "New York"},
  {"name": "Bob", "age": 25, "city": "London"},
  {"name": "Charlie", "age": 35, "city": "Paris"}
]

# Accessing data in the table
print(f"The first person's name is: {people[0]['name']}")

# Looping through the table
print("\n--- People Table ---")
for person in people:
  print(f"Name: {person['name']}, Age: {person['age']}, City: {person['city']}")

# Adding a new row to the table
people.append({"name": "David", "age": 40, "city": "Tokyo"})
print("\n--- After adding a new person ---")
for person in people:
  print(f"Name: {person['name']}, Age: {person['age']}, City: {person['city']}")
