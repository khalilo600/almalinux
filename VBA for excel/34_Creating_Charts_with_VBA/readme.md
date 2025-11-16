# 34: Creating Charts with VBA

In addition to manipulating existing charts, you can create brand new charts from scratch using VBA. This is ideal for generating reports automatically.

The modern method for creating charts is using the `Shapes.AddChart2` method.

## `Shapes.AddChart2` Method

This method adds a new chart to a worksheet. It is preferred over the older `Charts.Add` method because it gives you more control over the chart's initial properties.

### Syntax

`Set chartObject = ws.Shapes.AddChart2(Style, XlChartType, Left, Top, Width, Height, NewLayout)`

-   `Style`: A number from 201 to 248 that specifies the chart style.
-   `XlChartType`: A constant specifying the chart type (e.g., `xlColumnClustered`, `xlLine`, `xlPie`).
-   `Left`, `Top`, `Width`, `Height`: The position and dimensions of the chart on the worksheet.
-   `NewLayout`: Optional. Specifies if it uses the new dynamic layout engine.

## Example: Create a Column Chart

Let's assume you have the following data in `Sheet1`:

|   | A          | B     |
|---|------------|-------|
| 1 | **Month**  | **Sales** |
| 2 | January    | 1200  |
| 3 | February   | 1500  |
| 4 | March      | 1800  |
| 5 | April      | 1600  |

This code will create a new column chart based on this data.

```vba
Sub CreateColumnChart()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim dataRange As Range
    Dim chartObj As ChartObject
    Dim myChart As Chart
    
    ' 1. Define the data for the chart
    Set dataRange = ws.Range("A1:B5")
    
    ' 2. Create the chart object on the worksheet
    Set chartObj = ws.Shapes.AddChart2( _
        Style:=-1,                 ' Use the default style
        XlChartType:=xlColumnClustered, _
        Left:=150,                 ' Position from the left edge of the window
        Top:=75,                   ' Position from the top edge
        Width:=350,                ' Width of the chart
        Height:=250)               ' Height of the chart
    
    ' 3. Get the chart itself from the chart object container
    Set myChart = chartObj.Chart
    
    ' 4. Set the data source and configure the chart
    With myChart
        ' Set the source data
        .SetSourceData Source:=dataRange
        
        ' Add and format the title
        .HasTitle = True
        .ChartTitle.Text = "Monthly Sales"
        
        ' Remove the legend
        .HasLegend = False
        
        ' Format the value axis (Y-axis)
        With .Axes(xlValue) ' xlValue = 2
            .HasTitle = True
            .AxisTitle.Text = "Sales ($)"
            .TickLabels.NumberFormat = "$#,##0"
        End With
    End With
    
    MsgBox "A new column chart has been created."
End Sub
```

### Key Steps Explained

1.  **Define Data:** First, identify and set the `Range` object that contains the data for your chart, including headers.
2.  **Add Chart Shape:** Use `Shapes.AddChart2` to create the chart container on the worksheet. You specify its type, position, and size here. It's created as a blank chart initially.
3.  **Get Chart Object:** The `AddChart2` method returns the `ChartObject` (the container). You need to get the actual `Chart` from its `.Chart` property.
4.  **Configure:** This is where you do the important work:
    -   `.SetSourceData`: This is the most critical step. It tells the blank chart which data to display.
    -   From here, you can modify the title, legend, axes, and other elements just as you would with an existing chart.
