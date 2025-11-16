# 16: Finding the Last Row or Column

A very common task in VBA is to find the last used row or column on a worksheet. This is essential for working with dynamic data that grows or shrinks over time. You need to know where the data ends so you can add new data after it, or define a range that covers all of it.

**Warning:** Manually checking `Range("A1").CurrentRegion` or using `UsedRange` can be unreliable, as they can be affected by formatting and stray cells.

The most robust method is to start from the very edge of the worksheet and move inwards.

## Finding the Last Used Row

The best practice is to start at the very last cell in a column (e.g., row 1,048,576 in column A) and then use `End(xlUp)` to "zap" up to the first cell that contains data.

### Syntax
`lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row`

-   `ws.Rows.Count`: This gets the total number of rows in the worksheet (e.g., 1,048,576 for `.xlsx` files). This ensures your code works on any version of Excel.
-   `ws.Cells(ws.Rows.Count, "A")`: This references the very last cell in column A.
-   `.End(xlUp)`: This is like selecting that cell and pressing `Ctrl + Up Arrow` on your keyboard. It moves to the first non-empty cell it finds.
-   `.Row`: This returns the row number of that cell.

### Example
```vba
Sub FindLastRow()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim lastRow As Long
    
    ' Find the last row in column A that has data
    lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
    
    MsgBox "The last used row in column A is: " & lastRow
    
    ' Now you can use this to define a dynamic range
    Dim myDataRange As Range
    Set myDataRange = ws.Range("A1:C" & lastRow)
    
    ' Select the range to show it works
    myDataRange.Select
End Sub
```

## Finding the Last Used Column

The logic is the same, but you work with columns instead of rows. You start at the far-right column in a specific row (e.g., row 1) and use `End(xlToLeft)`.

### Syntax
`lastCol = ws.Cells(1, ws.Columns.Count).End(xlToLeft).Column`

-   `ws.Columns.Count`: Gets the total number of columns (e.g., 16,384 for `.xlsx`).
-   `ws.Cells(1, ws.Columns.Count)`: References the very last cell in row 1.
-   `.End(xlToLeft)`: Simulates pressing `Ctrl + Left Arrow`.
-   `.Column`: Returns the column number.

### Example
```vba
Sub FindLastColumn()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim lastCol As Long
    
    ' Find the last column in row 1 that has data
    lastCol = ws.Cells(1, ws.Columns.Count).End(xlToLeft).Column
    
    MsgBox "The last used column in row 1 is: " & lastCol
End Sub
```
