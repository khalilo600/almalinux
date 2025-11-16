# 11: Arrays

An array is a variable that can hold multiple values at once. It's like a list or a table of variables, all accessible under the same name. Arrays are useful for storing and manipulating related sets of data.

## Fixed-Size Arrays

A fixed-size array has a specific, unchanging number of elements.

### Declaration
`Dim arrayName(lowerBound To upperBound) As DataType`

If you only provide one number, it's the upper bound, and the lower bound defaults to 0 (unless changed by `Option Base 1`).

### Example
```vba
Sub FixedArrayExample()
    ' Declare an array to hold 5 strings. 
    ' The indices will be 1, 2, 3, 4, 5.
    Dim fruits(1 To 5) As String

    ' Assign values to the array elements
    fruits(1) = "Apple"
    fruits(2) = "Banana"
    fruits(3) = "Orange"
    fruits(4) = "Grape"
    fruits(5) = "Mango"

    ' Access an element from the array
    MsgBox "The third fruit is " & fruits(3)
End Sub
```

## Dynamic Arrays

A dynamic array does not have a fixed size. You can change its size at any time using the `ReDim` statement. This is useful when you don't know in advance how many elements you need to store.

### Declaration and Resizing
1.  Declare the array with empty parentheses.
2.  Use `ReDim` to set its initial size.
3.  Use `ReDim Preserve` to resize it later *without losing* its existing contents.

### Example
```vba
Sub DynamicArrayExample()
    ' 1. Declare a dynamic array
    Dim students() As String
    Dim studentCount As Integer
    
    studentCount = 3

    ' 2. Set the initial size
    ReDim students(1 To studentCount)

    students(1) = "Alice"
    students(2) = "Bob"
    students(3) = "Charlie"

    MsgBox "Original number of students: " & UBound(students)

    ' 3. Resize the array to add another student
    ' Using Preserve keeps the existing values
    ReDim Preserve students(1 To studentCount + 1)
    students(4) = "David"

    MsgBox "The new student is " & students(4)
    MsgBox "New number of students: " & UBound(students)
End Sub
```

## Multi-Dimensional Arrays

You can create arrays with more than one dimension, like a grid or table.

```vba
' Declares a 3x4 grid (3 rows, 4 columns)
Dim matrix(1 To 3, 1 To 4) As Integer

' Assign a value
matrix(2, 3) = 99 ' Row 2, Column 3

MsgBox "The value at (2, 3) is " & matrix(2, 3)
```
