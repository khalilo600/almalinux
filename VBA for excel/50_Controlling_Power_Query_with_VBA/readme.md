# 50: Controlling Power Query with VBA

Power Query (also known as "Get & Transform" in Excel) is the modern, preferred tool for importing and transforming data from external sources. While you cannot write Power Query's M language in VBA, you **can** use VBA to control your Power Queries.

The most common and useful task is to programmatically **refresh** Power Queries.

## Why Refresh with VBA?

-   **Automation:** You can create a button on a worksheet that allows a user to refresh all data with a single click.
-   **Chaining Events:** You can refresh queries and then, once the data is updated, run another VBA procedure to process that new data (e.g., create a chart or a PivotTable).
-   **Parameterization:** You can use VBA to change a value in a cell that is used as a parameter in your Power Query, and then refresh the query to get new data based on that parameter.

## How to Refresh Queries with VBA

Every Power Query creates a `WorkbookConnection` object. You can refresh a query by calling the `.Refresh` method of its corresponding connection.

### Method 1: Refreshing a Specific Query

To refresh a single, known query, you need to know its connection name.

**How to find the connection name:**
1.  Go to the `Data` tab in Excel.
2.  Click `Queries & Connections`.
3.  Hover over a query in the pane. The tooltip will show the name. It often defaults to `"Query - QueryName"`.

```vba
Sub RefreshSingleQuery()
    Dim connectionName As String
    connectionName = "Query - MySalesData" ' Change this to your query's name
    
    On Error Resume Next
    ThisWorkbook.Connections(connectionName).Refresh
    On Error GoTo 0
    
    MsgBox "The query '" & connectionName & "' has been refreshed."
End Sub
```

### Method 2: Refreshing All Queries in the Workbook

This is a very common requirement. You can loop through all the connections in the workbook and refresh them.

```vba
Sub RefreshAllQueries()
    Dim conn As WorkbookConnection
    Dim refreshCount As Integer
    refreshCount = 0
    
    Debug.Print "Starting query refresh at " & Now()
    
    ' Loop through all connections in the workbook
    For Each conn In ThisWorkbook.Connections
        ' Check if the connection is a Power Query connection
        If conn.Type = xlConnectionTypeOLEDB And InStr(conn.OLEDBConnection.Connection, "Provider=Microsoft.Mashup.OleDb.1") > 0 Then
            conn.Refresh
            refreshCount = refreshCount + 1
            Debug.Print "Refreshed: " & conn.Name
        End If
    Next conn
    
    Debug.Print "Finished refresh at " & Now()
    
    MsgBox refreshCount & " Power Query connections have been refreshed."
End Sub
```

## Background Refresh

By default, when you call `.Refresh`, VBA will pause and wait for the query to finish loading. This is **synchronous**.

You can also set a query to refresh in the **background**. This allows your VBA code to continue running while the query loads. To do this, you must change the query's setting in Excel (not in VBA).

1.  Right-click the query in the `Queries & Connections` pane and choose `Properties`.
2.  On the `Usage` tab, uncheck the box for **`Enable background refresh`** if you want VBA to wait. Check it if you want VBA to continue running.

If you have background refresh enabled and you need your code to wait, you have to create a loop that checks the `conn.Refreshing` property.

```vba
Sub RefreshAndWait()
    Dim conn As WorkbookConnection
    Set conn = ThisWorkbook.Connections("Query - MySalesData")
    
    ' Make sure background refresh is OFF if you want VBA to wait by default
    conn.OLEDBConnection.BackgroundQuery = False
    
    conn.Refresh
    
    ' This message will only appear after the refresh is complete
    MsgBox "Refresh is complete."
End Sub
```
