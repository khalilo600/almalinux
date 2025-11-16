# 10: Error Handling

When your VBA code runs, things can go wrong. A user might enter text instead of a number, a file might not be found, or you might try to divide by zero. These are called "run-time errors," and if you don't handle them, your code will crash and show an ugly error message.

Error handling is the process of anticipating and managing these errors so your program can respond gracefully.

## The `On Error` Statement

The primary tool for error handling is the `On Error` statement.

### `On Error GoTo [label]`

This is the most common and useful method. When an error occurs, VBA immediately jumps to the line of code identified by the `[label]` (a label is just a word followed by a colon).

**Syntax:**
```vba
Sub MyProcedure()
    On Error GoTo ErrorHandler

    ' ... your normal code ...
    ' ... a line that might cause an error ...
    ' ... more normal code ...

    ' Exit the sub here to avoid running the error handler code by accident
    Exit Sub

ErrorHandler:
    ' This code only runs if an error occurred
    MsgBox "An error occurred!" & vbCrLf & _
           "Error Number: " & Err.Number & vbCrLf & _
           "Description: " & Err.Description
End Sub
```

-   `Exit Sub`: This is crucial. It prevents your code from "falling into" the error handling block during a normal, error-free run.
-   `ErrorHandler:`: This is the label. You can name it anything you want.
-   `Err Object`: When an error occurs, VBA populates the global `Err` object with information about the error, such as its `Number` and `Description`.

### `On Error Resume Next`

This statement tells VBA to simply ignore the line that caused the error and continue executing the very next line of code. This can be useful, but also very dangerous, as it can lead to unexpected behavior if you're not careful.

Use it when you fully expect an error might happen and it's safe to ignore it.

**Example:**
```vba
Sub DeleteSheetIfExists()
    ' We want to delete "Sheet1", but it might not exist.
    ' If it doesn't, trying to delete it causes an error.
    On Error Resume Next
    Application.DisplayAlerts = False ' Don't ask for confirmation
    Sheets("Sheet1").Delete
    Application.DisplayAlerts = True
    On Error GoTo 0 ' Reset error handling to default
End Sub
```

### `On Error GoTo 0`

This statement disables any active error handler in the current procedure. It resets VBA back to its default behavior, which is to stop execution and display the standard error message. It's good practice to include this after you've successfully handled an error.
