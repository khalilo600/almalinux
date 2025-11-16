# 31: DAO TableDefs and QueryDefs

DAO is not just for manipulating data (Data Manipulation Language, DML); it can also be used to define and modify the structure of the database itself (Data Definition Language, DDL).

Two key objects for this are `TableDef` and `QueryDef`.

-   **`TableDef`**: Represents the saved definition of a table. You can use it to see a table's fields and indexes, or to create new tables.
-   **`QueryDef`**: Represents a saved query in the database. You can use it to see a query's SQL, check its parameters, or create new saved queries.

## Looping Through `TableDefs`

You can loop through the `TableDefs` collection of a `Database` object to get a list of all tables in the database.

```vba
Sub ListAllTablesAndFields()
    Dim db As DAO.Database
    Dim tdf As DAO.TableDef
    Dim fld As DAO.Field
    
    Set db = CurrentDb
    
    Debug.Print "--- TABLES IN DATABASE ---"
    
    For Each tdf In db.TableDefs
        ' System tables created by Access often start with "MSys" or "~"
        ' We can check the Attributes to filter for user tables only.
        If (tdf.Attributes And dbSystemObject) = 0 Then
            Debug.Print "Table: " & tdf.Name
            
            ' Loop through the fields in the current table
            For Each fld In tdf.Fields
                Debug.Print "  -> Field: " & fld.Name & ", Type: " & FieldTypeToString(fld.Type)
            Next fld
        End If
    Next tdf
    
    Set db = Nothing
End Sub

' Helper function to convert field type constant to a string
Private Function FieldTypeToString(ByVal typeValue As Integer) As String
    Select Case typeValue
        Case dbText: FieldTypeToString = "Text"
        Case dbLong: FieldTypeToString = "Long"
        Case dbCurrency: FieldTypeToString = "Currency"
        Case dbDate: FieldTypeToString = "Date/Time"
        Case dbBoolean: FieldTypeToString = "Yes/No"
        Case dbMemo: FieldTypeToString = "Long Text/Memo"
        Case Else: FieldTypeToString = "Other (" & typeValue & ")"
    End Select
End Function
```

## Working with `QueryDefs`

`QueryDef` objects are particularly useful for working with **Parameter Queries**.

Let's say you have a saved query named `qryGetOrdersByCountry` with the SQL:
`SELECT * FROM tblOrders WHERE Country = [Enter Country];`

Instead of using complex string concatenation, you can use the `QueryDef` object to supply the parameter value.

```vba
Sub RunParameterQuery()
    Dim db As DAO.Database
    Dim qdf As DAO.QueryDef
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    
    ' Get the saved query definition
    Set qdf = db.QueryDefs("qryGetOrdersByCountry")
    
    ' Assign a value to the parameter
    ' The parameter is part of the QueryDef's Parameters collection
    qdf.Parameters("[Enter Country]").Value = "Germany"
    
    ' Open a recordset based on the querydef
    Set rs = qdf.OpenRecordset()
    
    ' Now the recordset only contains orders from Germany
    Do While Not rs.EOF
        Debug.Print rs!OrderID & " - " & rs!OrderDate
        rs.MoveNext
    Loop
    
    rs.Close
    Set rs = Nothing
    Set qdf = Nothing
    Set db = Nothing
End Sub
```

### Advantages of using `QueryDef.Parameters`

-   **Clarity:** The code is cleaner than building a long SQL string.
-   **Safety:** It automatically handles the correct quoting and formatting for different data types (text, dates, numbers), preventing common syntax errors.
-   **Security:** It helps prevent SQL Injection attacks, as the parameter value is treated as a literal value and not as executable code.

Using `TableDefs` and `QueryDefs` gives you programmatic control over the very structure of your database.
