# 85: Dynamic Named Ranges

A standard named range refers to a fixed address (e.g., `A1:A10`). If you add data in row 11, the named range will not automatically update to include it.

A **Dynamic Named Range** solves this problem. It uses a formula (typically with `OFFSET` and `COUNTA`) that automatically expands or contracts to fit the size of your data.

This is extremely powerful for making charts, PivotTables, and formulas that automatically update as new data is added.

## The `OFFSET` and `COUNTA` Formula

The most common formula for a dynamic range for a single column of data is:

`=OFFSET(Sheet1!$A$1, 0, 0, COUNTA(Sheet1!$A:$A), 1)`

Let's break this down:
-   **`OFFSET(reference, rows, cols, height, width)`**: This function returns a range that is offset from a starting cell.
-   `Sheet1!$A$1`: This is the starting point of our data (the header cell).
-   `0, 0`: We don't want to offset any rows or columns from the start.
-   **`height`**: This is the key part. `COUNTA(Sheet1!$A:$A)` counts all the non-blank cells in column A. This gives us the total number of rows of data.
-   **`width`**: We want our range to be 1 column wide.

So, the formula returns a range that starts at A1 and is exactly as tall as the number of entries in column A.

## Creating a Dynamic Named Range with VBA

You create a dynamic named range in the same way as a static one, but you provide the `OFFSET` formula as the `RefersTo` argument.

```vba
Sub CreateDynamicNamedRange()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim rangeName As String
    rangeName = "DynamicSales"
    
    Dim formulaString As String
    
    ' Construct the formula string. Note the use of single quotes around the sheet name.
    formulaString = "=OFFSET('" & ws.Name & "'!$A$1, 0, 0, COUNTA('" & ws.Name & "'!$A:$A), 1)"
    
    ' Add the name with the dynamic formula
    On Error Resume Next
    ThisWorkbook.Names.Add Name:=rangeName, RefersTo:=formulaString
    If Err.Number <> 0 Then
        ThisWorkbook.Names(rangeName).RefersTo = formulaString
    End If
    On Error GoTo 0
    
    MsgBox "The dynamic named range '" & rangeName & "' has been created."
End Sub
```

## Using the Dynamic Named Range

Once created, you can use this named range anywhere.

```vba
Sub TestDynamicRange()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    ' Clear old data and add some new data
    ws.Columns("A").Clear
    ws.Range("A1").Value = "Sales"
    ws.Range("A2:A5").Value = Application.Transpose(Array(100, 200, 150, 175))
    
    ' Select the range to prove it works
    Application.Goto ThisWorkbook.Range("DynamicSales")
    MsgBox "The range currently covers " & ThisWorkbook.Range("DynamicSales").Rows.Count & " rows."
    
    ' Now add more data
    ws.Range("A6:A7").Value = Application.Transpose(Array(300, 250))
    
    ' Select the range again - it will have expanded automatically
    Application.Goto ThisWorkbook.Range("DynamicSales")
    MsgBox "After adding data, the range now covers " & ThisWorkbook.Range("DynamicSales").Rows.Count & " rows."
End Sub
```

This technique is fundamental for building robust and automated reports in Excel. You can set a chart's source data to `"=MyWorkbook.xlsx!DynamicSales"`, and the chart will automatically update whenever you add or remove data from that column, without you ever needing to touch the chart's settings again.
