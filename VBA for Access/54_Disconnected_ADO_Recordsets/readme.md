# 54: Disconnected ADO Recordsets

A standard recordset maintains a live, continuous connection to the database. A **disconnected recordset** is a special type of ADO recordset that is created from a database connection, but is then disconnected from it. 

It becomes an independent, in-memory data object. You can pass it between functions, make changes to it, and then, if needed, reconnect it to the database to save all the changes in a single batch.

## Key Concepts

-   **Client-Side Cursor:** To create a disconnected recordset, you must use a client-side cursor. You set this with `rs.CursorLocation = adUseClient`.
-   **Disconnecting:** You disconnect the recordset by setting its `ActiveConnection` property to `Nothing`.
-   **Batch Updates:** After making changes, you can reconnect and use the `.UpdateBatch` method to send all the changes (adds, edits, deletes) to the database at once.

## Use Cases

-   **Passing Data:** They are perfect for returning a set of data from a function without needing to keep a database connection open.
-   **Offline Work:** A user could get a disconnected recordset, work with the data, and then reconnect later to save the changes.
-   **Performance:** They can reduce the load on the database server as the connection is not held open.

## Example: Creating and Using a Disconnected Recordset

This example has a function that returns a disconnected recordset of customers, and a sub that calls this function and works with the data.

```vba
' Requires reference to ADO library

' This function gets data and returns it as a disconnected recordset.
Public Function GetCustomers(ByVal country As String) As ADODB.Recordset
    Dim conn As ADODB.Connection
    Dim rs As ADODB.Recordset
    
    ' --- 1. Connect and Get Data ---
    Set conn = New ADODB.Connection
    conn.Open "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=" & CurrentProject.FullName
    
    Set rs = New ADODB.Recordset
    ' --- 2. Use a Client-Side Cursor ---
    rs.CursorLocation = adUseClient
    
    rs.Open "SELECT * FROM tblCustomers WHERE Country = '" & country & "'", _
            conn, adOpenStatic, adLockBatchOptimistic
            
    ' --- 3. Disconnect the Recordset ---
    Set rs.ActiveConnection = Nothing
    conn.Close
    Set conn = Nothing
    
    ' --- 4. Return the disconnected recordset ---
    Set GetCustomers = rs
End Function

' This sub uses the function above.
Sub ProcessDisconnectedData()
    Dim rsCustomers As ADODB.Recordset
    
    ' Get the disconnected data. No database connection is open at this point.
    Set rsCustomers = GetCustomers("UK")
    
    Debug.Print "Processing " & rsCustomers.RecordCount & " customers from the UK."
    
    ' We can still work with the data as normal
    Do While Not rsCustomers.EOF
        Debug.Print rsCustomers!CompanyName
        
        ' You can even make changes to the in-memory data
        If rsCustomers!City = "London" Then
            rsCustomers!Notes = "London Office"
        End If
        
        rsCustomers.MoveNext
    Loop
    
    ' The recordset is a self-contained data object now.
    
    rsCustomers.Close
    Set rsCustomers = Nothing
End Sub
```

### Explanation

1.  **`CursorLocation = adUseClient`**: This is set *before* opening the recordset. It tells ADO to bring all the requested data from the server to the client machine's memory.
2.  **`adLockBatchOptimistic`**: This lock type is required to be able to make changes and then save them as a batch.
3.  **`Set rs.ActiveConnection = Nothing`**: This is the line that actually disconnects the recordset. After this line, the `conn` object can be closed, but the `rs` object still holds all the data.
4.  **Return Value:** The `GetCustomers` function returns the now-independent recordset object.
5.  **`ProcessDisconnectedData`**: This sub receives the recordset and can work with it without needing any knowledge of the original database connection.

Disconnected recordsets are an advanced but powerful feature for creating scalable and flexible data access layers in your application.
