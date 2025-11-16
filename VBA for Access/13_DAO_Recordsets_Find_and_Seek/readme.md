# 13: DAO Recordsets - Find and Seek

After opening a recordset, you often need to find a specific record to read, edit, or delete. There are two primary methods for this: `FindFirst` and `Seek`.

## Using `FindFirst`

-   **Works on:** Dynasets and Snapshots.
-   **How it works:** It searches through the records in the recordset one by one until it finds the first record that matches your criteria.
-   **Syntax:** `rs.FindFirst Criteria`

`Criteria` is a string that looks like a SQL `WHERE` clause (but without the word "WHERE").

### Example with `FindFirst`

```vba
Sub FindRecordExample()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("tblEmployees")
    
    Dim criteria As String
    criteria = "[LastName] = 'Smith'"
    
    rs.FindFirst criteria
    
    ' The .NoMatch property tells you if the search was successful
    If rs.NoMatch Then
        MsgBox "No employee with the last name 'Smith' was found."
    Else
        MsgBox "Found employee: " & rs!FirstName & " " & rs!LastName
        
        ' You can use .FindNext to find other matching records
        rs.FindNext criteria
        If Not rs.NoMatch Then
            MsgBox "Found another Smith: " & rs!FirstName & " " & rs!LastName
        End If
    End If
    
    rs.Close
    Set rs = Nothing
    Set db = Nothing
End Sub
```

## Using `Seek`

-   **Works on:** **Table-type recordsets only.** (`db.OpenRecordset("TableName", dbOpenTable)`)
-   **How it works:** It uses the table's underlying **index** to find a record almost instantly. It is **extremely fast**, much faster than `FindFirst`.
-   **Requirement:** You must have an index on the field(s) you are searching on.
-   **Syntax:** `rs.Seek Comparison, Key1, [Key2, ...]`

### Example with `Seek`

Assume the `tblEmployees` table has an index named `EmployeeID` (the primary key).

```vba
Sub SeekRecordExample()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    ' You MUST open the recordset as a table
    Set rs = db.OpenRecordset("tblEmployees", dbOpenTable)
    
    ' You must set the index you want to search on
    rs.Index = "PrimaryKey" ' Or whatever the index is named
    
    Dim idToFind As Long
    idToFind = 105
    
    ' Seek for the record where the index field is equal to the value
    rs.Seek "=", idToFind
    
    If rs.NoMatch Then
        MsgBox "No employee with ID " & idToFind & " was found."
    Else
        MsgBox "Found employee: " & rs!FirstName & " " & rs!LastName
    End If
    
    rs.Close
    Set rs = Nothing
    Set db = Nothing
End Sub
```

## `FindFirst` vs. `Seek`

| Feature | `FindFirst` | `Seek` |
| :--- | :--- | :--- |
| **Speed** | Slow on large recordsets. | Extremely fast. |
| **Recordset Type** | Dynaset, Snapshot. | **Table only**. |
| **Index Required?**| No. | **Yes**. |
| **Flexibility** | Very flexible. Can use complex criteria (`LIKE`, `AND`, `OR`). | Less flexible. Can only search on the specified index fields. |

**Conclusion:**
-   If you are searching a **table** on an **indexed** field for an **exact match**, **always use `Seek`**. It is the fastest method available.
-   If you need to search on a non-indexed field, use complex criteria, or are working with a query-based recordset (dynaset/snapshot), use `FindFirst`.
-   For even better performance on large datasets, it's often best to not search at all, but rather to open a recordset that is already filtered with a SQL `WHERE` clause.
