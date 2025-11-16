# 52: Using ADO Commands and Parameters

When executing SQL statements against a database with ADO, you can simply pass a SQL string to `conn.Execute` or `rs.Open`. However, a more powerful, secure, and flexible method is to use the **`ADODB.Command`** object.

The `Command` object is especially important when you need to pass parameters to your query.

## Why Use a `Command` Object?

-   **Security (Preventing SQL Injection):** When you build a SQL string by concatenating user input, you are vulnerable to SQL injection attacks. Using parameters ensures that user input is treated as a literal value, not as executable code. This is the single most important reason to use parameters.
-   **Clarity:** It separates the SQL code from the values, making your code cleaner.
-   **Data Type Handling:** ADO handles the correct formatting and quoting for different data types (strings, dates, numbers) automatically.
-   **Performance:** For calling stored procedures or running the same query multiple times with different values, a parameterized command can be faster.

## The Process

1.  Create a `Connection` and a `Command` object.
2.  Associate the command with the active connection.
3.  Set the command's text (the SQL statement with `?` as placeholders for parameters).
4.  Create `Parameter` objects for each placeholder.
5.  Append the parameters to the command's `Parameters` collection.
6.  Assign values to the parameters.
7.  Execute the command.

## Example: Running a Parameterized Query

This example will select all products from a specific category with a price less than a certain amount.

```vba
' Requires reference to ADO library

Sub RunParameterizedQuery()
    Dim conn As ADODB.Connection
    Dim cmd As ADODB.Command
    Dim rs As ADODB.Recordset
    Dim prmCategory As ADODB.Parameter
    Dim prmMaxPrice As ADODB.Parameter
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Connect to the database ---
    Set conn = New ADODB.Connection
    conn.Open "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=" & CurrentProject.FullName
    
    ' --- 2. Create the Command object ---
    Set cmd = New ADODB.Command
    Set cmd.ActiveConnection = conn
    
    cmd.CommandText = "SELECT ProductName, UnitPrice FROM tblProducts " & _
                      "WHERE Category = ? AND UnitPrice < ?;"
    cmd.CommandType = adCmdText
    
    ' --- 3. Create and Append Parameters ---
    ' The order you append them must match the order of the ' ? ' placeholders.
    Set prmCategory = cmd.CreateParameter("CategoryName", adVarChar, adParamInput, 255)
    cmd.Parameters.Append prmCategory
    
    Set prmMaxPrice = cmd.CreateParameter("MaxPrice", adCurrency, adParamInput)
    cmd.Parameters.Append prmMaxPrice
    
    ' --- 4. Assign Values to Parameters ---
    prmCategory.Value = "Beverages"
    prmMaxPrice.Value = 15
    
    ' --- 5. Execute the command and get a recordset ---
    Set rs = cmd.Execute()
    
    ' --- 6. Process the results ---
    Do While Not rs.EOF
        Debug.Print rs!ProductName & ": " & Format(rs!UnitPrice, "Currency")
        rs.MoveNext
    Loop

CleanUp:
    If Not rs Is Nothing Then If rs.State = adStateOpen Then rs.Close
    If Not conn Is Nothing Then If conn.State = adStateOpen Then conn.Close
    Set rs = Nothing
    Set cmd = Nothing
    Set conn = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Resume CleanUp
End Sub
```

### Explanation of `CreateParameter`

`cmd.CreateParameter(Name, Type, Direction, [Size], [Value])`
-   **`Name`**: A name for the parameter (e.g., "CategoryName").
-   **`Type`**: The data type, using ADO constants (e.g., `adVarChar`, `adInteger`, `adCurrency`, `adDate`).
-   **`Direction`**: `adParamInput` for an input parameter.
-   **`Size`**: Required for variable-length types like `adVarChar`.

Using parameterized commands is a hallmark of professional database programming and is the standard for writing secure, reliable data access code.
