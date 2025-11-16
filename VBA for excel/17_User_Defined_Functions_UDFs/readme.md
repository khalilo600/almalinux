# 17: User-Defined Functions (UDFs)

A User-Defined Function (UDF) is a custom function that you create using VBA. Once created, you can use it in your worksheet formulas just like any built-in Excel function (e.g., `SUM`, `VLOOKUP`).

This is powerful for creating custom calculations that are too complex or repetitive to do with standard Excel formulas.

## Creating a UDF

1.  A UDF must be a `Function` procedure, not a `Sub`.
2.  It must be placed in a **standard module**, not a worksheet or `ThisWorkbook` module.
3.  It takes arguments (inputs) and returns a value.

### Basic Structure

```vba
Function FunctionName(argument1 As DataType, argument2 As DataType) As ReturnDataType
    ' Perform calculations using the arguments
    FunctionName = result ' Assign the result to the function's name
End Function
```

## Example 1: Simple Calculation

Let's create a function to calculate the volume of a cylinder (π * r² * h).

```vba
' Place this code in a standard module

Function CylinderVolume(radius As Double, height As Double) As Double
    ' Use Excel's built-in Pi() function for accuracy
    Const pi As Double = 3.14159265358979
    
    If radius <= 0 Or height <= 0 Then
        CylinderVolume = 0 ' Return 0 if inputs are invalid
    Else
        CylinderVolume = pi * (radius ^ 2) * height
    End If
End Function
```

### How to Use It in Excel

1.  Go to any cell in your worksheet.
2.  Type the formula: `=CylinderVolume(A1, B1)`
    (Assuming the radius is in cell A1 and the height is in cell B1).
3.  Press Enter. The cell will display the calculated volume.

## Example 2: A Function that Manipulates Text

Let's create a function that reverses a string of text.

```vba
' Place this code in a standard module

Function ReverseText(inputText As String) As String
    ' Use the built-in StrReverse function for simplicity
    ReverseText = StrReverse(inputText)
End Function
```

### How to Use It in Excel

1.  In a cell, type: `="Hello, World!"`
2.  In another cell, type: `=ReverseText(A1)` (assuming your text is in A1).
3.  The result will be: `!dlroW ,olleH`

## Important Considerations

-   **No Manipulation:** A UDF called from a worksheet formula should **only** calculate and return a value. It should **not** manipulate the Excel environment (e.g., change cell colors, move sheets, open workbooks). Doing so can cause errors.
-   **Volatility:** If your function depends on something other than its direct inputs (like the current time or a value in a cell not passed as an argument), you may need to make it `volatile`. This tells Excel to recalculate it whenever *any* calculation occurs on the sheet. Use with caution as it can slow down your workbook.
    `Application.Volatile`
