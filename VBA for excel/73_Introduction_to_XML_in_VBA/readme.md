# 73: Introduction to XML in VBA

**XML** (eXtensible Markup Language) is a markup language used to store and transport data. Unlike HTML, which is designed to *display* data, XML is designed to *describe* data.

XML uses a self-describing, tree-like structure with tags and attributes.

**Example of an XML document:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
  <book category="COOKING">
    <title lang="en">Everyday Italian</title>
    <author>Giada De Laurentiis</author>
    <year>2005</year>
    <price>30.00</price>
  </book>
  <book category="CHILDREN">
    <title lang="en">Harry Potter</title>
    <author>J.K. Rowling</author>
    <year>2005</year>
    <price>29.99</price>
  </book>
</bookstore>
```

## Why Use XML with VBA?

-   **Configuration Files:** XML is excellent for storing configuration settings for your VBA application, rather than hard-coding them.
-   **Data Exchange:** Many older web services (SOAP APIs) use XML to exchange data.
-   **Office File Formats:** The modern Office file formats (`.xlsx`, `.docx`, etc.) are actually zip packages containing many XML files. Ribbon customizations are also done with XML.

## Parsing XML in VBA

To work with XML, you need a parser. VBA uses the **Microsoft XML, v6.0** library (`MSXML2`). This provides the **`DOMDocument`** object, which loads an XML string or file into a tree structure in memory that you can navigate.

### The DOM (Document Object Model)

The DOM represents the XML as a hierarchy of **nodes**. 
-   The top-level node is the **Document** itself.
-   Elements like `<bookstore>` and `<book>` are **Element Nodes**.
-   The text inside an element, like "Everyday Italian", is a **Text Node**.
-   Attributes like `category="COOKING"` are **Attribute Nodes**.

### Key `DOMDocument` Objects

-   **`DOMDocument60`**: The main object that represents the entire XML document.
    -   `.load(filePath)` or `.loadXML(stringData)`: Loads the XML.
    -   `.selectNodes(xPathQuery)`: Selects a list of nodes matching a query.
    -   `.selectSingleNode(xPathQuery)`: Selects the first node matching a query.
-   **`IXMLDOMNode`**: Represents a single node in the tree (e.g., a `<book>` element).
    -   `.nodeName`: The name of the node (e.g., "book").
    -   `.text`: The text content of the node and all its children.
    -   `.xml`: The full XML text of the node and its children.
-   **`IXMLDOMNodeList`**: Represents a collection of nodes returned by `selectNodes`.

## XPath: Querying the XML

**XPath** is a language for navigating through the nodes and attributes in an XML document. It's how you tell the parser which specific pieces of data you want.

**Basic XPath Examples (based on the XML above):**

-   `/bookstore/book`: Selects all `<book>` elements that are children of `<bookstore>`.
-   `//book`: Selects all `<book>` elements anywhere in the document.
-   `//book/title`: Selects all `<title>` elements that are children of a `<book>`.
-   `//book[@category='CHILDREN']`: Selects the `<book>` element where the `category` attribute is equal to 'CHILDREN'.
-   `//book[price>29.99]`: Selects all `<book>` elements where the child `<price>` element has a value greater than 29.99.

In the next topics, we will use these concepts to read and write XML files.
