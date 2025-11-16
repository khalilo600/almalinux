# 04: Subroutines and Functions

VBA code is organized into procedures. The two main types of procedures are **Subroutines (Subs)** and **Functions**.

## Subroutines (`Sub`)

A `Sub` is a block of code that performs an action. It does **not** return a value. Most of the macros you record or write will be Subroutines.

### Syntax

```vba
Sub MySubroutineName()
    ' Code that performs an action goes here
End Sub
```

### Example

This `Sub` clears the contents of cell A1.

```vba
Sub ClearCellA1()
    ' This subroutine clears the content of cell A1 on the active sheet.
    Range("A1").ClearContents
    MsgBox "Cell A1 has been cleared."
End Sub
```
You can run this `Sub` directly from the Macros dialog (`Alt + F8`).

## Functions (`Function`)

A `Function` is a block of code that performs a calculation and **returns a value**. You can use functions in your VBA code or directly in an Excel worksheet as a User-Defined Function (UDF).

### Syntax

```vba
Function MyFunctionName(argument1 As DataType) As ReturnType
    ' Code that performs a calculation
    MyFunctionName = result ' The value to return
End Function
```

### Example

This `Function` calculates the area of a rectangle and returns the result.

```vba
Function RectangleArea(length As Double, width As Double) As Double
    ' This function calculates the area and returns the value.
    RectangleArea = length * width
End Function
```

You can use this function in another procedure:
```vba
Sub CalculateArea()
    Dim area As Double
    area = RectangleArea(10, 5) ' Call the function
    MsgBox "The area is: " & area
End Sub
```
Or you can use it directly in an Excel cell: `=RectangleArea(10, 5)`
