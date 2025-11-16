# 35: Report Grouping and Sorting

Grouping and sorting are fundamental to creating meaningful reports. They allow you to organize your data into logical sections and present it in a clear order.

While this is usually done in the report's Design View using the **Group, Sort, and Total** pane, you can also inspect and modify these settings programmatically with VBA.

## The `GroupLevel` Property

-   A report's `.GroupLevel(n)` property gives you access to the settings for a specific grouping level.
-   `GroupLevel(0)` is the first (outermost) grouping level.
-   You can use this to change the field you are grouping on, the sorting order, and whether a group header or footer is visible.

## The `SortOrder` Property

-   A report's `.SortOrder` property is a string that defines the overall sorting for the report, separate from grouping.
-   **Syntax:** `FieldName [ASC|DESC], AnotherFieldName [ASC|DESC]`

## Example: Dynamically Changing a Report's Grouping

Let's say you have a sales report and a filter form that allows the user to choose how they want to group the data (e.g., by Country, by Salesperson, or by Product Category).

**Setup:**
-   A report named `rptSales`.
-   A form named `frmReportOptions` with an option group `optGroupBy` containing three option buttons with values 1, 2, and 3.
-   A button `btnRunReport` on the form.

**VBA Code:**

```vba
' In the code module for frmReportOptions

Private Sub btnRunReport_Click()
    Dim reportName As String
    reportName = "rptSales"
    
    ' Open the report in Design View so we can modify it
    DoCmd.OpenReport reportName, acViewDesign
    
    Dim rpt As Report
    Set rpt = Reports(reportName)
    
    ' --- Change the grouping based on the user's choice ---
    Select Case Me.optGroupBy.Value
        Case 1 ' Group by Country
            rpt.GroupLevel(0).ControlSource = "Country"
        Case 2 ' Group by Salesperson
            rpt.GroupLevel(0).ControlSource = "SalespersonID"
        Case 3 ' Group by Product Category
            rpt.GroupLevel(0).ControlSource = "ProductCategoryID"
    End Select
    
    ' Ensure the group header is visible and sorting is ascending
    With rpt.GroupLevel(0)
        .GroupHeader = True
        .GroupFooter = False
        .SortOrder = False ' False = Ascending, True = Descending
    End With
    
    ' --- Change the overall sorting ---
    ' Sort by the group field first, then by OrderDate
    rpt.OrderBy = rpt.GroupLevel(0).ControlSource & " ASC, OrderDate DESC"
    rpt.OrderByOn = True
    
    ' Save the changes and switch to Print Preview
    DoCmd.Save acReport, reportName
    DoCmd.Close acReport, reportName, acSaveNo
    DoCmd.OpenReport reportName, acViewPreview
    
    Set rpt = Nothing
End Sub
```

### Explanation

1.  **`OpenReport ..., acViewDesign`**: To change a report's structure like its grouping levels, you must first open it in Design View.
2.  **`rpt.GroupLevel(0).ControlSource = ...`**: This is the key line. We are changing the `ControlSource` (the field name) for the first level of grouping to match the user's selection.
3.  **`OrderBy` Properties**: The `.OrderBy` property is a string that defines the sorting order for the entire report. Setting `.OrderByOn = True` applies this sorting.
4.  **Save and Reopen:** After making design changes, you must save the report. We then close the design view and reopen it in Print Preview for the user to see the final result.

This technique allows you to create a single, flexible report that can be used in many different ways, rather than creating dozens of separate, slightly different reports.
