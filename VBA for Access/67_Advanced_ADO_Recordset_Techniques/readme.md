# 67: Advanced ADO Recordset Techniques

While DAO is often preferred for Access-to-Access data manipulation, ADO has its own set of powerful and unique features, especially when working with client-side recordsets.

## Paging Through Records

When working with a very large set of records from a server, you often don't want to display all 100,000 records at once. ADO recordsets have built-in properties to support **paging**—viewing the data one page at a time.

-   **`.PageSize`**: The number of records to include on a single page.
-   **`.PageCount`**: The total number of pages in the recordset.
-   **`.AbsolutePage`**: The current page number. You can set this property to jump to a different page.

```vba
' Requires reference to ADO library

Sub PagingExample()
    Dim rs As ADODB.Recordset
    Set rs = New ADODB.Recordset
    
    ' Must use a client-side cursor for paging
    rs.CursorLocation = adUseClient
    
    rs.Open "SELECT * FROM tblOrders", CurrentProject.Connection, adOpenStatic
    
    ' --- Set up paging ---
    rs.PageSize = 10
    
    Debug.Print "Total Records: " & rs.RecordCount
    Debug.Print "Total Pages: " & rs.PageCount
    
    ' --- Go to Page 3 ---
    rs.AbsolutePage = 3
    Debug.Print "Now on page " & rs.AbsolutePage
    
    ' Loop through the 10 records on the current page
    Dim i As Integer
    For i = 1 To rs.PageSize
        If rs.EOF Then Exit For
        Debug.Print "Record " & rs.AbsolutePosition & ": OrderID " & rs!OrderID
        rs.MoveNext
    Next i
    
    rs.Close
    Set rs = Nothing
End Sub
```

## Creating a Recordset from Scratch

You can create a brand new, in-memory ADO recordset without any connection to a database. You define the fields yourself and then populate it with data. This is useful for creating a structured data object to pass between functions.

```vba
Sub CreateRecordsetInMemory()
    Dim rs As ADODB.Recordset
    Set rs = New ADODB.Recordset
    
    ' --- Define the fields ---
    rs.Fields.Append "ID", adInteger
    rs.Fields.Append "ProductName", adVarChar, 100
    rs.Fields.Append "IsActive", adBoolean
    
    ' Open the recordset locally
    rs.Open
    
    ' --- Add data ---
    rs.AddNew
    rs!ID = 1
    rs!ProductName = "My Product"
    rs!IsActive = True
    rs.Update
    
    rs.AddNew
    rs!ID = 2
    rs!ProductName = "Another Product"
    rs!IsActive = False
    rs.Update
    
    ' --- Read the data back ---
    rs.MoveFirst
    Do While Not rs.EOF
        Debug.Print rs!ID & ": " & rs!ProductName
        rs.MoveNext
    Loop
    
    rs.Close
    Set rs = Nothing
End Sub
```

## Saving and Loading a Recordset

One of the most powerful features of a client-side ADO recordset is the ability to save its entire contents and structure to a file, and then load it back later.

The standard format is **Advanced Data TableGram (ADTG)**, which uses a `.dat` extension, but it can also be saved as XML.

```vba
Sub SaveAndLoadRecordset()
    Dim rs As ADODB.Recordset
    Dim filePath As String
    
    filePath = CurrentProject.Path & "\mydata.dat"
    
    ' --- Get some data and save it ---
    Set rs = New ADODB.Recordset
    rs.Open "SELECT * FROM tblEmployees", CurrentProject.Connection
    
    ' Save to file (adPersistADTG is the format)
    rs.Save filePath, adPersistADTG
    rs.Close
    Set rs = Nothing
    
    MsgBox "Recordset saved to file."
    
    ' --- Now, open the saved file ---
    Set rs = New ADODB.Recordset
    rs.Open filePath
    
    Debug.Print "Recordset loaded from file. Contains " & rs.RecordCount & " records."
    Debug.Print "First employee: " & rs!LastName
    
    rs.Close
    Set rs = Nothing
End Sub
```
This is extremely useful for creating offline datasets or for passing complex data between different applications.
