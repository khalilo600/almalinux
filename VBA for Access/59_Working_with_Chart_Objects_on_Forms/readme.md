# 59: Working with Chart Objects on Forms

Access has a modern chart control that allows you to create a wide variety of charts (bar, line, pie, etc.) directly on your forms and reports. These charts are data-bound and can be manipulated with VBA.

## Creating a Chart

1.  Open a form in Design View.
2.  On the `Design` tab, in the `Controls` group, find the **`Chart`** control and click it.
3.  Draw a rectangle on your form where you want the chart to be.
4.  The Chart Wizard will start.
    -   Choose the table or query that contains the data for your chart.
    -   Select the fields for the **Axis** (category) and the **Values** (the numbers to be charted).
    -   Choose the chart type.
    -   Give the chart a name.
5.  Finish the wizard. You will now have a chart control on your form. Give it a name in the Property Sheet, e.g., `chtSales`.

## Key Chart Properties

-   **`Row Source`**: This is the most important property. It's the table or SQL query that provides the data for the chart.
-   **`Chart Type`**: Can be changed to one of the many `AcChartType` constants (e.g., `acChartLine`, `acChartColumnClustered`).
-   **`Chart Title`**: The text for the chart's main title.
-   **`Has Legend`**: A boolean to show or hide the legend.

## Manipulating a Chart with VBA

You can change the chart's appearance and data source dynamically using VBA.

### Example 1: Changing the Chart Type

Let's say you have an option group on your form that lets the user switch between a bar chart and a line chart.

```vba
' In a form's code module

Private Sub optChartType_AfterUpdate()
    Select Case Me.optChartType.Value
        Case 1 ' Bar Chart
            Me.chtSales.ChartType = acChartColumnClustered
        Case 2 ' Line Chart
            Me.chtSales.ChartType = acChartLine
    End Select
End Sub
```

### Example 2: Filtering the Chart's Data

This is the most powerful use case. You can dynamically change the `Row Source` of the chart to filter the data it displays.

Let's say you have a combo box `cboYear` where the user can select a year.

```vba
' In a form's code module

Private Sub cboYear_AfterUpdate()
    Dim strSQL As String
    
    ' Check if a year was selected
    If IsNull(Me.cboYear.Value) Then
        ' If not, set the RowSource to show all data
        strSQL = "SELECT Month, TotalSales FROM qryMonthlySales;"
    Else
        ' If yes, build a SQL string to filter for that year
        strSQL = "SELECT Month, TotalSales FROM qryMonthlySales " & _
                 "WHERE Year(SaleDate) = " & Me.cboYear.Value & ";"
    End If
    
    Debug.Print "New Chart RowSource: " & strSQL
    
    ' Assign the new SQL to the chart's RowSource property
    Me.chtSales.RowSource = strSQL
    
    ' You don't need to call .Requery on a chart. Changing the RowSource is enough.
End Sub
```

### Accessing the Chart Object Model

For more advanced formatting (like changing the color of a specific series or modifying axis properties), you need to get to the underlying chart object model, which is similar to Excel's.

```vba
Sub AdvancedChartFormatting()
    Dim ch As Chart
    
    ' Get the Chart object from the control
    Set ch = Me.chtSales.Object
    
    ' Now you can access more detailed properties
    ch.Axes(xlCategory).HasTitle = True
    ch.Axes(xlCategory).AxisTitle.Text = "Month"
    
    ch.SeriesCollection(1).Interior.Color = RGB(0, 128, 255)
    
    Set ch = Nothing
End Sub
```
This gives you fine-grained control over every aspect of the chart's appearance, allowing you to create fully dynamic and interactive data visualizations on your Access forms.
