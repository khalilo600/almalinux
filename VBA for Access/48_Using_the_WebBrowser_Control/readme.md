# 48: Using the WebBrowser Control

The WebBrowser control allows you to host an instance of Internet Explorer directly on an Access form. You can use it to:

-   Display local HTML files as a rich-text help system.
-   Show a live web page within your application.
-   Interact with the elements of a loaded web page (Document Object Model or DOM).

**Note:** This control is based on the old Internet Explorer engine, not modern browsers like Edge or Chrome. Its capabilities are limited to what IE supports, so it may not render modern, complex websites correctly.

## Adding the WebBrowser Control

1.  Open a form in Design View.
2.  On the `Design` tab, in the `Controls` group, find the **`ActiveX Controls`** button (it often has a wrench and screwdriver icon).
3.  From the list that appears, find and select **`Microsoft Web Browser`** and click OK.
4.  Draw the control on your form. Give it a name, e.g., `wbMain`.

## Basic Navigation

You can tell the control to navigate to a URL or a local file using the `.Navigate` method.

```vba
' In a form's code module

Private Sub btnGo_Click()
    Dim url As String
    url = Me.txtUrl.Value ' Get a URL from a textbox
    
    ' Navigate to the specified URL
    Me.wbMain.Navigate url
End Sub

Private Sub btnGoHome_Click()
    ' Navigate to a local HTML file
    Dim helpPath As String
    helpPath = CurrentProject.Path & "\help\index.html"
    
    Me.wbMain.Navigate helpPath
End Sub
```

## Interacting with the Document

After a page has loaded, you can access its HTML document and manipulate it, similar to the HTML parsing topic.

The key is to wait for the document to finish loading by checking the `ReadyState` property.

### Example: Filling in a Web Form

Let's say we navigate to a simple local HTML file (`login.html`) with a username field, a password field, and a submit button.

**login.html:**
```html
<html>
<body>
  Username: <input type="text" id="username"><br>
  Password: <input type="password" id="password"><br>
  <input type="submit" id="submitBtn" value="Log In">
</body>
</html>
```

**VBA Code:**
```vba
' In the form's code module

Private Sub btnAutoLogin_Click()
    Dim wb As Object ' WebBrowser
    Dim htmlDoc As Object ' HTMLDocument
    
    Set wb = Me.wbMain.Object
    
    ' Navigate to the local login page
    wb.Navigate CurrentProject.Path & "\login.html"
    
    ' --- Wait for the page to load --- 
    Do While wb.Busy Or wb.ReadyState <> 4 ' READYSTATE_COMPLETE = 4
        DoEvents
    Loop
    
    ' Get the HTML document object from the browser
    Set htmlDoc = wb.Document
    
    ' --- Interact with the elements ---
    htmlDoc.getElementById("username").Value = "Admin"
    htmlDoc.getElementById("password").Value = "password123"
    htmlDoc.getElementById("submitBtn").Click
    
    MsgBox "Login form has been filled and submitted."
End Sub
```

### Explanation

1.  **`Me.wbMain.Object`**: To get the full WebBrowser object with all its properties and methods, you must refer to its `.Object` property.
2.  **Wait Loop:** This is **critical**. You cannot interact with the HTML document until it has completely finished loading. The loop continuously checks the `.Busy` and `.ReadyState` properties, using `DoEvents` to prevent Access from freezing while it waits.
3.  **`wb.Document`**: Once loaded, the `.Document` property gives you access to the HTML document object model (DOM).
4.  **`getElementById`**: You can then use standard DOM methods like `getElementById`, `getElementsByTagName`, etc., to find elements on the page and interact with them by setting their `.Value` or calling their `.Click` method.

While its rendering engine is old, the WebBrowser control can still be a very useful tool for integrating web content or automating simple web tasks directly within your Access UI.
