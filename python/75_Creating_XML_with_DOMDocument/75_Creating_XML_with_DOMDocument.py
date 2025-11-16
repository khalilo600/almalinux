# This script demonstrates creating a more complex XML structure.
import xml.etree.ElementTree as ET

root = ET.Element("people")

person1 = ET.SubElement(root, "person")
person1.set("id", "1")
name1 = ET.SubElement(person1, "name")
name1.text = "Alice"

person2 = ET.SubElement(root, "person")
person2.set("id", "2")
name2 = ET.SubElement(person2, "name")
name2.text = "Bob"

tree = ET.ElementTree(root)
tree.write("people.xml")

print("people.xml created.")
