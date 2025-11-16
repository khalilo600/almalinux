# 89: Creating Search Forms

A dedicated search form is a cornerstone of most database applications. It provides a user-friendly interface for finding specific records. Unlike the built-in Filter-by-Form, a custom search form gives you complete control over the layout, the controls, and the logic.

## The Standard Design

A typical search form is **unbound** and consists of two main parts:

1.  **Search Criteria Area:** The top part of the form contains unbound controls (text boxes, combo boxes, check boxes) where the user enters their search criteria.
2.  **Results Area:** The bottom part of the form contains a `ListBox` control or a `Subform` control (in datasheet view) to display the records that match the criteria.

## The Workflow

1.  The user enters values into the criteria controls.
2.  The user clicks a "Search" button.
3.  The VBA code behind the button's `Click` event dynamically builds a SQL `SELECT` statement with a `WHERE` clause based on the user's input.
4.  This SQL string is then assigned to the `Row Source` property of the results list box.
5.  The list box automatically updates to show the matching records.

## Example: A Customer Search Form

**Setup:**
-   An unbound form `frmCustomerSearch`.
-   **Criteria Controls:**
    -   `txtName` (Textbox)
    -   `cboCountry` (Combobox)
-   **Action Controls:**
    -   `btnSearch` (Command Button)
    -   `btnClear` (Command Button)
-   **Results Control:**
    -   `lstResults` (A ListBox control)

### VBA Code for the Search Form

```vba
' In the code module for frmCustomerSearch

Private Sub btnSearch_Click()
    Dim strSQL As String
    Dim strWhere As String
    
    ' Start with the base SELECT statement for the list box
    strSQL = "SELECT CustomerID, CompanyName, Country FROM tblCustomers "
    
    ' Start the WHERE clause. Using 1=1 makes it easy to append conditions.
    strWhere = "WHERE 1=1 "
    
    ' --- Build the WHERE clause from the form controls ---
    
    ' Add criteria for the company name (using LIKE for partial matches)
    If Not IsNull(Me.txtName) And Me.txtName <> "" Then
        strWhere = strWhere & "AND [CompanyName] LIKE '" & Me.txtName.Value & "*' "
    End If
    
    ' Add criteria for the country
    If Not IsNull(Me.cboCountry) Then
        strWhere = strWhere & "AND [Country] = '" & Me.cboCountry.Value & "' "
    End If
    
    ' --- Assign the final SQL to the list box ---
    
    ' If the WHERE clause is still just "1=1", it means no criteria were entered.
    ' In that case, we don't want the WHERE clause at all.
    If strWhere = "WHERE 1=1 " Then
        Me.lstResults.RowSource = strSQL & "ORDER BY CompanyName;"
    Else
        Me.lstResults.RowSource = strSQL & strWhere & "ORDER BY CompanyName;"
    End If
    
    Debug.Print Me.lstResults.RowSource
    
    ' The list box will update automatically when its RowSource is changed.
End Sub

Private Sub btnClear_Click()
    ' Clear all the search controls and the results list
    Me.txtName = Null
    Me.cboCountry = Null
    Me.lstResults.RowSource = ""
    Me.txtName.SetFocus
End Sub

' Add a double-click event to the list box to open the selected customer's record
Private Sub lstResults_DblClick(Cancel As Integer)
    Dim customerID As Long
    
    ' Check that an item is selected
    If IsNull(Me.lstResults.Value) Then Exit Sub
    
    ' The .Value of the list box is its bound column (CustomerID in this case)
    customerID = Me.lstResults.Value
    
    ' Open the main customer form to the selected record
    DoCmd.OpenForm "frmCustomers", WhereCondition:="[CustomerID] = " & customerID
End Sub
```

This pattern is one of the most common and powerful in Access development. It provides a highly flexible and user-friendly way for users to find the exact data they are looking for.
