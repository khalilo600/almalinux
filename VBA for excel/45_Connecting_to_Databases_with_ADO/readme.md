# 45: Connecting to Databases with ADO

Before you can query a database, you must first establish a connection to it. This is done using the ADO `Connection` object and a specially formatted string called a **connection string**.

The connection string contains all the information ADO needs to find the right driver and connect to the database.

## Using Late Binding

We will use **Late Binding** for our ADO objects. This makes the code more portable as it doesn't require setting a reference in the VBE. The downside is that you lose IntelliSense and have to use the numeric values for ADO constants.

```vba
Dim conn As Object ' Late binding
Set conn = CreateObject("ADODB.Connection")
```

## Connection Strings

The format of the connection string is different for each type of database. A great resource for finding the correct format is **www.connectionstrings.com**.

### Example 1: Microsoft Access Database

For a modern Access database (`.accdb`), the connection string is relatively simple.

```vb.net
Provider=Microsoft.ACE.OLEDB.12.0;
Data Source=C:\Path\To\Your\Database.accdb;
Persist Security Info=False;
```

-   **Provider:** Specifies the driver to use. `ACE.OLEDB.12.0` is the modern driver for Access files. For older `.mdb` files, you might use `Microsoft.Jet.OLEDB.4.0`.
-   **Data Source:** The full path to the database file.

### Example 2: SQL Server

For SQL Server, the connection string is more complex and can include server name, database name, and login credentials.

```vb.net
' Using Windows Authentication
Provider=SQLNCLI11;
Server=Your_Server_Name;
Database=Your_Database_Name;
Trusted_Connection=yes;

' Using SQL Server Authentication
Provider=SQLNCLI11;
Server=Your_Server_Name;
Database=Your_Database_Name;
Uid=Your_Username;
Pwd=Your_Password;
```

## Code Example: Connecting to an Access DB

This code demonstrates how to create a connection object, build a connection string for an Access database, and open the connection.

```vba
Sub ConnectToAccessDB()
    Dim conn As Object
    Dim connString As String
    Dim dbPath As String
    
    ' --- 1. Create the ADO Connection Object ---
    On Error GoTo ErrorHandler
    Set conn = CreateObject("ADODB.Connection")
    
    ' --- 2. Define the Connection String ---
    ' Get the path to a sample database in the same folder as the Excel file.
    ' You would need to create a simple Access DB named "MyDatabase.accdb" for this to work.
    dbPath = ThisWorkbook.Path & "\MyDatabase.accdb"
    
    ' Check if the database file exists
    If Dir(dbPath) = "" Then
        MsgBox "Database file not found at: " & vbCrLf & dbPath, vbCritical
        Exit Sub
    End If
    
    connString = "Provider=Microsoft.ACE.OLEDB.12.0;" & _
                 "Data Source=" & dbPath & ";" & _
                 "Persist Security Info=False;"
                 
    ' --- 3. Open the Connection ---
    ' adOpenUnspecified = -1
    ' adConnectUnspecified = -1
    conn.Open connString, , , -1, -1
    
    ' Check if the connection is open
    ' adStateOpen = 1
    If conn.State = 1 Then
        MsgBox "Successfully connected to the Access database!"
    Else
        MsgBox "Failed to connect to the database."
    End If
    
    ' --- 4. Close the Connection ---
    conn.Close
    Set conn = Nothing
    
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred:" & vbCrLf & Err.Description, vbCritical
    If Not conn Is Nothing Then
        If conn.State = 1 Then conn.Close
        Set conn = Nothing
    End If
End Sub
```

### Explanation

1.  **Create Object:** We create the `ADODB.Connection` object.
2.  **Build String:** We define the path to our database and construct the full connection string.
3.  **`.Open`:** We call the `.Open` method. The extra commas are placeholders for optional User ID and Password arguments, which are not needed since they are in the string. The `-1` represents the `adOpenUnspecified` constant.
4.  **`.State`:** We check the `.State` property to confirm the connection was successful. A state of `1` (`adStateOpen`) means it's open.
5.  **`.Close`:** It is **critical** to close the connection when you are finished to release the database file and free up resources.
