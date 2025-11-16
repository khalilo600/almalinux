# 46: Querying Databases and Using Recordsets

Once you have an open connection to a database, you can execute SQL queries and retrieve the results into a `Recordset` object. The recordset is like a table of data in your computer's memory that you can then work with.

This example builds on the previous topic of connecting to an Access database.

## The ADO Recordset Object

We will create the recordset object using late binding:

```vba
Dim rs As Object
Set rs = CreateObject("ADODB.Recordset")
```

## Example: Get Data and Copy to Excel

Let's assume your Access database (`MyDatabase.accdb`) has a table named `Employees` with the columns `ID`, `FirstName`, `LastName`, and `Department`.

This code will connect to the database, select all records from the `Employees` table, and paste the results into a new Excel worksheet.

```vba
Sub GetDataFromAccess()
    Dim conn As Object
    Dim rs As Object
    Dim connString As String
    Dim sqlQuery As String
    Dim dbPath As String
    Dim destSheet As Worksheet
    
    On Error GoTo ErrorHandler
    
    ' --- 1. ESTABLISH CONNECTION (from previous topic) --- 
    Set conn = CreateObject("ADODB.Connection")
    dbPath = ThisWorkbook.Path & "\MyDatabase.accdb"
    
    If Dir(dbPath) = "" Then
        MsgBox "Database file not found!", vbCritical
        Exit Sub
    End If
    
    connString = "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=" & dbPath & ";"
    conn.Open connString
    
    ' --- 2. PREPARE AND EXECUTE QUERY --- 
    ' Create the Recordset object
    Set rs = CreateObject("ADODB.Recordset")
    
    ' Define the SQL query
    sqlQuery = "SELECT ID, FirstName, LastName, Department FROM Employees ORDER BY LastName;"
    
    ' Open the recordset by executing the query
    ' adOpenStatic = 3, adLockReadOnly = 1, adCmdText = 1
    rs.Open sqlQuery, conn, 3, 1, 1
    
    ' --- 3. PROCESS THE RESULTS --- 
    ' Check if the recordset returned any records
    If rs.EOF And rs.BOF Then
        MsgBox "No records were found in the Employees table.", vbInformation
        rs.Close
        conn.Close
        Set rs = Nothing
        Set conn = Nothing
        Exit Sub
    End If
    
    ' Add a new sheet for the data
    Set destSheet = ThisWorkbook.Sheets.Add
    destSheet.Name = "DB_Data"
    
    ' Copy the field names (headers) to the sheet
    Dim i As Integer
    For i = 0 To rs.Fields.Count - 1
        destSheet.Cells(1, i + 1).Value = rs.Fields(i).Name
    Next i
    
    ' Copy the entire recordset to the sheet, starting at cell A2
    destSheet.Range("A2").CopyFromRecordset rs
    
    destSheet.Columns.AutoFit
    MsgBox "Successfully imported " & rs.RecordCount & " records."
    
    ' --- 4. CLEAN UP --- 
    rs.Close
    conn.Close
    Set rs = Nothing
    Set conn = Nothing
    
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    If Not rs Is Nothing Then
        If rs.State = 1 Then rs.Close
        Set rs = Nothing
    End If
    If Not conn Is Nothing Then
        If conn.State = 1 Then conn.Close
        Set conn = Nothing
    End If
End Sub
```

### Explanation

1.  **Connection:** We open the database connection as before.
2.  **`rs.Open`:** This is the key step. We open the recordset with several arguments:
    -   `sqlQuery`: The SQL statement to execute.
    -   `conn`: The active connection to use.
    -   `3` (`adOpenStatic`): The cursor type. Static means you get a snapshot of the data.
    -   `1` (`adLockReadOnly`): The lock type. Read-only is fastest as we only need to read data.
    -   `1` (`adCmdText`): Tells ADO that we are passing a text command (a SQL string).
3.  **Check for Records:** `rs.EOF` (End of File) and `rs.BOF` (Beginning of File) will both be true only if the query returned zero records.
4.  **Copy Headers:** We loop through the `rs.Fields` collection to write the column headers to the first row of our worksheet.
5.  **`CopyFromRecordset`:** This is an extremely fast and efficient method to dump the entire contents of a recordset into a worksheet range in a single operation.
6.  **Cleanup:** It is **essential** to close both the `Recordset` and the `Connection` to free up memory and database resources.
