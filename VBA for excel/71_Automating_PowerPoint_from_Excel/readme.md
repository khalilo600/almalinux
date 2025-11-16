# 71: Automating PowerPoint from Excel

Just as you can automate Word and Outlook, you can also control PowerPoint from Excel. This is extremely useful for creating presentations automatically from data and charts in your spreadsheets.

We will use **Late Binding** to ensure the code is portable.

## The Process

1.  Get or create an instance of the PowerPoint application.
2.  Create a new presentation.
3.  Add slides to the presentation.
4.  Add content (like titles, text, or Excel charts) to the slides.
5.  Save the presentation.

## Example: Create a Presentation with a Chart

This example will take a chart from an Excel sheet and paste it into a new PowerPoint presentation.

### 1. Setup in Excel

-   Make sure you have a worksheet named "Report" that contains a chart named "SalesChart".

### 2. VBA Code

```vba
Sub CreatePowerPointPresentation()
    Dim ppApp As Object
    Dim ppPres As Object
    Dim ppSlide As Object
    Dim excelChart As ChartObject
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Get PowerPoint Application ---
    On Error Resume Next
    Set ppApp = GetObject(, "PowerPoint.Application")
    If Err.Number <> 0 Then
        Set ppApp = CreateObject("PowerPoint.Application")
    End If
    On Error GoTo ErrorHandler
    
    ppApp.Visible = True
    
    ' --- 2. Create Presentation and Add Slides ---
    Set ppPres = ppApp.Presentations.Add
    
    ' Add a title slide (ppLayoutTitle = 1)
    Set ppSlide = ppPres.Slides.Add(1, 1)
    ppSlide.Shapes.Title.TextFrame.TextRange.Text = "Quarterly Sales Report"
    ppSlide.Shapes(2).TextFrame.TextRange.Text = "Generated on " & Now()
    
    ' Add a second slide for the chart (ppLayoutTitleOnly = 11)
    Set ppSlide = ppPres.Slides.Add(2, 11)
    ppSlide.Shapes.Title.TextFrame.TextRange.Text = "Sales Performance Chart"
    
    ' --- 3. Copy Chart from Excel to PowerPoint ---
    ' Get the chart from the Excel sheet
    Set excelChart = ThisWorkbook.Sheets("Report").ChartObjects("SalesChart")
    
    ' Copy the chart as a picture
    excelChart.Copy
    
    ' Paste the chart onto the second slide
    ' Pasting as a picture is reliable. You can also paste as a linked object.
    ppSlide.Shapes.Paste.Select
    
    ' Position the pasted chart
    With ppApp.ActiveWindow.Selection.ShapeRange
        .Left = 50
        .Top = 150
        .Width = 600
    End With
    
    ' --- 4. Save and Clean Up ---
    Dim presPath As String
    presPath = ThisWorkbook.Path & "\Sales Presentation.pptx"
    
    ppPres.SaveAs presPath
    ' ppPres.Close
    ' ppApp.Quit
    
    MsgBox "Presentation created successfully!"
    
    Set ppSlide = Nothing
    Set ppPres = Nothing
    Set ppApp = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    ' Clean up objects
    Set ppSlide = Nothing
    Set ppPres = Nothing
    Set ppApp = Nothing
End Sub
```

### Explanation

1.  **Get PowerPoint:** We use the standard `GetObject`/`CreateObject` pattern to get an instance of PowerPoint.
2.  **Add Slides:** We use `ppPres.Slides.Add(Index, Layout)`. The `Layout` argument uses PowerPoint constants (e.g., `ppLayoutTitle = 1`). Since we are using late binding, we use the numeric values.
3.  **Add Content:** For simple text shapes like titles, we can assign text directly. For complex objects like charts, the most reliable method is to copy from Excel (`excelChart.Copy`) and paste into PowerPoint (`ppSlide.Shapes.Paste`).
4.  **Positioning:** After pasting, the new shape is selected. We can then use `ppApp.ActiveWindow.Selection.ShapeRange` to access it and change its `Left`, `Top`, and `Width` properties.
5.  **Save:** We save the presentation using `.SaveAs`.
