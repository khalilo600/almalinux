# 74: Reading XML with DOMDocument

This topic demonstrates how to load and read data from an XML file or string using the `MSXML2.DOMDocument` object and XPath queries.

## Setting the Reference

For working with XML, it is highly recommended to use **Early Binding** to get access to IntelliSense.
1.  In the VBE, go to `Tools > References...`.
2.  Find and check the box for **`Microsoft XML, v6.0`**. (If you don't see v6.0, choose an earlier version like v3.0).

## Example: Reading a Book Catalog

Let's assume we have an XML file named `books.xml` in the same folder as our workbook with the following content:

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
  <book category="WEB">
    <title lang="en">Learning XML</title>
    <author>Erik T. Ray</author>
    <year>2003</year>
    <price>39.95</price>
  </book>
</bookstore>
```

This code will load the XML, loop through each `<book>` node, and extract its details.

```vba
' Requires reference to "Microsoft XML, v6.0"

Sub ReadBooksXML()
    Dim xmlDoc As MSXML2.DOMDocument60
    Dim xmlNodes As IXMLDOMNodeList
    Dim xmlNode As IXMLDOMNode
    Dim xmlPath As String
    
    Set xmlDoc = New MSXML2.DOMDocument60
    xmlPath = ThisWorkbook.Path & "\books.xml"
    
    ' --- 1. Load the XML File ---
    If Not xmlDoc.Load(xmlPath) Then
        MsgBox "Failed to load XML file!" & vbCrLf & xmlDoc.parseError.reason, vbCritical
        Exit Sub
    End If
    
    ' Set properties for selection
    xmlDoc.setProperty "SelectionLanguage", "XPath"
    
    ' --- 2. Select Nodes with XPath ---
    ' Select all <book> nodes under the <bookstore> root
    Set xmlNodes = xmlDoc.selectNodes("/bookstore/book")
    
    If xmlNodes Is Nothing Then
        MsgBox "No book nodes found."
        Exit Sub
    End If
    
    Debug.Print "Found " & xmlNodes.Length & " books."
    Debug.Print "---"
    
    ' --- 3. Loop Through Nodes and Extract Data ---
    For Each xmlNode In xmlNodes
        Dim title As String
        Dim author As String
        Dim category As String
        
        ' Use .selectSingleNode to get child nodes relative to the current node
        ' The dot "." at the start of the XPath means "search from the current node"
        title = xmlNode.selectSingleNode("./title").Text
        author = xmlNode.selectSingleNode("./author").Text
        
        ' To get an attribute, use .Attributes and .getNamedItem
        category = xmlNode.Attributes.getNamedItem("category").Text
        
        Debug.Print "Title: " & title
        Debug.Print "Author: " & author
        Debug.Print "Category: " & category
        Debug.Print "---"
    Next xmlNode
    
    Set xmlDoc = Nothing
    Set xmlNodes = Nothing
    Set xmlNode = Nothing
End Sub
```

### Explanation

1.  **`xmlDoc.Load(xmlPath)`**: We load the XML from a file path. This method returns `False` if there is a parsing error, which we can check.
2.  **`setProperty "SelectionLanguage", "XPath"`**: This ensures that we can use the standard XPath query language.
3.  **`selectNodes("/bookstore/book")`**: This XPath query selects all the `<book>` elements and returns them as an `IXMLDOMNodeList` collection.
4.  **Looping:** We loop through the collection. Each item (`xmlNode`) is an `IXMLDOMNode` representing one `<book>` element.
5.  **`selectSingleNode("./title")`**: Inside the loop, we use `selectSingleNode` to find the *first* child node that matches the query. The `./` at the beginning is important; it tells XPath to search from the current `xmlNode` downwards.
6.  **`.Text`**: The `.Text` property gets the text content of a node.
7.  **Attributes:** We access attributes through the `.Attributes` collection and the `.getNamedItem()` method.
