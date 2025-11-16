# 33: Automating Charts in Excel

You can use VBA to automate and manipulate existing charts on a worksheet. This allows you to dynamically change the data source, update titles, change formatting, and more, based on user input or other conditions.

## Referencing a Chart

A chart that sits on a worksheet is contained within a `ChartObject`. The `ChartObject` is a container that holds the actual `Chart`.

-   `ChartObject`: The shape/container on the sheet. You use it to control the chart's position, size, visibility, etc.
-   `Chart`: The actual chart itself. You use it to control the chart's data, titles, axes, series, etc.

### Example of Referencing

```vba
Sub ReferenceExistingChart()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim chartObj As ChartObject
    ' Reference the container by its name. You can find the name by
    ' selecting the chart and looking in the name box (left of formula bar).
    Set chartObj = ws.ChartObjects("Chart 1")
    
    Dim myChart As Chart
    ' Get the actual chart from the container
    Set myChart = chartObj.Chart
    
    ' Now you can work with the chart's properties
    MsgBox "The title of the chart is: " & myChart.ChartTitle.Text
End Sub
```

## Common Chart Automation Tasks

### 1. Changing the Chart Title

```vba
Sub ChangeChartTitle()
    Dim myChart As Chart
    Set myChart = ThisWorkbook.Sheets("Sheet1").ChartObjects("Chart 1").Chart
    
    With myChart
        .HasTitle = True ' Make sure the title is visible
        .ChartTitle.Text = "New Sales Report - " & Format(Date, "mmmm yyyy")
        .ChartTitle.Font.Bold = True
        .ChartTitle.Font.Size = 14
    End With
End Sub
```

### 2. Changing the Data Source

This is one of the most powerful features. You can make the chart point to a different range of data.

```vba
Sub ChangeChartDataSource()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    Dim myChart As Chart
    Set myChart = ws.ChartObjects("Chart 1").Chart
    
    Dim newDataRange As Range
    ' Assume we want to change the chart to show data from a different range
    Set newDataRange = ws.Range("D1:E10")
    
    ' Use SetSourceData to update the chart
    myChart.SetSourceData Source:=newDataRange
    
    MsgBox "Chart data source has been updated."
End Sub
```

### 3. Modifying a Chart Series

You can loop through the series in a chart to change their type, color, or other properties.

```vba
Sub ModifyChartSeries()
    Dim myChart As Chart
    Set myChart = ThisWorkbook.Sheets("Sheet1").ChartObjects("Chart 1").Chart
    
    ' Change the chart type for the entire chart
    ' xlColumnClustered = 51
    myChart.ChartType = 51
    
    ' Modify the first series in the chart
    With myChart.SeriesCollection(1)
        .Name = "2023 Sales"
        ' Change the chart type for just this series
        ' xlLine = 4
        .ChartType = 4
        .Format.Line.ForeColor.RGB = vbRed
    End With
End Sub
```
