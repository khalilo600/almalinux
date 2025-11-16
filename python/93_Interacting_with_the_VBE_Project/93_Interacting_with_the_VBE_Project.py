# This script demonstrates introspection in Python.
import inspect

def my_function(a, b=1):
    pass

print(f"Arguments of my_function: {inspect.signature(my_function)}")
