# This script demonstrates various ways to format numbers in Python.

# f-strings (Python 3.6+)
price = 49.99
print(f"The price is ${price:.2f}")

# str.format()
print("The price is ${:.2f}".format(price))

# Percentage
ratio = 0.85
print(f"The ratio is {ratio:.1%}")
