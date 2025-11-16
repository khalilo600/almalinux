# 09: SQL in VBA (Action Queries)

While recordsets are great for reading and editing data row-by-row, they are very inefficient for bulk operations. If you need to update thousands of records or delete a large set of data, you should use an **Action Query**.

An Action Query is a SQL statement that performs an action on a set of data. The main types are:
-   `INSERT INTO`: Adds new records.
-   `UPDATE`: Modifies existing records.
-   `DELETE`: Deletes records.

You can execute these queries from VBA using either `DoCmd.RunSQL` or `Database.Execute`.

## `DoCmd.RunSQL` vs. `Database.Execute`

| Method | Description |
| :--- | :--- |
| **`DoCmd.RunSQL`** | - Part of the UI; treats the query like a user action.<br>- By default, it displays confirmation warnings ("You are about to update X rows...").<br>- You must use `DoCmd.SetWarnings False` to suppress these messages.<br>- It is simple to use for basic queries. |
| **`Database.Execute`** | - A method of the DAO `Database` object.<br>- It executes the query directly against the database engine without UI interaction.<br>- It does **not** show any confirmation warnings.<br>- It is generally considered faster and more robust for programmatic use.<br>- It has an option to handle transaction errors. | 

**Best Practice:** For running action queries from VBA, `Database.Execute` is almost always the better choice.

## Example: Using `Database.Execute`

This code demonstrates how to run `UPDATE` and `DELETE` queries.

```vba
Sub RunActionQueries()
    Dim db As DAO.Database
    Dim strSQL As String
    Dim recordsAffected As Long
    
    On Error GoTo ErrorHandler
    
    Set db = CurrentDb
    
    ' --- UPDATE Query ---
    ' Task: Increase the price of all items in the "Books" category by 10%.
    strSQL = "UPDATE tblProducts " & _
             "SET UnitPrice = UnitPrice * 1.1 " & _
             "WHERE Category = 'Books';"
             
    ' Execute the query
    db.Execute strSQL, dbFailOnError
    
    ' Check how many records were changed
    recordsAffected = db.RecordsAffected
    Debug.Print recordsAffected & " product prices were updated."
    
    
    ' --- DELETE Query ---
    ' Task: Delete all orders that were placed before the year 2020.
    strSQL = "DELETE * FROM tblOrders WHERE OrderDate < #1/1/2020#;"
    
    db.Execute strSQL, dbFailOnError
    
    recordsAffected = db.RecordsAffected
    Debug.Print recordsAffected & " old orders were deleted."
    
    MsgBox "Action queries completed successfully."
    
    Set db = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred while running an action query:" & vbCrLf & Err.Description, vbCritical
    Set db = Nothing
End Sub
```

### Explanation

-   **`Set db = CurrentDb`**: We get a reference to the current database.
-   **Build the SQL String:** We create the SQL statement as a string variable. Note the use of `#` to delimit dates in Access SQL.
-   **`db.Execute strSQL, dbFailOnError`**: This is the key line. 
    -   It executes the SQL statement.
    -   The `dbFailOnError` option is very important. It tells the database engine to roll back the entire operation if any single record causes an error. This ensures data integrity.
-   **`db.RecordsAffected`**: After an `Execute` call, this property of the database object holds the number of rows that were changed by the query. This is useful for logging or confirming that the query worked as expected.

Using `Execute` is the standard, professional way to perform bulk data modifications in Access VBA.
