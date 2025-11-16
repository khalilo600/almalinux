# 42: Parsing HTML and XML

After you retrieve the HTML content of a web page as a string, you need to parse it to extract the specific data you want. Trying to do this with string functions like `InStr` and `Mid` is very difficult and unreliable.

A much better way is to use an HTML parser, which understands the structure of the document (the DOM - Document Object Model).

VBA can use the **Microsoft HTML Object Library** for this.

## Parsing an HTML Document

This example builds on the previous topic. We will get the HTML from a web page and then parse it to extract all the book titles.

### Step 1: Enable the Reference

For this task, it's much easier to use **Early Binding** to get IntelliSense.
1.  In the VBE, go to `Tools > References...`.
2.  Find and check the box for **`Microsoft HTML Object Library`**.

### Step 2: Write the Code

```vba
Sub ExtractBookTitles()
    Dim http As Object
    Dim html As HTMLDocument ' Requires reference to HTML Object Library
    Dim url As String
    
    Set http = CreateObject("MSXML2.XMLHTTP")
    url = "http://books.toscrape.com/"
    
    http.Open "GET", url, False
    http.Send
    
    If http.Status <> 200 Then
        MsgBox "Request failed."
        Exit Sub
    End If
    
    ' Create a new HTMLDocument object
    Set html = New HTMLDocument
    
    ' Assign the HTML string from the request to the document body
    html.body.innerHTML = http.responseText
    
    ' --- Now we can parse the document --- 
    Dim products As IHTMLElementCollection
    Dim product As IHTMLElement
    Dim titleElement As IHTMLElement
    Dim i As Integer
    
    ' Get all elements with the class name "product_pod"
    Set products = html.getElementsByClassName("product_pod")
    
    i = 1
    ThisWorkbook.Sheets(1).Cells.Clear
    ThisWorkbook.Sheets(1).Range("A1").Value = "Book Title"
    
    ' Loop through the collection of products
    For Each product In products
        ' Within each product, find the first H3 element (which contains the title)
        Set titleElement = product.getElementsByTagName("h3")(0)
        
        ' Get the text of the title link inside the h3
        Dim title As String
        title = titleElement.getElementsByTagName("a")(0).Title
        
        ' Write the title to our worksheet
        ThisWorkbook.Sheets(1).Cells(i + 1, 1).Value = title
        i = i + 1
    Next product
    
    MsgBox "Extracted " & products.Length & " book titles."
End Sub
```

### Explanation

1.  **Create `HTMLDocument`:** We create a new `HTMLDocument` object. This object will hold the parsed HTML.
2.  **Load HTML:** We assign the `responseText` from our HTTP request to the `.body.innerHTML` of the `html` object. This action is what parses the string into a structured document.
3.  **`getElementsByClassName`:** This is a powerful method that returns a collection of all HTML elements that have a specific CSS class. To find the right class, you need to inspect the HTML of the web page in a browser (using Developer Tools, usually F12).
4.  **`getElementsByTagName`:** Once we have a specific element (like a `product` div), we can search *within* it for other elements by their tag name (like `h3` or `a`).
5.  **Accessing Properties:** We can then access properties of the found elements, such as `.Title`, `.innerText`, or `.href` to get the data we need.

## Parsing XML

The process for XML is very similar, but you use the **`Microsoft XML, v6.0`** library and its objects (`MSXML2.DOMDocument60`). You load the XML string and can then use methods like `selectNodes` with an XPath query to find the data you need.
