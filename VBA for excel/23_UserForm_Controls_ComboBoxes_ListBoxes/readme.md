# 23: UserForm Controls (ComboBoxes and ListBoxes)

`ComboBox` and `ListBox` controls are used to present the user with a list of choices. This is much better than a `TextBox` when you want to restrict input to a specific set of items.

-   **ListBox:** Displays a list of items in a box. The user can select one or more items. The list is always visible.
-   **ComboBox:** A combination of a `TextBox` and a `ListBox`. It appears as a single-line dropdown list. The user can either select an item from the list or (optionally) type in a new value.

## Populating the Controls

There are two primary ways to add items to these controls: the `.AddItem` method and the `.List` property.

### Method 1: `.AddItem` (Looping)

This method is good for adding items one by one.

```vba
' In the UserForm's Code Module

Private Sub UserForm_Initialize()
    ' The Initialize event runs when the form is first loaded into memory
    
    ' Clear any existing items
    Me.ComboBox1.Clear
    Me.ListBox1.Clear
    
    ' Add items one by one
    Me.ComboBox1.AddItem "Apple"
    Me.ComboBox1.AddItem "Banana"
    Me.ComboBox1.AddItem "Orange"
    
    Me.ListBox1.AddItem "Red"
    Me.ListBox1.AddItem "Green"
    Me.ListBox1.AddItem "Blue"
End Sub
```

### Method 2: `.List` or `.RowSource` (From a Range)

This is the most common and powerful method. You can populate the control directly from a range of cells on your worksheet.

-   `.RowSource`: A simpler property where you provide the range address as a string (e.g., `"A1:A10"`). It's easy but can be less flexible.
-   `.List`: A more robust property where you assign the `.Value` of a range object. This is generally the preferred method.

#### Example with `.List`

Assume you have a list of department names in cells `A1:A5` on a sheet named "Lists".

```vba
' In the UserForm's Code Module

Private Sub UserForm_Initialize()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Lists")
    
    Dim dataRange As Range
    Dim lastRow As Long
    
    ' Find the last row of data in column A
    lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
    
    ' Set the range object
    Set dataRange = ws.Range("A1:A" & lastRow)
    
    ' Populate the ComboBox and ListBox from the range
    Me.ComboBox1.List = dataRange.Value
    Me.ListBox1.List = dataRange.Value
End Sub
```

## Getting the Selected Value

You can get the user's selection from the `.Value` property of the control.

```vba
' In the UserForm's Code Module

Private Sub btnSubmit_Click()
    Dim selectedDept As String
    Dim selectedCategory As String
    
    ' Get the selected item from the ComboBox
    selectedDept = Me.ComboBox1.Value
    
    ' Get the selected item from the ListBox
    selectedCategory = Me.ListBox1.Value
    
    ' Check if the user made a selection
    If selectedDept = "" Or selectedCategory = "" Then
        MsgBox "Please select an item from both lists."
        Exit Sub
    End If
    
    MsgBox "You selected: " & selectedDept & " and " & selectedCategory
End Sub
```
