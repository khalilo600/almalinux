# 14: Understanding Form Recordsets

When you have a form that is bound to a data source (a table or a query), that form has its own internal recordset that it uses to display and navigate through the data.

You can access and manipulate this recordset directly in your VBA code using the form's `Recordset` property.

## The `Me.Recordset` Property

-   `Me.Recordset` refers to the actual, editable recordset that the form is currently using.
-   Any changes you make to `Me.Recordset` (like moving to a different record) will be **immediately reflected in the form's UI**.
-   Likewise, if the user navigates in the UI, the `Me.Recordset` object will move its cursor accordingly.

## The `Me.RecordsetClone` Property

-   `Me.RecordsetClone` returns an **independent copy** of the form's recordset.
-   It has its own record pointer. Moving through the `RecordsetClone` does **not** change what the user sees on the form.
-   This is extremely useful for finding records or calculating aggregates in the background without disturbing the user's current view.

**Best Practice:** If you only need to *find* or *read* the form's data without changing the current record, **always use `RecordsetClone`**. If you need to programmatically move the form to a different record, use `Recordset`.

## Example 1: Finding a Record with `RecordsetClone`

This code adds a "Find" button to a form. When clicked, it finds a specific record in the `RecordsetClone` and then synchronizes the main form to that record.

```vba
' In a form's module

Private Sub btnFind_Click()
    Dim rsClone As DAO.Recordset
    Dim employeeIDToFind As Long
    
    employeeIDToFind = 105
    
    ' Get a copy of the form's recordset
    Set rsClone = Me.RecordsetClone
    
    rsClone.FindFirst "[EmployeeID] = " & employeeIDToFind
    
    If rsClone.NoMatch Then
        MsgBox "Employee not found."
    Else
        ' --- Sync the main form to the found record ---
        ' To do this, we set the form's Bookmark to the clone's Bookmark.
        ' A Bookmark is a unique identifier for a record in a recordset.
        Me.Bookmark = rsClone.Bookmark
    End If
    
    rsClone.Close
    Set rsClone = Nothing
End Sub
```

## Example 2: Looping to Calculate a Total

This shows how to use `RecordsetClone` to loop through all the records shown on the form to calculate a total, without changing the user's current record.

```vba
' In a form's module

Private Sub btnCalculateTotal_Click()
    Dim rsClone As DAO.Recordset
    Dim totalSalary As Currency
    
    Set rsClone = Me.RecordsetClone
    totalSalary = 0
    
    If rsClone.RecordCount > 0 Then
        rsClone.MoveFirst
        Do While Not rsClone.EOF
            totalSalary = totalSalary + rsClone!Salary
            rsClone.MoveNext
        Loop
    End If
    
    MsgBox "The total salary for all employees shown is: " & Format(totalSalary, "Currency")
    
    rsClone.Close
    Set rsClone = Nothing
End Sub
```

## Example 3: Moving the Form's Record Pointer

If you want to programmatically navigate the form itself, you work directly with `Me.Recordset`.

```vba
' In a form's module

Private Sub btnGoToLast_Click()
    ' Check if we are already at the last record
    If Not Me.Recordset.EOF Then
        Me.Recordset.MoveLast
    End If
End Sub

Private Sub btnGoToFirst_Click()
    If Not Me.Recordset.BOF Then
        Me.Recordset.MoveFirst
    End If
End Sub
```

Understanding the difference between `Recordset` and `RecordsetClone` is key to writing powerful and non-disruptive code for bound forms.
