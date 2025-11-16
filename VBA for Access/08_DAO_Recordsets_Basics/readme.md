# 08: DAO Recordsets Basics

A **Recordset** is an object that represents a set of records from a database table or a query. It's like a virtual table in your computer's memory. You use recordsets to read, edit, add, and delete records using VBA.

Since DAO is the native data access library for Access, we will focus on `DAO.Recordset`.

## Creating a DAO Recordset

1.  Declare a `Database` and a `Recordset` variable.
2.  Set the `Database` variable to `CurrentDb`.
3.  Use the `.OpenRecordset` method of the database object to open the recordset.

```vba
' Reference to "Microsoft Office XX.X Access database engine Object Library" is on by default.

Sub ReadDataWithRecordset()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    ' Get the current database
    Set db = CurrentDb
    
    ' Open a recordset based on a table, a saved query, or a SQL string
    Set rs = db.OpenRecordset("SELECT * FROM tblEmployees ORDER BY LastName")
    
    ' Check if the recordset is empty
    If rs.RecordCount = 0 Then
        MsgBox "No records were found."
    Else
        ' Move to the first record
        rs.MoveFirst
        
        ' Loop through all the records
        Do While Not rs.EOF ' EOF = End Of File
            ' Read values from the current record using the ! (bang) operator
            Debug.Print rs!LastName & ", " & rs!FirstName
            
            ' Move to the next record
            rs.MoveNext
        Loop
    End If
    
    ' --- IMPORTANT: Clean up your objects ---
    rs.Close
    Set rs = Nothing
    Set db = Nothing
End Sub
```

### Explanation

-   **`CurrentDb`**: A function that returns a `Database` object representing the database the code is running in.
-   **`db.OpenRecordset(Source)`**: Opens the recordset. The `Source` can be the name of a table (`"tblEmployees"`), the name of a saved query (`"qryActiveEmployees"`), or a full SQL statement (`"SELECT * FROM ..."`).
-   **`rs.RecordCount`**: Returns the number of records in the recordset. Note: For some recordset types, you may need to use `rs.MoveLast` and then `rs.MoveFirst` before `RecordCount` will give an accurate number.
-   **`rs.EOF` (End Of File):** This property becomes `True` when you move past the *last* record. The `Do While Not rs.EOF` loop is the standard way to visit every record.
-   **`rs!FieldName`**: The `!` (bang) operator is the classic way to refer to a field in the current record.
-   **`rs.MoveNext`**: Moves the cursor to the next record in the recordset. This is crucial; without it, your loop would run forever on the first record.
-   **`rs.Close` and `Set rs = Nothing`**: This is critical for good memory management. Always close your recordsets and set the variables to `Nothing` when you are finished with them.

## Types of Recordsets

The `.OpenRecordset` method can take an optional `Type` argument.

-   **`dbOpenDynaset`** (Default): A dynamic set of records. You can see changes made by other users, and you can edit the records.
-   **`dbOpenSnapshot`**: A static copy (a "snapshot") of the data at the time the recordset was opened. You cannot see changes made by others, and you usually cannot edit the records. It is often faster to create if you only need to read the data.
-   **`dbOpenTable`**: A direct link to a table. You can only use the name of a table, not a query. It's very fast but less flexible.

For reading data, `dbOpenSnapshot` is often a good choice:
`Set rs = db.OpenRecordset("qryEmployees", dbOpenSnapshot)`
