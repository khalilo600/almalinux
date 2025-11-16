# 12: DAO Recordsets - Adding and Deleting

In addition to editing records, you can use DAO recordsets to add new records or delete existing ones.

## Adding a New Record

The process for adding a new record is similar to editing:

1.  Open an editable recordset.
2.  Call the `.AddNew` method. This creates a new, blank record in the buffer.
3.  Populate the fields with data (`rs!FieldName = Value`).
4.  Call the `.Update` method to save the new record to the table.

### Example: Adding a New Employee

```vba
Sub AddNewEmployee()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    On Error GoTo ErrorHandler
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("tblEmployees")
    
    ' --- The AddNew/Update block ---
    rs.AddNew
    rs!FirstName = "Jane"
    rs!LastName = "Doe"
    rs!DepartmentID = 4
    rs!StartDate = Date
    rs.Update
    
    MsgBox "A new employee has been added."
    
    ' The new record is now the current record.
    ' If you have an AutoNumber ID, you can get it now.
    Dim newID As Long
    newID = rs!EmployeeID
    Debug.Print "The new Employee ID is: " & newID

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

## Deleting a Record

Deleting a record is simpler. You just navigate to the record you want to remove and call the `.Delete` method.

1.  Open an editable recordset.
2.  Find the record you want to delete.
3.  Call the `.Delete` method.

There is no `.Update` required for a deletion. The change happens immediately.

### Example: Deleting an Employee

```vba
Sub DeleteEmployee()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    Dim employeeIDToDelete As Long
    
    employeeIDToDelete = 115
    
    On Error GoTo ErrorHandler
    
    Set db = CurrentDb
    ' It's efficient to open a recordset with only the record you need
    Set rs = db.OpenRecordset("SELECT * FROM tblEmployees WHERE EmployeeID = " & employeeIDToDelete)
    
    If rs.RecordCount = 0 Then
        MsgBox "Employee " & employeeIDToDelete & " not found."
    Else
        ' Confirm with the user before deleting
        If MsgBox("Are you sure you want to delete " & rs!FirstName & " " & rs!LastName & "?", _
                  vbYesNo + vbQuestion, "Confirm Delete") = vbYes Then
            
            rs.Delete
            MsgBox "Employee has been deleted."
        Else
            MsgBox "Deletion cancelled."
        End If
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

**Important:** After you `.Delete` a record, the current record is undefined. You should immediately move to another record (e.g., `rs.MoveNext`) if you plan to continue working with the recordset.

For deleting records in bulk, it is much more efficient to use a `DELETE` SQL statement with `db.Execute` rather than looping through a recordset and deleting one by one.
