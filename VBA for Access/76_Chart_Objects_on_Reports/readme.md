# 76: Chart Objects on Reports

Just as you can place charts on forms, you can also embed them in Access reports to create powerful data visualizations that are ready for printing or saving as a PDF.

Charts on reports can be particularly powerful when used in combination with the report's grouping and sorting features.

## Creating a Chart on a Report

The process is identical to creating a chart on a form:
1.  Open a report in Design View.
2.  From the `Design` tab, select the `Chart` control.
3.  Draw the chart on the report. The Chart Wizard will guide you through selecting the data source, fields, and chart type.

## Dynamic Charts in Reports

### Chart in a Group Header/Footer

A common and powerful technique is to place a chart in a **Group Header** or **Group Footer**. When you do this, the chart can be made to display data for **only the current group**.

**Example:** A sales report is grouped by `Country`. You want to show a pie chart in each `Country` group header that shows the breakdown of sales by `Salesperson` for that specific country.

**How to achieve this:**
1.  Create your main report and set it to group by `Country`.
2.  Place a chart control in the `Country` **Group Header** section.
3.  In the Chart Wizard, create the chart you want (e.g., a pie chart showing `SumOfSales` by `SalespersonID`). For the data source, use the same table as the main report, but do not filter it yet.
4.  The key is to link the chart's data to the current group. Select the chart, and in the Property Sheet, find the **`Link Child Fields`** and **`Link Master Fields`** properties (these may be hidden under the `Data` tab).
    -   Set `Link Master Fields` to `Country` (the grouping field from the main report).
    -   Set `Link Child Fields` to `Country` (the corresponding field in the chart's data source).

Now, when you run the report, Access will automatically filter the chart for each group. As it processes the "USA" group, it will pass "USA" to the chart, and the chart will re-query itself to show only USA data. When it moves to the "UK" group, the chart will update to show only UK data.

### Changing Chart Properties with VBA

You can use the `Format` event of a report section to dynamically change a chart's properties just before it is printed.

**Example:** Change the chart title to include the current group name.

```vba
' In the report's code module

' The GroupHeader0_Format event fires for each new group.
Private Sub GroupHeader0_Format(Cancel As Integer, FormatCount As Integer)
    Dim ch As Chart
    Dim currentCountry As String
    
    ' Get the Chart object from the control
    Set ch = Me.chtSalesByCategory.Object
    
    ' Get the current country name from the grouping field
    currentCountry = Me.Country.Value
    
    ' Set the chart's title dynamically
    ch.ChartTitle.Text = "Sales Breakdown for " & currentCountry
    
    Set ch = Nothing
End Sub
```

This code runs for each country group. It gets a reference to the chart object, reads the current country's name from the report's data, and then sets the chart's title accordingly. This results in a highly customized and professional-looking report.
