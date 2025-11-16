# 68: Data Validation with VBA

Data Validation is an Excel feature that allows you to restrict what values users can enter into a cell. You can create dropdown lists, restrict numbers to a certain range, limit text length, and more.

You can create and manage these validation rules using VBA, which is useful for applying rules dynamically as part of a larger application.

## The `Validation` Object

Every range has a `Validation` object. To apply a rule, you first delete any existing validation and then use the `.Add` method.

**Key Methods:**
-   `.Add(Type, AlertStyle, Operator, Formula1, Formula2)`: Adds a new validation rule.
-   `.Delete`: Removes existing validation from the range.

**Key Properties (after adding a rule):**
-   `.InputTitle`, `.InputMessage`: Creates a message that appears when the user selects the cell.
-   `.ErrorTitle`, `.ErrorMessage`: Creates the error message that appears when the user enters invalid data.
-   `.ShowInput`, `.ShowError`: Boolean properties to control whether the input/error messages are displayed.

## Example 1: Creating a Dropdown List

This is the most common use of data validation. This example creates a dropdown list in cell B1 based on a list of items in another range.

```vba
Sub CreateDropdownList()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    ws.Cells.Clear
    
    ' 1. Create the source list for the dropdown
    ws.Range("D1:D4").Value = Application.Transpose(Array("Pending", "In Progress", "Completed", "Cancelled"))
    
    Dim validationRange As Range
    Set validationRange = ws.Range("B1")
    
    Dim sourceRange As Range
    Set sourceRange = ws.Range("D1:D4")
    
    ' 2. Add the validation rule
    With validationRange.Validation
        .Delete ' Always delete existing validation first
        .Add Type:=xlValidateList, _
             AlertStyle:=xlValidAlertStop, _
             Operator:=xlBetween, _
             Formula1:="=" & sourceRange.Address
             
        ' 3. Configure optional messages
        .InputTitle = "Status"
        .InputMessage = "Please select a status from the list."
        .ErrorTitle = "Invalid Status"
        .ErrorMessage = "The value you entered is not in the list."
        .ShowInput = True
        .ShowError = True
    End With
End Sub
```

### Explanation of `.Add` Arguments

-   `Type:=xlValidateList`: Specifies that we are creating a dropdown list.
-   `AlertStyle:=xlValidAlertStop`: Specifies that if the user enters an invalid value, they will get a hard stop error and will not be able to enter the data.
-   `Formula1:="=" & sourceRange.Address`: This is the source for the list. It must be a string that represents a worksheet formula, hence the `"="` at the beginning.

## Example 2: Restricting Number Entry

This example ensures that the user can only enter a whole number between 1 and 100 in cell B2.

```vba
Sub RestrictNumberEntry()
    Dim validationRange As Range
    Set validationRange = ThisWorkbook.Sheets(1).Range("B2")
    
    With validationRange.Validation
        .Delete
        .Add Type:=xlValidateWholeNumber, _
             AlertStyle:=xlValidAlertWarning, _
             Operator:=xlBetween, _
             Formula1:="1", _
             Formula2:="100"
             
        .ErrorTitle = "Out of Range"
        .ErrorMessage = "The number must be between 1 and 100. Continue anyway?"
    End With
End Sub
```

Here, `AlertStyle:=xlValidAlertWarning` will show the user the error message but give them the option to ignore the rule and enter the invalid data anyway.
