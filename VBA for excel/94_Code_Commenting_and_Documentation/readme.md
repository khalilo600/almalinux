# 94: Code Commenting and Documentation

Writing comments in your code is essential for maintainability. Good comments explain the **why** behind your code, not just the **what**. They help other developers (and your future self) understand your logic, assumptions, and intentions.

## The Apostrophe (`'`)

In VBA, any text following a single apostrophe (`'`) on a line is considered a comment and is ignored by the compiler.

```vba
' This is a full-line comment.
Dim x As Integer ' This is an inline comment.
x = 100 ' Set the initial value.
```

## Best Practices for Commenting

### 1. Comment the "Why", Not the "What"

Good comments explain the purpose or the reasoning behind a piece of code, especially if it's complex or non-obvious.

**Bad Comment (Useless):**
```vba
' Increment i
i = i + 1
```

**Good Comment (Helpful):**
```vba
' Move to the next row in the output array to avoid overwriting the header
i = i + 1
```

### 2. Use Header Comments for Procedures

It's a great practice to add a header block at the beginning of every `Sub` and `Function`. This block should briefly describe what the procedure does, what its arguments are, and what it returns.

```vba
'---------------------------------------------------------------------------------------
' Procedure : GetCommission
' Author    : N. King
' Date      : 2023-10-27
' Purpose   : Calculates the sales commission based on a tiered rate structure.
' Arguments : salesAmount (Double) - The total sales amount for the period.
' Returns   : Double - The calculated commission amount.
'---------------------------------------------------------------------------------------
Public Function GetCommission(ByVal salesAmount As Double) As Double
    ' ... function code ...
End Function
```

### 3. Mark To-Do Items

If you have parts of your code that are incomplete or need future attention, use a standard marker like `'TODO:` or `'FIXME:`.

```vba
'TODO: Add error handling for the case where the web request times out.
'FIXME: This calculation is incorrect for leap years.
```
This makes it easy to search your entire project for work that still needs to be done.

### 4. Don't Over-Comment

Clean, well-named code can be self-documenting. If your code is simple and easy to read, you don't need to comment every single line. Comments should add value, not just state the obvious.

**Bad (Cluttered):**
```vba
' Declare variable for name
Dim name As String
' Get name from cell A1
name = Range("A1").Value
' Show message box
MsgBox name
```

**Good (Clean and Clear):**
```vba
Dim employeeName As String
employeeName = Range("EmployeeNameCell").Value
MsgBox employeeName
```
In the second example, the variable and named range make the code's purpose clear without needing comments.

### 5. Keep Comments Updated

The only thing worse than no comment is an incorrect comment. If you change your code, make sure you update the comments that describe it. Out-of-date comments can be very misleading and cause confusion.
