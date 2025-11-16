# 53: Calling Stored Procedures with ADO

A **Stored Procedure** is a pre-compiled set of one or more SQL statements that is stored on the database server (like SQL Server). Instead of sending a long SQL string from your application, you can simply call the stored procedure by its name.

## Advantages of Stored Procedures

-   **Performance:** They are often faster because the database server has already parsed the SQL and created an efficient execution plan for it.
-   **Security:** You can grant a user permission to *execute* a stored procedure without giving them direct permission to read or write to the underlying tables. This is a powerful security mechanism.
-   **Reduced Network Traffic:** You send a short procedure name instead of a long, complex SQL string across the network.
-   **Centralized Logic:** The business logic is stored in one place (the server) instead of being scattered across multiple client applications.

## Calling a Stored Procedure with a `Command` Object

You use the same `ADODB.Command` object as you would for a parameterized query, but you change the `CommandType`.

### Example

Let's assume you have a simple stored procedure in SQL Server named `sp_GetCustomersByCountry`.

**SQL Server Stored Procedure Code:**
```sql
CREATE PROCEDURE sp_GetCustomersByCountry
    @Country nvarchar(50)
AS
BEGIN
    SELECT CustomerID, CompanyName, City
    FROM Customers
    WHERE Country = @Country
    ORDER BY CompanyName;
END
```

**VBA Code to Call the Stored Procedure:**

```vba
' Requires reference to ADO library

Sub CallStoredProcedure()
    Dim conn As ADODB.Connection
    Dim cmd As ADODB.Command
    Dim rs As ADODB.Recordset
    Dim prmCountry As ADODB.Parameter
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Connect to SQL Server ---
    Set conn = New ADODB.Connection
    conn.Open "Provider=SQLOLEDB;Server=MyServer;Database=Northwind;Trusted_Connection=Yes;"
    
    ' --- 2. Create the Command object ---
    Set cmd = New ADODB.Command
    Set cmd.ActiveConnection = conn
    
    ' Set the name of the stored procedure
    cmd.CommandText = "sp_GetCustomersByCountry"
    ' IMPORTANT: Set the command type
    cmd.CommandType = adCmdStoredProc
    
    ' --- 3. Create and Append the Parameter ---
    ' The parameter name must match the name in the stored procedure (e.g., @Country)
    Set prmCountry = cmd.CreateParameter("@Country", adVarWChar, adParamInput, 50)
    cmd.Parameters.Append prmCountry
    
    ' --- 4. Assign a Value to the Parameter ---
    prmCountry.Value = "Germany"
    
    ' --- 5. Execute and get a recordset ---
    Set rs = cmd.Execute()
    
    ' --- 6. Process the results ---
    Do While Not rs.EOF
        Debug.Print rs!CustomerID & ": " & rs!CompanyName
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

### Key Differences

The code is almost identical to running a parameterized query, with two key differences:
1.  **`cmd.CommandText`**: You use the *name* of the stored procedure instead of a full SQL string.
2.  **`cmd.CommandType = adCmdStoredProc`**: You must explicitly tell ADO that you are calling a stored procedure.

This same technique can be used to call stored procedures that perform actions (like inserting or updating data), but you would use `cmd.Execute` without setting the result to a recordset variable.
