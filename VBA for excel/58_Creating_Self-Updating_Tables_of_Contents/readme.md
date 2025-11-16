# 58: Creating a Self-Updating Table of Contents

A useful utility for large workbooks is a macro that generates a hyperlinked Table of Contents (TOC) of all the worksheets.

This example will:
1.  Create a new worksheet named "TOC".
2.  Loop through all visible worksheets in the workbook.
3.  Write the name of each worksheet to a cell in the TOC sheet.
4.  Create a hyperlink from that cell to the corresponding worksheet.

## The Code

This code can be placed in a standard module.

```vba
Sub CreateTableOfContents()
    Dim tocSheet As Worksheet
    Dim ws As Worksheet
    Dim i As Long
    
    ' --- Turn off settings for performance ---
    Application.ScreenUpdating = False
    Application.EnableEvents = False
    
    ' --- 1. Prepare the TOC Worksheet --- 
    ' Delete the old TOC sheet if it exists
    Application.DisplayAlerts = False ' Suppress the "are you sure?" prompt
    On Error Resume Next
    ThisWorkbook.Sheets("TOC").Delete
    On Error GoTo 0
    Application.DisplayAlerts = True
    
    ' Add a new worksheet at the beginning
    Set tocSheet = ThisWorkbook.Worksheets.Add(Before:=ThisWorkbook.Worksheets(1))
    tocSheet.Name = "TOC"
    
    ' Add a title
    With tocSheet.Range("A1")
        .Value = "Table of Contents"
        .Font.Bold = True
        .Font.Size = 16
    End With
    
    i = 3 ' Start writing sheet names on row 3
    
    ' --- 2. Loop Through Worksheets and Create Links --- 
    For Each ws In ThisWorkbook.Worksheets
        ' Don't include the TOC sheet itself in the list
        If ws.Name <> tocSheet.Name Then
            ' Only include visible sheets
            If ws.Visible = xlSheetVisible Then
                ' Write the sheet name to column A
                tocSheet.Cells(i, 1).Value = ws.Name
                
                ' Add a hyperlink to that sheet
                tocSheet.Hyperlinks.Add Anchor:=tocSheet.Cells(i, 1), _
                                       Address:="", _
                                       SubAddress:="'" & ws.Name & "'!A1", _
                                       TextToDisplay:=ws.Name
                i = i + 1
            End If
        End If
    Next ws
    
    tocSheet.Columns("A").AutoFit
    
    ' --- Restore settings ---
    Application.ScreenUpdating = True
    Application.EnableEvents = True
    
    MsgBox "Table of Contents has been created/updated."
End Sub
```

### Explanation

1.  **Preparation:** The code first deletes any existing "TOC" sheet to ensure we start fresh. It then creates a new one at the beginning of the workbook and adds a title.
2.  **Looping:** It loops through every `Worksheet` in the `ThisWorkbook.Worksheets` collection.
3.  **Filtering:** It includes two `If` statements to make sure the TOC sheet doesn't list itself, and to exclude any hidden worksheets from the list.
4.  **`Hyperlinks.Add`:** This is the key method.
    -   `Anchor`: The cell where the hyperlink will be created.
    -   `Address`: Used for external links (like web pages or other files). We leave this blank (`""`) for internal links.
    -   `SubAddress`: This is used for internal links. The format `"'Sheet Name'!A1"` creates a link to cell A1 of the specified sheet. The single quotes are important for sheet names that contain spaces.
    -   `TextToDisplay`: The text that will be shown in the anchor cell.

This macro provides a simple yet powerful way to add navigation to a complex workbook. You can attach it to a button on your custom ribbon or Quick Access Toolbar for easy access.
