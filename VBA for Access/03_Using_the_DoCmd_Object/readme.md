# 03: Using the `DoCmd` Object

The `DoCmd` object is one of the most frequently used objects in Access VBA. It is your primary tool for performing actions that a user might otherwise perform through the user interface or from a macro.

Think of it as the command center for your application's workflow. You use it to open and close objects, run queries, print reports, and much more.

## Common `DoCmd` Methods

### Opening Forms and Reports

-   **`DoCmd.OpenForm(FormName, [View], [FilterName], [WhereCondition])`**
    -   This is used to open a form. The `WhereCondition` is extremely useful for opening a form filtered to a specific record.

-   **`DoCmd.OpenReport(ReportName, [View], [FilterName], [WhereCondition])`**
    -   Opens a report. You can open it for printing (`acViewNormal`), in print preview (`acViewPreview`), or in report view (`acViewReport`).

**Example:**
```vba
' Open the customer form to a specific customer ID
Dim customerID As Long
customerID = 101
DoCmd.OpenForm "frmCustomers", WhereCondition:="[CustomerID] = " & customerID

' Open the invoice report in Print Preview
DoCmd.OpenReport "rptInvoice", acViewPreview
```

### Closing Objects

-   **`DoCmd.Close([ObjectType], [ObjectName], [Save])`**
    -   Closes the specified object. If you omit the arguments, it closes the active object.

**Example:**
```vba
' Close the currently open form named "frmCustomers"
DoCmd.Close acForm, "frmCustomers"
```

### Running Queries

-   **`DoCmd.RunSQL(SQLStatement, [UseTransaction])`**
    -   Executes an **action query** (INSERT, UPDATE, DELETE). It cannot be used for `SELECT` queries that return records.
    -   By default, Access will show a warning message ("You are about to update X rows..."). You can turn this off.

**Example:**
```vba
' Turn off confirmation messages
DoCmd.SetWarnings False

' Run a query to delete all records from a temporary table
DoCmd.RunSQL "DELETE * FROM tblTempData;"

' Turn messages back on (VERY IMPORTANT)
DoCmd.SetWarnings True
```

-   **`DoCmd.OpenQuery(QueryName)`**
    -   Runs a saved query from the navigation pane.

### Other Useful Methods

-   **`DoCmd.GoToRecord([ObjectType], [ObjectName], Record, [Offset])`**
    -   Navigates to a specific record in a form's recordset (e.g., `acFirst`, `acNext`, `acNewRec`).

-   **`DoCmd.ApplyFilter([FilterName], [WhereCondition])`**
    -   Applies a filter to the records in the active form or report.

-   **`DoCmd.Requery([ControlName])`**
    -   Re-runs the underlying data source for a form or a control (like a list box). This is essential for showing updated data.

-   **`DoCmd.SetWarnings(WarningsOn As Boolean)`**
    -   As seen above, this is critical for turning off system warnings before running action queries and turning them back on immediately after.

The `DoCmd` object is your interface for controlling the application flow and managing the user interface in a structured way.
