# 09: Worksheet and Workbook Events

Event-driven programming allows you to run VBA code automatically in response to specific user actions, like changing a cell, opening a workbook, or activating a sheet.

## Where to Put Event Code

Event code is **not** placed in a standard module.
-   **Worksheet Events** go into the code module for that specific worksheet. In the Project Explorer, double-click the sheet (e.g., `Sheet1 (Sheet1)`).
-   **Workbook Events** go into the code module for `ThisWorkbook`.

Once you are in the correct code window, use the two dropdowns at the top:
1.  Select `Worksheet` or `Workbook` from the left dropdown.
2.  Select the specific event (e.g., `Change`, `SelectionChange`, `Open`) from the right dropdown. This will insert the procedure template for you.

## Common Worksheet Events

-   `Worksheet_Change(ByVal Target As Range)`: Runs whenever a cell's **value** is changed by the user or by VBA. The `Target` argument is the range that was changed.
-   `Worksheet_SelectionChange(ByVal Target As Range)`: Runs whenever the user selects a different cell.

### Example: `Worksheet_Change`

This code automatically adds a timestamp in column B whenever a value is entered or changed in column A.

```vba
' This code MUST be in a worksheet's code module (e.g., Sheet1)

Private Sub Worksheet_Change(ByVal Target As Range)
    ' Check if the change happened in column A (column 1)
    If Not Intersect(Target, Me.Columns(1)) Is Nothing Then
        ' Prevent an endless loop from our own change
        Application.EnableEvents = False

        ' Put the current date and time in the adjacent cell in column B
        Me.Cells(Target.Row, 2).Value = Now()

        ' Re-enable events
        Application.EnableEvents = True
    End If
End Sub
```

## Common Workbook Events

-   `Workbook_Open()`: Runs when the workbook is opened. Perfect for setting things up, like showing a welcome message or a specific sheet.
-   `Workbook_BeforeClose(Cancel As Boolean)`: Runs just before the workbook closes. Useful for cleanup or asking the user to save.
-   `Workbook_SheetChange(ByVal Sh As Object, ByVal Target As Range)`: Runs when any cell on any sheet is changed.

### Example: `Workbook_Open`

This code displays a welcome message when the workbook is opened.

```vba
' This code MUST be in the ThisWorkbook code module

Private Sub Workbook_Open()
    MsgBox "Welcome to the workbook!", vbInformation, "Welcome"
End Sub
```
