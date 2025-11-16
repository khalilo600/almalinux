# This script demonstrates debugging in Python.

# Python has a built-in debugger called pdb.
# You can also use the debugging tools in your IDE (e.g., PyCharm, VS Code).

import pdb

def my_function(x, y):
  # Set a breakpoint
  pdb.set_trace()
  result = x + y
  return result

print(my_function(5, 3))

# When you run this script, it will stop at the breakpoint and you can inspect the variables.
# Type 'x', 'y', 'c' (to continue), 'q' (to quit) in the debugger console.
