# 11: DAO Recordsets - Editing Data

To edit an existing record in a DAO recordset, you must first open an **editable** recordset (like a Dynaset, which is the default). You then navigate to the desired record, use the `.Edit` method, change the values, and save the changes with the `.Update` method.

## The Edit/Update Process

1.  Open an editable recordset (e.g., `dbOpenDynaset`).
2.  Find the record you want to edit (e.g., by using `FindFirst` or a `WHERE` clause in your SQL).
3.  Call the `.Edit` method. This copies the current record to a buffer and makes it ready for changes.
4.  Change the values of the fields using the `rs!FieldName = NewValue` syntax.
5.  Call the `.Update` method. This saves all the changes from the buffer back to the database table.

**Important:** If you call `.Edit` and then move to another record or close the recordset without calling `.Update`, your changes will be lost.

## Example: Updating a Product Price

This example finds a specific product by its ID, and then updates its unit price.

```vba
Sub UpdateProductPrice()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    Dim productIDToUpdate As Long
    Dim newPrice As Currency
    
    productIDToUpdate = 101 ' The ID of the product we want to change
    newPrice = 19.99
    
    On Error GoTo ErrorHandler
    
    Set db = CurrentDb
    
    ' Open a dynaset, which is editable by default
    Set rs = db.OpenRecordset("SELECT * FROM tblProducts WHERE ProductID = " & productIDToUpdate)
    
    ' Check if the record was found
    If rs.RecordCount = 0 Then
        MsgBox "Product with ID " & productIDToUpdate & " was not found.", vbExclamation
    Else
        ' --- The Edit/Update block ---
        rs.Edit
        rs!UnitPrice = newPrice
        rs!LastModified = Now() ' Update a timestamp field
        rs.Update
        
        MsgBox "Product " & productIDToUpdate & " has been updated to " & Format(newPrice, "Currency") & "."
    End If

CleanUp:
    If Not rs Is Nothing Then rs.Close
    Set rs = Nothing
    Set db = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Resume CleanUp
End Sub
```

## Using Transactions

When you are performing multiple updates (or other data-changing operations), it is a very good practice to wrap them in a **transaction**. A transaction ensures that all the changes succeed, or none of them do. If an error occurs halfway through, all previous changes in the transaction are automatically rolled back.

```vba
Sub UpdateMultipleInTransaction()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    
    ' Start the transaction
    db.BeginTrans
    
    On Error GoTo ErrorHandler_Trans
    
    Set rs = db.OpenRecordset("tblEmployees")
    
    ' Loop through and give everyone a 5% raise
    Do While Not rs.EOF
        rs.Edit
        rs!Salary = rs!Salary * 1.05
        rs.Update
        rs.MoveNext
    Loop
    
    ' If we get here without an error, commit all the changes
    db.CommitTrans
    MsgBox "All salaries updated successfully."
    
CleanUp_Trans:
    If Not rs Is Nothing Then rs.Close
    Set rs = Nothing
    Set db = Nothing
    Exit Sub

ErrorHandler_Trans:
    MsgBox "An error occurred! All changes will be rolled back.", vbCritical
    ' If an error happened, roll back any changes made since BeginTrans
    db.Rollback
    Resume CleanUp_Trans
End Sub
```
