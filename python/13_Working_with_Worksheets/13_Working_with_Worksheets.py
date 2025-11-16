# This script demonstrates working with different data structures, similar to worksheets in Excel.

# A list of customer data
customers = [
  {"name": "Alice", "city": "New York"},
  {"name": "Bob", "city": "London"}
]

# A list of product data
products = [
  {"name": "Laptop", "price": 1200},
  {"name": "Mouse", "price": 25}
]

print("--- Customer Data ---")
for customer in customers:
  print(f"Name: {customer['name']}, City: {customer['city']}")

print("\n--- Product Data ---")
for product in products:
  print(f"Name: {product['name']}, Price: {product['price']}")
