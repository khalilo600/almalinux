# This script demonstrates parsing HTML and XML with BeautifulSoup and xml.etree.ElementTree.
# You may need to install beautifulsoup4: pip install beautifulsoup4

from bs4 import BeautifulSoup
import xml.etree.ElementTree as ET

# HTML Parsing
html_doc = "<html><head><title>The Dormouse's story</title></head><body><p><b>The Dormouse's story</b></p></body></html>"
soup = BeautifulSoup(html_doc, 'html.parser')
print(f"HTML Title: {soup.title.string}")

# XML Parsing
xml_doc = "<data><person><name>John</name></person></data>"
root = ET.fromstring(xml_doc)
print(f"XML Person Name: {root.find('person/name').text}")
