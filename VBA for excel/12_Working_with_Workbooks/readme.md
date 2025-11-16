# 12: Working with Workbooks

VBA allows you to fully control Excel workbook files. You can open existing workbooks, create new ones, save them, and close them, all through code.

## Key Workbook Objects

-   `Workbooks`: The collection of all currently open workbook objects.
-   `ActiveWorkbook`: The workbook that is currently active or has focus.
-   `ThisWorkbook`: The workbook where the VBA code is currently running. This is the most reliable object to use when referring to the file containing your macro.

## Creating a New Workbook

Use the `Workbooks.Add` method. This creates a new workbook and makes it the active one.

```vba
Sub CreateNewWorkbook()
    Dim newWb As Workbook
    
    ' Add a new workbook and assign it to a variable
    Set newWb = Workbooks.Add
    
    ' The new workbook is now active. We can work with it.
    newWb.Sheets(1).Range("A1").Value = "This is a new workbook."
End Sub
```

## Opening an Existing Workbook

Use the `Workbooks.Open` method. You must provide the full file path.

```vba
Sub OpenExistingWorkbook()
    Dim wb As Workbook
    Dim filePath As String
    
    ' IMPORTANT: Change this to a valid file path on your computer
    filePath = "C:\Users\YourUser\Documents\MyReport.xlsx"
    
    On Error Resume Next ' In case the file doesn't exist
    Set wb = Workbooks.Open(filePath)
    On Error GoTo 0 ' Reset error handling
    
    If wb Is Nothing Then
        MsgBox "The file could not be opened. Please check the path."
    Else
        MsgBox wb.Name & " was opened successfully."
    End If
End Sub
```

## Saving a Workbook

-   `.Save`: Saves the workbook to its current location and name. If it's a new workbook, it will open the "Save As" dialog.
-   `.SaveAs`: Saves the workbook to a new file name or location.

```vba
Sub SaveWorkbooks()
    ' Example 1: Save the workbook containing this code
    ThisWorkbook.Save
    MsgBox ThisWorkbook.Name & " has been saved."
    
    ' Example 2: Save a new workbook with a specific name
    Dim newWb As Workbook
    Set newWb = Workbooks.Add
    
    ' Save it to the same folder as the macro workbook
    Dim newPath As String
    newPath = ThisWorkbook.Path & "\MyNewReport.xlsx"
    
    newWb.SaveAs Filename:=newPath
End Sub
```

## Closing a Workbook

Use the `.Close` method. You can specify whether to save changes.

```vba
Sub CloseWorkbook()
    Dim wbToClose As Workbook
    
    ' Let's assume "MyReport.xlsx" is open
    On Error Resume Next
    Set wbToClose = Workbooks("MyReport.xlsx")
    On Error GoTo 0
    
    If wbToClose Is Nothing Then
        MsgBox "Workbook not found."
    Else
        ' Close the workbook without saving changes
        wbToClose.Close SaveChanges:=False
        
        ' To close AND save changes:
        ' wbToClose.Close SaveChanges:=True
    End If
End Sub
```
