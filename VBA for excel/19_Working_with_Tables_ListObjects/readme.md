# 19: Working with Tables (ListObjects)

Excel Tables (created via `Insert > Table` or `Ctrl+T`) are a powerful feature for managing data. In VBA, these tables are called `ListObject` objects. Working with ListObjects is highly recommended over using standard ranges because the code is more readable, reliable, and easier to maintain.

## Key Advantages of ListObjects

-   **Structured Referencing:** You can refer to parts of the table by name (e.g., `ListColumns("Sales")`) instead of using cell addresses like `C:C`.
-   **Dynamic Sizing:** The table automatically expands when you add new data, and your VBA code can easily reference the entire data range without needing to find the last row.
-   **Clarity:** Code written with ListObjects is self-documenting and much easier to understand.

## Referencing a ListObject

First, you need to get a reference to the table.

```vba
Sub GetTableReference()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim myTable As ListObject
    ' Reference the table by its name. You can find/set the name
    ' in the "Table Design" tab in Excel.
    Set myTable = ws.ListObjects("Table1")
    
    MsgBox "The table is located at: " & myTable.Range.Address
End Sub
```

## Common ListObject Properties

Once you have a `ListObject` variable, you can access its different parts:

-   `.Range`: The entire table range, including headers and totals row.
-   `.HeaderRowRange`: The range containing the table headers.
-   `.DataBodyRange`: The range containing only the data (no headers or totals).
-   `.ListColumns`: The collection of all columns in the table.
-   `.ListRows`: The collection of all rows of data in the table.

## Example: Working with Table Data

Let's assume you have a table named `SalesTable` with columns `[Product]`, `[Region]`, and `[Sales]`.

```vba
Sub ProcessSalesTable()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim salesTable As ListObject
    Set salesTable = ws.ListObjects("SalesTable")
    
    ' --- 1. Add a new row of data --- 
    Dim newRow As ListRow
    Set newRow = salesTable.ListRows.Add
    
    ' Add data to the new row using an array
    ' The order must match the column order in the table
    newRow.Range.Value = Array("Widget", "North", 500)
    
    ' --- 2. Loop through a specific column --- 
    Dim salesColumn As Range
    Set salesColumn = salesTable.ListColumns("Sales").DataBodyRange
    
    Dim cell As Range
    Dim totalSales As Double
    totalSales = 0
    
    For Each cell In salesColumn.Cells
        totalSales = totalSales + cell.Value
    Next cell
    
    MsgBox "Total Sales: " & Format(totalSales, "$#,##0.00")
    
    ' --- 3. Clear all data from the table --- 
    ' This deletes all rows but keeps the table structure and headers
    If Not salesTable.DataBodyRange Is Nothing Then
        salesTable.DataBodyRange.Delete
    End If
    
End Sub
```
