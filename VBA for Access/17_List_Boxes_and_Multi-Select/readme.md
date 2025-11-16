# 17: List Boxes and Multi-Select

A `ListBox` control is similar to a `ComboBox`, but it displays multiple items in a scrollable list at all times, rather than in a dropdown.

One of the most powerful features of a list box is its ability to allow the user to select **multiple items** at once.

## Key Properties

-   **`Row Source` / `Row Source Type`**: Works exactly the same as for a combo box.
-   **`MultiSelect`**: This property on the `Format` tab determines the selection behavior.
    -   `0 - None`: (Default) The user can only select one item at a time.
    -   `1 - Simple`: The user can select or deselect multiple items by clicking on them or pressing the spacebar.
    -   `2 - Extended`: The user can select multiple items by holding down `Shift` (for a contiguous block) or `Ctrl` (for non-contiguous items). This is the standard Windows behavior.

## Processing a Multi-Select List Box

When a list box allows multi-select, you cannot use its `.Value` property, as it can only hold a single value. Instead, you must loop through its **`ItemsSelected`** collection.

The `ItemsSelected` collection contains the indexes of all the items that the user has selected.

### Example

Let's create a form with a list box of products (`lstProducts`) and a button (`btnProcess`). The user can select multiple products, and when they click the button, we will process their selections.

**Setup:**
-   A `ListBox` named `lstProducts`.
    -   **Row Source:** `SELECT ProductID, ProductName FROM tblProducts ORDER BY ProductName;`
    -   **Column Count:** 2
    -   **Column Widths:** `0;5` (Hide the ID)
    -   **MultiSelect:** `2 - Extended`
-   A `Command Button` named `btnProcess`.

### VBA Code

```vba
' In the form's code module

Private Sub btnProcess_Click()
    Dim varItem As Variant
    Dim selectedCount As Long
    
    selectedCount = 0
    
    ' Check if anything was selected
    If Me.lstProducts.ItemsSelected.Count = 0 Then
        MsgBox "Please select at least one product from the list.", vbInformation
        Exit Sub
    End If
    
    Debug.Print "--- Processing Selected Products ---"
    
    ' Loop through the ItemsSelected collection
    For Each varItem In Me.lstProducts.ItemsSelected
        ' varItem is the 0-based index of the selected item in the list.
        
        ' To get the value from the bound column (column 0, which is ProductID),
        ' we use the .Column property.
        Dim selectedID As Long
        selectedID = Me.lstProducts.Column(0, varItem)
        
        ' To get the value from the displayed column (column 1, ProductName)
        Dim selectedName As String
        selectedName = Me.lstProducts.Column(1, varItem)
        
        Debug.Print "ID: " & selectedID & ", Name: " & selectedName
        
        selectedCount = selectedCount + 1
    Next varItem
    
    MsgBox selectedCount & " products were processed. See Immediate Window for details."
End Sub
```

### Explanation

1.  **`ItemsSelected` Collection:** This special collection only exists for list boxes with `MultiSelect` enabled. It contains a list of the *indexes* of the selected rows.
2.  **Looping:** We loop through this collection using a `Variant` variable (`varItem`). In each iteration, `varItem` holds the index of a selected row (e.g., 0, 2, 5).
3.  **`.Column(ColumnIndex, RowIndex)`**: This is the key to getting the data. The `.Column` property of a list box lets you retrieve a value from a specific column and row of the list's source.
    -   `ColumnIndex`: The 0-based index of the column you want data from (0 for `ProductID`, 1 for `ProductName`).
    -   `RowIndex`: The 0-based index of the row, which is the `varItem` from our loop.

This pattern allows you to build powerful interfaces where users can select multiple items to be processed in a batch operation.
