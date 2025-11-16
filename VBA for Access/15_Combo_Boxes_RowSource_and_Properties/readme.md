# 15: Combo Boxes - RowSource and Properties

`ComboBox` controls are one of the most powerful and common controls in Access forms. They allow a user to either type a value or select one from a dropdown list.

Properly configuring a combo box is essential for creating user-friendly data entry forms.

## Key Properties

In Form Design view, select a combo box and look at the `Data` and `Format` tabs in the Property Sheet.

### Data Tab

-   **`Control Source`**: The field in the form's underlying table where the selected value will be stored (e.g., `DepartmentID`).
-   **`Row Source Type`**: How the combo box gets its list of items. The most common is `Table/Query`.
-   **`Row Source`**: The name of the table or query, or the SQL statement that provides the items for the list.
-   **`Bound Column`**: The column number from the `Row Source` that is the *actual value* to be stored in the `Control Source`. This is often a hidden ID column.

### Format Tab

-   **`Column Count`**: The number of columns from the `Row Source` to include in the combo box.
-   **`Column Widths`**: A semicolon-separated list of widths for each column. Setting a column's width to `0` hides it. This is how you hide the `Bound Column` (like an ID) while showing a user-friendly text value.
-   **`List Width`**: The total width of the dropdown list.
-   **`Limit To List`**: If `Yes`, the user cannot enter a value that is not in the list.

## Example: A Department Selector

Let's create a combo box on an `frmEmployees` form to select the employee's department.

**Setup:**
-   You have a table `tblDepartments` with two fields: `DepartmentID` (AutoNumber, Primary Key) and `DepartmentName` (Text).
-   You have a table `tblEmployees` with a field `DepartmentID` (Number, Foreign Key).
-   The `frmEmployees` form is bound to `tblEmployees`.

**Combo Box Configuration:**
1.  Add a `ComboBox` to the form. Name it `cboDepartment`.
2.  Set its properties:
    -   **Control Source:** `DepartmentID` (the field in `tblEmployees`)
    -   **Row Source Type:** `Table/Query`
    -   **Row Source:** `SELECT DepartmentID, DepartmentName FROM tblDepartments ORDER BY DepartmentName;`
    -   **Bound Column:** `1` (We want to store the `DepartmentID`)
    -   **Column Count:** `2` (We are selecting two columns in our `Row Source`)
    -   **Column Widths:** `0cm;3cm` (Hide the first column, `DepartmentID`, and show the second, `DepartmentName`, with a width of 3cm).
    -   **Limit To List:** `Yes`

Now, when a user clicks the dropdown, they will see a list of department names. When they select a name, Access will automatically store the corresponding (hidden) `DepartmentID` in the `DepartmentID` field of the current employee record.

## Manipulating with VBA

You can change the `RowSource` of a combo box dynamically with VBA. A common task is to force the list to update after new data has been added.

```vba
' In a form's module

Private Sub btnRefresh_Click()
    ' The .Requery method re-runs the RowSource query
    Me.cboDepartment.Requery
    MsgBox "The department list has been updated."
End Sub
```

Another common task is to filter the list based on other controls, which is covered in the "Cascading Combo Boxes" topic.
