# This script provides an introduction to regular expressions in Python.
import re

text = "The rain in Spain"
x = re.search("^The.*Spain$", text)

if x:
  print("YES! We have a match!")
else:
  print("No match")
