# 63: Working with Unbound Forms

An **unbound form** is a form that does not have its `Record Source` property set. It is not directly tied to any table or query. 

While most forms in Access are bound to data, unbound forms are extremely useful and serve several important purposes.

## Why Use an Unbound Form?

1.  **Main Menus / Switchboards:** An unbound form is the perfect choice for an application's main menu. It can contain buttons that open various bound forms and reports. Since it isn't tied to data, it loads instantly.

2.  **Custom Dialog Boxes:** When you need to collect several pieces of information from a user before performing an action, an unbound form is ideal. The user enters the data, clicks "OK," and your VBA code then reads the values from the controls and uses them.

3.  **Complex Search/Filter Forms:** You can create a form with many different search controls (combo boxes, text boxes, date pickers). The user fills in their criteria, clicks "Search," and your code builds a dynamic SQL string to open a filtered form or report.

## The Unbound Form Workflow

The process is different from a bound form. You are in complete control.

1.  The user opens the unbound form.
2.  They enter values into the controls.
3.  They click a command button (e.g., "OK", "Run", "Search").
4.  The VBA code behind that button's `Click` event runs.
5.  Your code reads the `.Value` property of each control on the form.
6.  It performs an action with those values (e.g., opens another form, runs a query, generates a report).

## Example: A Custom Date Range Dialog

Let's create a simple unbound form that asks the user for a start and end date, and then opens a report filtered to that date range.

**1. Design the Form (`frmDateFilter`):**
-   Make sure the form's `Record Source` property is **blank**.
-   Add two text boxes: `txtStartDate` and `txtEndDate`. Set their `Format` property to `Short Date`.
-   Add a command button: `btnRunReport`.

**2. Write the VBA Code:**

```vba
' In the code module for the unbound form frmDateFilter

Private Sub btnRunReport_Click()
    Dim startDate As Variant
    Dim endDate As Variant
    Dim strWhere As String
    
    ' --- 1. Read the values from the controls ---
    startDate = Me.txtStartDate.Value
    endDate = Me.txtEndDate.Value
    
    ' --- 2. Validate the input ---
    If IsNull(startDate) Or IsNull(endDate) Then
        MsgBox "Both Start Date and End Date are required.", vbExclamation
        Exit Sub
    End If
    
    If endDate < startDate Then
        MsgBox "The End Date cannot be before the Start Date.", vbExclamation
        Exit Sub
    End If
    
    ' --- 3. Build the WHERE clause for the report ---
    strWhere = "[OrderDate] >= #" & Format(startDate, "mm/dd/yyyy") & "# AND " & _
               "[OrderDate] <= #" & Format(endDate, "mm/dd/yyyy") & "#"
               
    ' --- 4. Perform the action ---
    DoCmd.OpenReport "rptOrders", acViewPreview, WhereCondition:=strWhere
    
    ' Close the dialog form
    DoCmd.Close acForm, Me.Name
End Sub
```

### How It Works

The form itself doesn't do anything with data. It simply acts as a container for the controls. All the logic happens inside the `btnRunReport_Click` event. The code pulls the values, validates them, and then uses them to perform an action.

This separation of the user interface from the data logic is a very powerful and flexible design pattern.
