# This script demonstrates parsing an XML file with ElementTree.
import xml.etree.ElementTree as ET

tree = ET.parse('person.xml')
root = tree.getroot()

name = root.find('person/name').text
print(f"Name from XML: {name}")
