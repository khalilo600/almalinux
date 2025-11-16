# 19: Dynamic Report Filtering

Often, you don't want to show all the data in a report. You want to show a report filtered to a specific set of records, such as sales for a particular customer or orders between two dates.

The best way to do this is to use the **`WhereCondition`** argument of the `DoCmd.OpenReport` method.

This approach typically involves creating a small, unbound "filter form" where the user can enter their criteria.

## The Process

1.  **Create a Filter Form:** An unbound form (it has no `Record Source`) with controls for the user to enter criteria (e.g., combo boxes, text boxes for dates).
2.  **Create a "Run Report" Button:** On this form, a command button will contain the VBA code.
3.  **Build a `WHERE` Clause:** The VBA code will dynamically build a SQL `WHERE` clause string based on the user's selections on the filter form.
4.  **Call `DoCmd.OpenReport`:** The code will call `DoCmd.OpenReport` and pass the dynamically built string to the `WhereCondition` argument.

## Example: A Sales Report Filter Form

**Setup:**
-   A report named `rptSales` that is based on a table or query of all sales.
-   A new, unbound form named `frmReportFilter`.
-   On `frmReportFilter`, add:
    -   A combo box `cboCustomer` to select a customer.
    -   A text box `txtStartDate` for the start date.
    -   A text box `txtEndDate` for the end date.
    -   A command button `btnRunReport`.

### VBA Code for the Filter Form

```vba
' In the code module for the form frmReportFilter

Private Sub btnRunReport_Click()
    Dim strWhere As String
    
    ' Start with a 1=1 clause to make appending easy
    strWhere = "1=1"
    
    ' --- Dynamically build the WHERE clause ---
    
    ' Add customer filter if one was selected
    If Not IsNull(Me.cboCustomer) Then
        strWhere = strWhere & " AND [CustomerID] = " & Me.cboCustomer.Value
    End If
    
    ' Add start date filter if one was entered
    If Not IsNull(Me.txtStartDate) Then
        strWhere = strWhere & " AND [OrderDate] >= #" & Format(Me.txtStartDate.Value, "mm/dd/yyyy") & "#"
    End If
    
    ' Add end date filter if one was entered
    If Not IsNull(Me.txtEndDate) Then
        strWhere = strWhere & " AND [OrderDate] <= #" & Format(Me.txtEndDate.Value, "mm/dd/yyyy") & "#"
    End If
    
    ' --- Check if any criteria were entered ---
    If strWhere = "1=1" Then
        ' If no criteria, set the string to vbNullString to show all records
        strWhere = vbNullString
    End If
    
    Debug.Print "Opening report with WHERE clause: " & strWhere
    
    ' --- Open the report, passing the WHERE clause ---
    DoCmd.OpenReport "rptSales", acViewPreview, WhereCondition:=strWhere
    
End Sub
```

### How It Works

1.  The user opens `frmReportFilter`, makes their selections (e.g., chooses a customer and enters a start date), and clicks `btnRunReport`.
2.  The `btnRunReport_Click` event fires.
3.  The code inspects each control. If a control has a value, it appends the corresponding condition to the `strWhere` string.
4.  It correctly formats the criteria for numbers (no delimiters), and dates (`#...#`).
5.  Finally, it calls `DoCmd.OpenReport`. Access takes the `strWhere` string and applies it as a filter to the report's underlying record source *before* the report is displayed.
6.  The user sees a report in Print Preview containing only the records that match their criteria.

This method is extremely powerful and flexible. It keeps your report design simple (it's always based on all data), while the filtering logic is centralized and controlled by your VBA code.
