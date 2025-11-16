# 36: Creating PivotTables with VBA

Creating a PivotTable with VBA involves two main steps:
1.  **Create a `PivotCache`:** This is an object that holds a copy of the source data for the PivotTable.
2.  **Create the `PivotTable`:** Use the pivot cache to create the actual PivotTable on a worksheet.

This process allows you to build a complete data summary report from raw data, entirely through code.

## Example: Create a Sales PivotTable

Assume you have a table of raw sales data on a worksheet named "Data". The data is in a range named `SalesData` (e.g., `A1:D100`). The columns are `Region`, `Product`, `Date`, and `Sales`.

This code will create a new PivotTable on a new worksheet.

```vba
Sub CreatePivotTable()
    Dim pc As PivotCache
    Dim pt As PivotTable
    Dim sourceData As Range
    Dim destinationSheet As Worksheet
    Dim destinationRange As Range
    
    ' --- 1. DEFINE SOURCE AND DESTINATION --- 
    ' Set the source data range
    Set sourceData = ThisWorkbook.Sheets("Data").Range("SalesData")
    
    ' Add a new worksheet for the PivotTable
    Set destinationSheet = ThisWorkbook.Sheets.Add
    destinationSheet.Name = "PivotReport"
    
    ' Set the top-left cell for the new PivotTable
    Set destinationRange = destinationSheet.Range("A3")
    
    ' --- 2. CREATE THE PIVOT CACHE --- 
    ' Create the PivotCache from the source data
    Set pc = ThisWorkbook.PivotCaches.Create( _
        SourceType:=xlDatabase, _
        SourceData:=sourceData, _
        Version:=xlPivotTableVersion15) ' Use a recent version
        
    ' --- 3. CREATE THE PIVOT TABLE --- 
    ' Create the PivotTable on the destination sheet using the cache
    Set pt = pc.CreatePivotTable( _
        TableDestination:=destinationRange, _
        TableName:="SalesPivot")
        
    ' --- 4. CONFIGURE THE PIVOT TABLE LAYOUT --- 
    ' It's good practice to wrap layout changes in a With block
    With pt
        ' Add 'Region' to the Rows area
        With .PivotFields("Region")
            .Orientation = xlRowField
            .Position = 1
        End With
        
        ' Add 'Product' to the Columns area
        With .PivotFields("Product")
            .Orientation = xlColumnField
            .Position = 1
        End With
        
        ' Add 'Sales' to the Values area
        With .PivotFields("Sales")
            .Orientation = xlDataField
            .Function = xlSum
            .NumberFormat = "$#,##0.00"
            .Name = "Total Sales"
        End With
        
        ' Add 'Date' to the Filter area
        With .PivotFields("Date")
            .Orientation = xlPageField
            .Position = 1
        End With
    End With
    
    MsgBox "A new PivotTable has been created on the 'PivotReport' sheet."
End Sub
```

### Explanation

1.  **Define Ranges:** We explicitly define our source data range and where we want the PivotTable to be created.
2.  **PivotCache:** We use `PivotCaches.Create` to make the cache. `xlDatabase` is used for data in an Excel range. We specify a modern version to ensure access to the latest features.
3.  **CreatePivotTable:** We call the `.CreatePivotTable` method from our newly created cache. We pass the destination cell and a name for our new PivotTable.
4.  **Configure Layout:** Once the PivotTable object `pt` is created, it exists on the sheet but is empty. We then add `PivotFields` to the `Row`, `Column`, `Data`, and `Filter` areas to build the report, just as we did when automating an existing PivotTable.
