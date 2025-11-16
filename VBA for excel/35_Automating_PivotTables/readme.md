# 35: Automating PivotTables

A PivotTable is one of Excel's most powerful features for summarizing data. With VBA, you can automate existing PivotTables to change their structure, apply filters, and refresh their data.

## Referencing a PivotTable

You reference a `PivotTable` object within a worksheet's `PivotTables` collection.

```vba
Sub ReferencePivotTable()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("PivotSheet") ' Assume PivotTable is on this sheet
    
    Dim pt As PivotTable
    ' Reference the PivotTable by its name. You can find/set this name
    ' in the "PivotTable Analyze" ribbon tab.
    Set pt = ws.PivotTables("PivotTable1")
    
    MsgBox "The PivotTable is using data from: " & pt.SourceData
End Sub
```

## Refreshing a PivotTable

If the source data for your PivotTable has changed, you need to refresh it. You do this by refreshing its `PivotCache`.

```vba
Sub RefreshPivot()
    Dim pt As PivotTable
    Set pt = ThisWorkbook.Sheets("PivotSheet").PivotTables("PivotTable1")
    
    pt.PivotCache.Refresh
    
    MsgBox "PivotTable has been refreshed."
End Sub
```

## Manipulating PivotFields

The columns from your source data become `PivotField` objects in the PivotTable. You can control the position and properties of these fields.

### Changing Layout

You can move fields between the four areas of a PivotTable: Row, Column, Value (Data), and Filter.

```vba
Sub ChangePivotLayout()
    Dim pt As PivotTable
    Set pt = ThisWorkbook.Sheets("PivotSheet").PivotTables("PivotTable1")
    
    ' Use a With block for the PivotTable
    With pt
        ' --- Clear existing layout first (optional but good practice) ---
        .ClearAllFilters
        .ClearTable
        
        ' --- Add fields to the different areas ---
        ' Add 'Region' to the Rows area
        With .PivotFields("Region")
            .Orientation = xlRowField ' xlRowField = 1
            .Position = 1
        End With
        
        ' Add 'Product' to the Columns area
        With .PivotFields("Product")
            .Orientation = xlColumnField ' xlColumnField = 2
            .Position = 1
        End With
        
        ' Add 'Sales' to the Values area and set it to SUM
        With .PivotFields("Sales")
            .Orientation = xlDataField ' xlDataField = 4
            .Function = xlSum ' xlSum = -4157
            .NumberFormat = "$#,##0"
            .Name = "Total Sales" ' Rename the field in the values area
        End With
    End With
End Sub
```

## Filtering a PivotTable

You can control the filters applied to a PivotTable. This is especially useful for report pages.

```vba
Sub FilterPivot()
    Dim pt As PivotTable
    Set pt = ThisWorkbook.Sheets("PivotSheet").PivotTables("PivotTable1")
    
    Dim pf As PivotField
    Set pf = pt.PivotFields("Region") ' The field we want to filter
    
    ' First, clear any existing filters on this field
    pf.ClearAllFilters
    
    ' Filter to show ONLY "North"
    pf.CurrentPage = "North"
    
    MsgBox "PivotTable is now filtered to show only the North region."
    
    ' To show multiple specific items (more complex):
    ' pf.EnableMultiplePageItems = True
    ' pf.PivotItems("North").Visible = True
    ' pf.PivotItems("South").Visible = True
    ' pf.PivotItems("East").Visible = False
    ' pf.PivotItems("West").Visible = False
End Sub
```
