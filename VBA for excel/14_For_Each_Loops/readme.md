# 14: For Each Loops

While a standard `For...Next` loop iterates a specific number of times using a counter, a `For Each...Next` loop is designed to iterate through a **collection** of objects.

This is extremely useful for working with objects like cells in a range, worksheets in a workbook, or shapes on a sheet.

## Syntax

```vba
Dim element As ObjectType

For Each element In Collection
    ' Code to execute for each element
    ' You can use the 'element' variable to refer to the current item
Next element
```

-   `element`: A variable that will hold the current object in the iteration.
-   `ObjectType`: The type of object in the collection (e.g., `Range`, `Worksheet`, `Workbook`).
-   `Collection`: The group of objects you want to loop through (e.g., `Range("A1:A10")`, `ThisWorkbook.Worksheets`).

## Example 1: Looping Through Cells in a Range

This is a common task, such as checking each cell for a specific value.

```vba
Sub LoopThroughCells()
    Dim cell As Range
    
    ' Define the range to loop through
    Dim myRange As Range
    Set myRange = Range("A1:A10")
    
    ' Loop through each cell in the range
    For Each cell In myRange
        ' Check if the cell's value is negative
        If cell.Value < 0 Then
            ' If it is, color the cell red
            cell.Interior.Color = vbRed
        End If
    Next cell
End Sub
```

## Example 2: Looping Through Worksheets in a Workbook

This is useful for performing the same action on multiple sheets, like protecting them or hiding them.

```vba
Sub ProtectAllSheets()
    Dim ws As Worksheet
    
    ' Loop through every worksheet in the workbook containing the code
    For Each ws In ThisWorkbook.Worksheets
        ' Check if the sheet is not already protected
        If ws.ProtectContents = False Then
            ' Protect the sheet
            ws.Protect Password:="myPassword"
            Debug.Print ws.Name & " has been protected."
        End If
    Next ws
    
    MsgBox "All worksheets have been protected."
End Sub
```

## Why Use `For Each`?

-   **Readability:** The code is often cleaner and easier to understand than a counter-based loop.
-   **Simplicity:** You don't need to know the number of items in the collection beforehand (e.g., you don't need `Worksheets.Count`).
-   **Safety:** It's generally safer for iterating through object collections, especially if the collection might be modified.
