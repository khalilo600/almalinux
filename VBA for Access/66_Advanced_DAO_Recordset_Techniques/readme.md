# 66: Advanced DAO Recordset Techniques

Beyond the basics of looping, adding, and editing, the DAO `Recordset` object has several powerful features for more advanced data manipulation.

## `.GetRows()` - Dumping a Recordset to an Array

The `.GetRows(NumRows)` method is an extremely fast way to copy records from a recordset into a 2-dimensional variant array. This is much faster than looping through the recordset and copying the values one by one.

**Note:** The resulting array is structured as `(field, row)`, which is the reverse of what you might expect. The first dimension is the column, and the second is the row.

```vba
Sub GetRowsExample()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    Dim dataArray As Variant
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("SELECT LastName, FirstName FROM tblEmployees")
    
    ' Get all rows from the recordset
    dataArray = rs.GetRows(rs.RecordCount)
    
    rs.Close
    Set db = Nothing
    
    ' --- Process the array ---
    Dim row As Long, field As Long
    
    ' First dimension is the field index (0-based)
    ' Second dimension is the row index (0-based)
    For row = 0 To UBound(dataArray, 2)
        Debug.Print dataArray(0, row) & ", " & dataArray(1, row)
    Next row
End Sub
```

## `.Bookmark` - Saving and Returning to a Record

A `.Bookmark` is a unique binary string that identifies a specific record in a recordset. You can save the bookmark of a record, move around in the recordset, and then instantly return to the saved record by setting the recordset's bookmark.

This is much more reliable than saving a record's ID and using `FindFirst`, as it works even if the recordset is not based on a table with a unique index.

```vba
Sub BookmarkExample()
    Dim rs As DAO.Recordset
    Dim savedBookmark As Variant
    
    Set rs = CurrentDb.OpenRecordset("tblEmployees")
    
    ' Move to the 3rd record
    rs.Move 2
    
    ' Save our position
    savedBookmark = rs.Bookmark
    Debug.Print "Saved position at: " & rs!FirstName
    
    ' Move to the last record
    rs.MoveLast
    Debug.Print "Moved to last record: " & rs!FirstName
    
    ' Instantly return to the saved position
    rs.Bookmark = savedBookmark
    Debug.Print "Returned to: " & rs!FirstName
    
    rs.Close
End Sub
```

## `.Filter` and `.Sort` - In-Memory Filtering

Once you have a recordset, you can apply a filter or a sort to it *in memory* without having to re-query the database. This can be very fast for changing the view of a small-to-medium sized set of data.

**Note:** This only works on recordsets that support it, like dynasets.

```vba
Sub FilterAndSortRecordset()
    Dim rs As DAO.Recordset
    
    ' Open a recordset of all employees
    Set rs = CurrentDb.OpenRecordset("tblEmployees", dbOpenDynaset)
    
    ' --- Apply a filter ---
    ' The syntax is the same as a SQL WHERE clause
    rs.Filter = "[Country] = 'UK'"
    
    ' The filter is not applied yet. To see the results, you must
    ' open a NEW recordset from the filtered one.
    Dim rsFiltered As DAO.Recordset
    Set rsFiltered = rs.OpenRecordset()
    
    Debug.Print "--- UK Employees ---"
    Do While Not rsFiltered.EOF
        Debug.Print rsFiltered!LastName
        rsFiltered.MoveNext
    Loop
    rsFiltered.Close
    
    ' --- Apply a sort ---
    rs.Sort = "[LastName] DESC"
    
    ' Open another recordset to see the sorted results
    Set rsFiltered = rs.OpenRecordset()
    
    Debug.Print vbCrLf & "--- All Employees, Sorted by Last Name Desc ---"
    Do While Not rsFiltered.EOF
        Debug.Print rsFiltered!LastName
        rsFiltered.MoveNext
    Loop
    rsFiltered.Close
    
    rs.Close
End Sub
```
While powerful, for large datasets, it is almost always more efficient to apply your filter and sort in the initial SQL `WHERE` and `ORDER BY` clauses rather than on the recordset object itself.
