# 75: Creating and Writing XML with DOMDocument

In addition to reading XML, the `DOMDocument` object allows you to create a complete XML structure from scratch in memory and then save it as a string or a file.

This is useful for creating configuration files or generating XML to be sent to a web service.

## The Process

1.  Create the main `DOMDocument` object.
2.  Create a **Processing Instruction** for the `<?xml ... ?>` header.
3.  Create the **Root Element**.
4.  Create child elements, attributes, and text nodes.
5.  **Append** the child nodes to their parent nodes to build the tree structure.
6.  Save the final document.

## Example: Creating a `books.xml` File

This code will generate the same `books.xml` file that we read in the previous topic.

```vba
' Requires reference to "Microsoft XML, v6.0"

Sub CreateBooksXML()
    Dim xmlDoc As MSXML2.DOMDocument60
    Dim pi As IXMLDOMProcessingInstruction
    Dim root As IXMLDOMElement
    
    Set xmlDoc = New MSXML2.DOMDocument60
    
    ' --- 1. Create Header and Root ---
    ' Create <?xml version="1.0"?>
    Set pi = xmlDoc.createProcessingInstruction("xml", "version=""1.0"" encoding=""UTF-8""")
    xmlDoc.appendChild pi
    
    ' Create the root element <bookstore>
    Set root = xmlDoc.createElement("bookstore")
    xmlDoc.appendChild root
    
    ' --- 2. Add the First Book ---
    Call AddBook(xmlDoc, root, "COOKING", "Everyday Italian", "Giada De Laurentiis", 30)

    ' --- 3. Add the Second Book ---
    Call AddBook(xmlDoc, root, "CHILDREN", "Harry Potter", "J.K. Rowling", 29.99)
    
    ' --- 4. Save the File ---
    ' The .save method automatically indents the XML for readability.
    xmlDoc.Save ThisWorkbook.Path & "\new_books.xml"
    
    MsgBox "new_books.xml has been created."
    
    Set xmlDoc = Nothing
End Sub

' Helper Sub to add a book element to the XML document
Private Sub AddBook(ByRef doc As MSXML2.DOMDocument60, ByRef parentNode As IXMLDOMElement, _
                    ByVal category As String, ByVal title As String, ByVal author As String, ByVal price As Double)
                        
    Dim bookNode As IXMLDOMElement
    Dim titleNode As IXMLDOMElement
    Dim authorNode As IXMLDOMElement
    Dim priceNode As IXMLDOMElement
    Dim catAttribute As IXMLDOMAttribute
    
    ' Create the <book> element
    Set bookNode = doc.createElement("book")
    
    ' Create and set the category attribute
    Set catAttribute = doc.createAttribute("category")
    catAttribute.Value = category
    bookNode.Attributes.setNamedItem catAttribute
    
    ' Create the <title> element and its text
    Set titleNode = doc.createElement("title")
    titleNode.Text = title
    bookNode.appendChild titleNode ' Append <title> to <book>
    
    ' Create the <author> element and its text
    Set authorNode = doc.createElement("author")
    authorNode.Text = author
    bookNode.appendChild authorNode ' Append <author> to <book>
    
    ' Create the <price> element and its text
    Set priceNode = doc.createElement("price")
    priceNode.Text = Format(price, "0.00")
    bookNode.appendChild priceNode ' Append <price> to <book>
    
    ' Append the completed <book> node to the parent (<bookstore>)
    parentNode.appendChild bookNode
End Sub
```

### Explanation

-   **`createElement`**: Creates an element node (e.g., `<book>`).
-   **`createAttribute`**: Creates an attribute node (e.g., `category="..."`).
-   **`.Text = "..."`**: Sets the text content of an element.
-   **`appendChild`**: This is the most important method. It attaches a child node to a parent node, building the tree structure. We append elements to other elements, and we append the root element to the document itself.
-   **Helper Sub:** We create a helper subroutine (`AddBook`) to avoid repeating the same code for each book. This makes the main procedure much cleaner and easier to read.
-   **`.Save`**: This method saves the complete, formatted XML tree to a file path.
