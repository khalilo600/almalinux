# This script provides an introduction to XML processing in Python.
import xml.etree.ElementTree as ET

# Creating XML
root = ET.Element("data")
person = ET.SubElement(root, "person")
name = ET.SubElement(person, "name")
name.text = "John Doe"

tree = ET.ElementTree(root)
tree.write("person.xml")

print("person.xml created.")
