# 06: Working with Cells and Ranges

One of the most fundamental skills in Excel VBA is manipulating cells and ranges.

## Referencing Cells and Ranges

There are several ways to refer to a cell or a range of cells.

### `Range` Object

The `Range` object is the most common and versatile way to refer to cells.

```vba
' A single cell
Range("A1")

' A range of cells
Range("A1:B5")

' A non-contiguous range
Range("A1, C3, F5")

' A named range
Range("MyNamedRange")
```

### `Cells` Object

The `Cells` object is useful for looping, as it allows you to use numbers for the row and column indices.

**Syntax:** `Cells(row_index, column_index)`

```vba
' Refers to cell A1
Cells(1, 1)

' Refers to cell C5
Cells(5, 3)
```

## Common Properties and Methods

Once you have a reference to a range, you can change its properties or apply methods to it.

-   `.Value`: Gets or sets the value of a cell.
-   `.Formula`: Gets or sets the formula of a cell.
-   `.Font`: Accesses font properties like `.Font.Bold`, `.Font.Color`.
-   `.Interior`: Accesses background properties like `.Interior.Color`.
-   `.Select`: Selects the range (use sparingly).
-   `.Clear`: Clears everything (values, formatting, comments).
-   `.ClearContents`: Clears only the values.
-   `.Copy`: Copies the range.
-   `.PasteSpecial`: Pastes from the clipboard.

## Example Code

```vba
Sub ManipulateRanges()
    ' --- Writing to Cells ---
    ' Set the value of cell A1
    Range("A1").Value = "Hello, VBA!"

    ' Set the value of cell B2 using Cells
    Cells(2, 2).Value = 100

    ' --- Reading from Cells ---
    Dim message As String
    message = Range("A1").Value
    MsgBox message

    ' --- Formatting Cells ---
    ' Make cell A1 bold and red
    With Range("A1").Font
        .Bold = True
        .Color = vbRed
    End With

    ' Change the background color of B2
    Cells(2, 2).Interior.Color = vbYellow

    ' --- Working with a larger range ---
    Dim myRange As Range
    Set myRange = Range("C1:C5")

    ' Fill the range with values
    myRange.Value = "Test"
    myRange.Font.Italic = True
End Sub
```
