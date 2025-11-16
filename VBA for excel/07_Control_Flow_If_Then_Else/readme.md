# 07: Control Flow (If...Then...Else)

Conditional logic allows your code to make decisions and execute different actions based on whether a condition is `True` or `False`. The primary tool for this in VBA is the `If...Then...Else` statement.

## `If...Then`

The simplest form executes code only if a condition is true.

### Syntax
```vba
If condition Then
    ' Code to execute if condition is True
End If
```

### Example
```vba
Sub SimpleIf()
    If Range("A1").Value > 100 Then
        MsgBox "The value in A1 is greater than 100."
    End If
End Sub
```

## `If...Then...Else`

This structure executes one block of code if the condition is true, and another block if it is false.

### Syntax
```vba
If condition Then
    ' Code to execute if condition is True
Else
    ' Code to execute if condition is False
End If
```

### Example
```vba
Sub IfElse()
    Dim score As Integer
    score = 75

    If score >= 60 Then
        MsgBox "You passed!"
    Else
        MsgBox "You need to study more."
    End If
End Sub
```

## `If...Then...ElseIf...Else`

For multiple conditions, you can use `ElseIf`. VBA will test each condition sequentially and execute the code for the *first* one that is true.

### Syntax
```vba
If condition1 Then
    ' Code for condition1
ElseIf condition2 Then
    ' Code for condition2
Else
    ' Code if no conditions are met
End If
```

### Example
```vba
Sub GradeCalculator()
    Dim grade As Integer
    grade = Range("A1").Value

    If grade >= 90 Then
        Range("B1").Value = "A"
    ElseIf grade >= 80 Then
        Range("B1").Value = "B"
    ElseIf grade >= 70 Then
        Range("B1").Value = "C"
    ElseIf grade >= 60 Then
        Range("B1").Value = "D"
    Else
        Range("B1").Value = "F"
    End If
End Sub
```
