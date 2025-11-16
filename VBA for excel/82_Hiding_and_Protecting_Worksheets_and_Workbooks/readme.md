# 82: Hiding and Protecting Worksheets and Workbooks

Protecting your work is crucial, especially when distributing a file to other users. You can prevent users from changing the structure of your workbook, modifying specific worksheets, or viewing your formulas.

## Protecting a Worksheet

Worksheet protection prevents users from changing cells, formatting, and other elements on a sheet.

By default, all cells are **Locked**. This property has no effect until you protect the worksheet. You can unlock specific cells (e.g., input cells) that you want the user to be able to edit.

### Code to Protect a Sheet

```vba
Sub ProtectSheet()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    ' --- Step 1: Unlock any cells the user should be able to edit ---
    ws.Range("B2:B10").Locked = False
    
    ' --- Step 2: Protect the sheet ---
    ' The password is "myPassword"
    ws.Protect Password:="myPassword", _
               DrawingObjects:=True, _
               Contents:=True, _
               Scenarios:=True, _
               AllowFormattingCells:=False, _
               AllowFiltering:=True ' Allow users to use AutoFilter
               
    MsgBox "'Sheet1' has been protected. Users can only edit B2:B10."
End Sub

Sub UnprotectSheet()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    ws.Unprotect Password:="myPassword"
    
    MsgBox "'Sheet1' has been unprotected."
End Sub
```

-   **`.Protect`**: This method has many optional boolean arguments that let you specify exactly what the user is allowed to do on the protected sheet.
-   **`.Unprotect`**: Removes protection. You must provide the password if one was used.

## Protecting a Workbook

Workbook protection has two main aspects: `Structure` and `Windows`.

-   **Structure Protection:** Prevents users from adding, deleting, moving, hiding, or renaming worksheets.
-   **Windows Protection:** Prevents users from moving, resizing, or closing the workbook window.

### Code to Protect a Workbook

```vba
Sub ProtectBook()
    ' Protects the structure of the workbook, so sheets cannot be moved/deleted etc.
    ThisWorkbook.Protect Password:="wbPass", Structure:=True, Windows:=False
    
    MsgBox "The workbook structure is now protected."
End Sub

Sub UnprotectBook()
    ThisWorkbook.Unprotect Password:="wbPass"
    
    MsgBox "The workbook structure is now unprotected."
End Sub
```

## Hiding a Worksheet

You can hide a worksheet so the user cannot see its tab.

```vba
Sub HideSheet()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet2")
    
    ' Hide the worksheet
    ws.Visible = xlSheetHidden
    
    MsgBox "'Sheet2' is now hidden. A user can unhide it manually."
End Sub

Sub UnhideSheet()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet2")
    
    ws.Visible = xlSheetVisible
End Sub
```

-   `xlSheetHidden`: The sheet is hidden, but a user can unhide it by right-clicking a tab and selecting "Unhide...".

For a more secure way of hiding sheets, see the next topic on **Very Hidden** worksheets.
