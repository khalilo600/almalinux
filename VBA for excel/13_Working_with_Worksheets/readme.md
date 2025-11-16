# 13: Working with Worksheets

Just as you can control workbooks, you can also control the worksheets within them. You can add, delete, rename, move, and copy sheets as needed.

## Key Worksheet Objects

-   `Worksheets`: The collection of all worksheets in a workbook.
-   `Sheets`: The collection of *all* sheet types (worksheets and chart sheets).
-   `ActiveSheet`: The sheet that is currently visible.

## Referencing a Worksheet

You can reference a worksheet in several ways:

```vba
' By its name (the tab name)
Worksheets("Sheet1")

' By its index number (the position from the left)
Worksheets(1)

' By its Code Name (visible in the VBE Project Explorer)
' If Sheet1 has a code name of Sheet1, you can use it directly.
' This is the most robust method as it doesn't break if the user renames the tab.
Sheet1.Range("A1").Value = "Using Code Name"
```

## Adding a New Worksheet

Use the `Worksheets.Add` method. You can specify where to add it.

```vba
Sub AddNewSheet()
    Dim ws As Worksheet
    
    ' Add a new sheet. It becomes the active sheet.
    Set ws = Worksheets.Add
    
    ' Name the new sheet
    ws.Name = "MyNewSheet"
    
    ' You can also specify its position
    ' Adds a sheet AFTER the last sheet
    Worksheets.Add After:=Worksheets(Worksheets.Count)
    
    ' Adds a sheet BEFORE the first sheet
    Worksheets.Add Before:=Worksheets(1)
End Sub
```

## Deleting a Worksheet

Use the `.Delete` method. Be careful, as this cannot be undone!

```vba
Sub DeleteSheet()
    ' To prevent the "Are you sure?" confirmation prompt:
    Application.DisplayAlerts = False
    
    ' Delete the sheet named "MyNewSheet"
    On Error Resume Next ' In case the sheet doesn't exist
    Worksheets("MyNewSheet").Delete
    On Error GoTo 0
    
    Application.DisplayAlerts = True
End Sub
```

## Renaming, Moving, and Copying

-   `.Name`: Change the name of the worksheet.
-   `.Move`: Moves the sheet to a different position.
-   `.Copy`: Creates a copy of the sheet.

```vba
Sub SheetActions()
    Dim ws As Worksheet
    Set ws = Worksheets("Sheet1")
    
    ' --- RENAME ---
    ws.Name = "ReportData"
    
    ' --- MOVE ---
    ' Move the "ReportData" sheet to be the last sheet
    ws.Move After:=Worksheets(Worksheets.Count)
    
    ' --- COPY ---
    ' Create a copy of the "ReportData" sheet before the first sheet
    ws.Copy Before:=Worksheets(1)
    
    ' The newly copied sheet is now the active one.
    ActiveSheet.Name = "ReportData_Copy"
End Sub
```
