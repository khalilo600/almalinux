# 08: Loops

Loops are used to repeat a block of code multiple times. This is essential for automating repetitive tasks. The two main types of loops are `For...Next` and `Do...Loop`.

## `For...Next` Loop

Use a `For...Next` loop when you know exactly how many times you want to repeat the code. It uses a counter variable that increments automatically.

### Syntax
```vba
For counter = start To end
    ' Code to be repeated
Next counter
```

### Example
This code writes the numbers 1 through 10 in cells A1 through A10.

```vba
Sub ForNextExample()
    Dim i As Integer

    For i = 1 To 10
        ' Cells(row, column)
        Cells(i, 1).Value = "This is row " & i
    Next i
End Sub
```

You can also use `Step` to change the increment value.
```vba
' Counts 2, 4, 6, 8, 10
For i = 2 To 10 Step 2
    Debug.Print i
Next i

' Counts down 5, 4, 3, 2, 1
For i = 5 To 1 Step -1
    Debug.Print i
Next i
```

## `Do...Loop`

Use a `Do...Loop` when you want to repeat code as long as a certain condition is true, or until a condition becomes true. This is useful when you don't know the exact number of iterations.

### `Do While...Loop`
This loop continues **while** a condition is true. The condition is checked at the beginning of the loop.

#### Syntax
```vba
Do While condition
    ' Code to be repeated
Loop
```

#### Example
This code finds the first empty cell in column A.
```vba
Sub DoWhileExample()
    Dim i As Integer
    i = 1

    Do While Cells(i, 1).Value <> ""
        i = i + 1
    Loop

    MsgBox "The first empty cell in Column A is row " & i
End Sub
```

### `Do...Loop Until`
This loop continues **until** a condition becomes true.

#### Syntax
```vba
Do Until condition
    ' Code to be repeated
Loop
```

#### Example
This is the same as the `Do While` example, but with reversed logic.
```vba
Sub DoUntilExample()
    Dim i As Integer
    i = 1

    Do Until Cells(i, 1).Value = ""
        i = i + 1
    Loop

    MsgBox "The first empty cell in Column A is row " & i
End Sub
```
