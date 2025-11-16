# 41: Web Scraping with HTTP Requests

Web scraping is the process of automatically extracting information from websites. The first step in this process is to get the raw HTML content of a web page. You can do this in VBA by making an HTTP request.

We will use the `MSXML2.XMLHTTP` object, which allows VBA to act like a web browser and request data from a URL.

## Making a GET Request

A GET request is the standard way a browser asks a server for information, like a web page.

For this example, we will use **Late Binding**.

```vba
Sub GetWebContent()
    Dim http As Object
    Dim url As String
    Dim htmlContent As String
    
    ' Create the HTTP request object
    Set http = CreateObject("MSXML2.XMLHTTP")
    
    ' Define the URL you want to scrape
    ' Using a simple example site that is designed for scraping
    url = "http://books.toscrape.com/"
    
    ' Open the connection: (Method, URL, Asynchronous)
    ' We use False for asynchronous to make the code wait for the response.
    http.Open "GET", url, False
    
    ' Send the request
    http.Send
    
    ' Check the status of the response
    If http.Status = 200 Then ' 200 means "OK"
        ' Get the response text (the HTML of the page)
        htmlContent = http.responseText
        
        ' For this example, we'll just show the first 500 characters
        Debug.Print Left(htmlContent, 500)
        MsgBox "Successfully retrieved web page content. See Immediate Window."
        
        ' You can also put it in a worksheet to see it all
        ' ThisWorkbook.Sheets(1).Range("A1").Value = htmlContent
        
    Else
        ' If something went wrong
        MsgBox "Failed to retrieve page. Status: " & http.Status & " - " & http.statusText
    End If
    
    ' Clean up
    Set http = Nothing
End Sub
```

### Explanation

1.  **Create Object:** `CreateObject("MSXML2.XMLHTTP")` creates the object that can make web requests.
2.  **`.Open`:** This method prepares the request.
    -   `"GET"`: The type of request.
    -   `url`: The target URL.
    -   `False`: This is important. It makes the request **synchronous**, meaning our VBA code will pause and wait until the web server responds. If it were `True`, the code would continue running immediately, and we would need a more complex way to handle the response when it arrives.
3.  **`.Send`:** This executes the request.
4.  **`.Status`:** After the server responds, we check the status code. `200` is the standard code for a successful request. Other common codes include `404` (Not Found) and `500` (Server Error).
5.  **`.responseText`:** If the request was successful, this property contains the full HTML source code of the web page as a string.

This code gives you the raw material—the HTML string. The next step (covered in the next topic) is to **parse** this string to extract the specific data you need.

**Important Note on Web Scraping:**
-   **Be Respectful:** Do not send too many requests in a short period. This can overload a website's server.
-   **Check `robots.txt`:** Many websites have a `robots.txt` file (e.g., `http://example.com/robots.txt`) that outlines the rules for automated access. Always check and respect these rules.
-   **Dynamic Content:** If a website loads its data using JavaScript after the page loads, `XMLHTTP` may not be able to get it. This method works best for static, server-rendered HTML.
