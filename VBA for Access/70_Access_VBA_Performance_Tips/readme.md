# 70: Access VBA Performance Tips

Writing efficient VBA code is crucial for a good user experience. Slow forms, reports, and processes can make an application feel unusable. Here is a summary of the most important performance tips for Access VBA.

## 1. Use SQL for Bulk Data Operations

This is the most important rule. Do not loop through a recordset to edit records one by one if you can do the same job with a single SQL statement.

**Slow:**
```vba
Do While Not rs.EOF
    rs.Edit
    rs!UnitPrice = rs!UnitPrice * 1.1
    rs.Update
    rs.MoveNext
Loop
```

**Fast:**
```vba
Dim sql As String
sql = "UPDATE tblProducts SET UnitPrice = UnitPrice * 1.1;"
CurrentDb.Execute sql, dbFailOnError
```

Use `UPDATE`, `INSERT INTO ... SELECT`, and `DELETE` SQL statements for all bulk operations.

## 2. Use Transactions for Multiple Queries

If you need to run several action queries in a sequence, wrap them in a transaction (`db.BeginTrans`, `db.CommitTrans`). This can provide a significant performance boost, as the database engine can commit all the changes to the file at once instead of after each individual query.

## 3. Filter Data at the Source

Always retrieve only the data you need. Don't open a recordset on an entire million-row table if you only need the records for one customer.

**Slow:**
```vba
Set rs = db.OpenRecordset("tblOrders")
rs.FindFirst "[CustomerID] = 101"
```

**Fast:**
```vba
Set rs = db.OpenRecordset("SELECT * FROM tblOrders WHERE CustomerID = 101")
```

## 4. Use `Seek` Instead of `FindFirst`

When searching for a single record in a **table** on an **indexed** field, the `.Seek` method is orders of magnitude faster than `.FindFirst` (see Topic 13).

## 5. Compile and Create an ACCDE

-   **Compile your code:** In the VBE, go to `Debug > Compile`. This checks for syntax errors and pre-compiles the code, which can lead to a small performance improvement.
-   **Create an ACCDE:** When you deploy your application, save it as an `.accde` file (`File > Save As > Make ACCDE`). This creates a compiled, execute-only version of your database. Because the code is fully compiled and the source is removed, it can run noticeably faster.

## 6. Minimize UI Updates

If you are running a loop that updates controls on a form, the UI refreshing can be slow.

-   **`Application.Echo False`**: This is the Access equivalent of `Application.ScreenUpdating = False` in Excel. It stops Access from repainting the screen. Remember to set it back to `True` when you are done, preferably in an error handler.

-   **Hide the Form:** If you are programmatically adding many records to a form's recordset, it can be faster to set `Me.Visible = False`, run the loop, and then set `Me.Visible = True` at the end.

## 7. Use Unbound Forms for Data Entry

For complex data entry scenarios, consider using an unbound form. You can perform all validation in VBA and then, once all data is valid, save it to the tables with a single `INSERT` statement or a DAO recordset `.AddNew` call. This gives you more control and can feel more responsive than a bound form that is constantly interacting with the database.

## 8. Choose the Right Recordset Type

-   If you only need to read data and move forward, use a forward-only snapshot: `db.OpenRecordset(sql, dbOpenSnapshot, dbForwardOnly)`.
-   If you need to read data but don't need to see changes made by other users, use a snapshot: `db.OpenRecordset(sql, dbOpenSnapshot)`.
-   Only use a Dynaset (the default) if you need to edit the data.
