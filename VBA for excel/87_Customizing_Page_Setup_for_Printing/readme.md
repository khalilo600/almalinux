# 87: Customizing Page Setup for Printing

You can use VBA to control all the settings related to printing a worksheet, such as orientation, margins, headers/footers, and print area. This is managed through the `PageSetup` object of a worksheet.

Automating these settings is perfect for generating standardized reports that are ready to be printed or saved as a PDF.

## The `PageSetup` Object

Each worksheet has a `PageSetup` object. It's best to work with it inside a `With` block.

```vba
With ThisWorkbook.Sheets("Sheet1").PageSetup
    .Orientation = xlLandscape
    .Zoom = False
    .FitToPagesWide = 1
    .FitToPagesTall = 1
    ' etc...
End With
```

## Example: Formatting a Report for Printing

This code will take a worksheet named "Report" and configure it to be printed neatly on a single page.

```vba
Sub FormatReportForPrinting()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Report")
    
    ' It's good practice to clear any old print areas
    ws.PageSetup.PrintArea = ""
    
    ' Set the print area to be the used range of the sheet
    ws.PageSetup.PrintArea = ws.UsedRange.Address
    
    With ws.PageSetup
        ' --- Page Layout ---
        .Orientation = xlLandscape ' xlPortrait or xlLandscape
        .Zoom = False ' Ensure Zoom is off before using FitToPages
        .FitToPagesWide = 1 ' Fit to 1 page wide
        .FitToPagesTall = 1 ' Fit to 1 page tall
        
        ' --- Margins (in points; 72 points = 1 inch) ---
        .LeftMargin = Application.InchesToPoints(0.5)
        .RightMargin = Application.InchesToPoints(0.5)
        .TopMargin = Application.InchesToPoints(0.75)
        .BottomMargin = Application.InchesToPoints(0.75)
        .HeaderMargin = Application.InchesToPoints(0.3)
        .FooterMargin = Application.InchesToPoints(0.3)
        
        ' --- Header & Footer ---
        ' Special codes:
        ' &L, &C, &R = Left, Center, Right section
        ' &D = Current Date
        ' &T = Current Time
        ' &F = File Name
        ' &P = Page Number
        ' &N = Total Pages
        .LeftHeader = "&F"
        .CenterHeader = "Confidential Sales Report"
        .RightHeader = "&D"
        
        .LeftFooter = "My Company"
        .CenterFooter = ""
        .RightFooter = "Page &P of &N"
        
        ' --- Other Settings ---
        .PrintHeadings = False ' Don't print row/column headings (A, B, C... 1, 2, 3...)
        .PrintGridlines = True ' Print the cell gridlines
        .CenterHorizontally = True
        .CenterVertically = False
        
        ' Set rows 1 and 2 to repeat at the top of each page
        .PrintTitleRows = "$1:$2"
    End With
    
    MsgBox "Page setup for the 'Report' sheet has been configured."
    
    ' Optional: Show the print preview
    ws.PrintPreview
End Sub
```

### Key Properties Explained

-   **`PrintArea`**: A string representing the range to be printed (e.g., `"A1:G50"`). Setting it to the `.UsedRange.Address` is a common way to capture all your data.
-   **`Orientation`**: `xlLandscape` or `xlPortrait`.
-   **`FitToPagesWide` / `FitToPagesTall`**: Use these to scale the printout to fit on a specific number of pages. You must set `.Zoom = False` first.
-   **Margins:** It's best to use the `Application.InchesToPoints` or `Application.CentimetersToPoints` conversion functions to set margins accurately.
-   **Headers/Footers:** These have `Left`, `Center`, and `Right` sections. You use special codes prefixed with `&` to insert dynamic information like page numbers and dates.
-   **`PrintTitleRows` / `PrintTitleColumns`**: Extremely useful for multi-page reports. This repeats the specified rows or columns at the top/left of every printed page.
