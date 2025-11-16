# 88: Saving as PDF

Excel has a built-in capability to export and save worksheets or entire workbooks as a PDF (Portable Document Format) file. You can control this process with VBA to automate the creation of PDF reports.

## The `ExportAsFixedFormat` Method

This method is available on the `Worksheet` and `Workbook` objects.

**Syntax:**
`object.ExportAsFixedFormat(Type, Filename, [Quality], [IncludeDocProperties], [IgnorePrintAreas], [From], [To], [OpenAfterPublish])`

-   **`Type`**: The format to export to. For PDF, this is always `xlTypePDF`.
-   **`Filename`**: The full path and file name for the output PDF file.
-   **`Quality`**: `xlQualityStandard` or `xlQualityMinimum`.
-   **`IncludeDocProperties`**: If `True`, includes the workbook's document properties in the PDF.
-   **`IgnorePrintAreas`**: If `True`, it ignores any print areas you have set and exports the entire worksheet. If `False` (the default), it will only export the defined print area.
-   **`From`, `To`**: The start and end page numbers to export.
-   **`OpenAfterPublish`**: If `True`, it will automatically open the PDF file in the default viewer after it is created.

## Example 1: Saving an Entire Workbook as a PDF

This code will save every worksheet in the current workbook into a single PDF file.

```vba
Sub SaveWorkbookAsPDF()
    Dim wb As Workbook
    Set wb = ThisWorkbook
    
    Dim pdfPath As String
    pdfPath = wb.Path & "\Full Workbook Report.pdf"
    
    On Error GoTo ErrorHandler
    
    wb.ExportAsFixedFormat Type:=xlTypePDF, _
                             Filename:=pdfPath, _
                             Quality:=xlQualityStandard, _
                             IncludeDocProperties:=True, _
                             IgnorePrintAreas:=False, _
                             OpenAfterPublish:=True
                             
    MsgBox "Workbook successfully saved as a PDF.", vbInformation
    Exit Sub

ErrorHandler:
    MsgBox "Could not save the PDF." & vbCrLf & "It may be open in another application.", vbCritical
End Sub
```

## Example 2: Saving a Specific Worksheet as a PDF

This is more common. You often want to export just a single, formatted report sheet.

```vba
Sub SaveSheetAsPDF()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Report") ' The sheet we want to save
    
    Dim pdfPath As String
    pdfPath = ThisWorkbook.Path & "\Single Sheet Report.pdf"
    
    ' It's a good idea to set the page setup before exporting
    ' (See topic on Page Setup)
    With ws.PageSetup
        .Orientation = xlLandscape
        .FitToPagesWide = 1
        .FitToPagesTall = 1
    End With
    
    ws.ExportAsFixedFormat Type:=xlTypePDF, _
                             Filename:=pdfPath, _
                             OpenAfterPublish:=True
                             
    MsgBox "The 'Report' worksheet has been saved as a PDF."
End Sub
```

## Example 3: Saving a Specific Range as a PDF

If you want to save just a small range of cells, you can select it and then export the selection.

```vba
Sub SaveRangeAsPDF()
    Dim targetRange As Range
    Set targetRange = ThisWorkbook.Sheets("Sheet1").Range("A1:D10")
    
    Dim pdfPath As String
    pdfPath = ThisWorkbook.Path & "\Range Report.pdf"
    
    ' The ExportAsFixedFormat method is on the Range object too,
    ' but it's often easier to use the worksheet method on the selection.
    
    targetRange.ExportAsFixedFormat Type:=xlTypePDF, _
                                    Filename:=pdfPath, _
                                    OpenAfterPublish:=True
End Sub
```

Automating PDF creation is a powerful way to standardize and distribute reports from your Excel applications.
