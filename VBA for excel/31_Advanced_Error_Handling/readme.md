# 31: Advanced Error Handling

Beyond the basic `On Error GoTo Label`, you can create more sophisticated and specific error handling routines using the `Err` object and different `On Error` statements.

## The `Err` Object

When a run-time error occurs, VBA populates the global `Err` object with information about the error. You can use this object in your error handling block to understand what went wrong.

Key properties:
-   `Err.Number`: The unique integer number for the error (e.g., `9` for "Subscript out of range").
-   `Err.Description`: A string describing the error.
-   `Err.Source`: The project/object that raised the error.

After you have handled an error, you can reset the `Err` object using `Err.Clear`.

## `On Error GoTo [Label]` - Revisited

You can create a selective error handler that responds differently based on the error number.

```vba
Sub AdvancedErrorHandler()
    On Error GoTo ErrorHandler
    
    Dim x As Integer, y As Integer
    x = 10
    y = 0
    
    ' This will cause error 11: Division by zero
    Debug.Print x / y 
    
    ' This would cause error 6: Overflow
    ' Dim i As Integer
    ' i = 40000
    
    Exit Sub '-- IMPORTANT: Prevent falling into the handler

ErrorHandler:
    ' Check which error occurred
    Select Case Err.Number
        Case 11 ' Division by zero
            MsgBox "You cannot divide by zero!", vbCritical, "Calculation Error"
            ' You might want to resume execution at a different point
            Resume Next ' Be careful with this!
        
        Case 6 ' Overflow
            MsgBox "The number is too large for the variable type.", vbCritical, "Data Error"
            
        Case Else ' For all other errors
            MsgBox "An unexpected error occurred:" & vbCrLf & _
                   "Error #: " & Err.Number & vbCrLf & _
                   "Description: " & Err.Description, vbCritical, "General Error"
    End Select
    
    ' It's good practice to clear the error once handled
    Err.Clear
End Sub
```

## `On Error Resume Next`

This statement tells VBA to ignore an error and simply continue execution on the very next line. This is powerful but can be dangerous if used improperly, as it can hide problems in your code.

**When to use it:** Use it for a specific line of code where you *expect* an error might occur and it is safe to ignore it.

**Best Practice:** Always limit the scope of `On Error Resume Next`.

```vba
Sub ResumeNextExample()
    Dim ws As Worksheet
    Dim wsName As String
    wsName = "MySheet"
    
    ' Turn on error-ignoring just for this one operation
    On Error Resume Next
    Set ws = ThisWorkbook.Sheets(wsName)
    ' Turn error-handling back to default immediately after
    On Error GoTo 0
    
    ' Now, check if the operation succeeded
    If ws Is Nothing Then
        MsgBox "The sheet '" & wsName & "' does not exist."
    Else
        MsgBox "The sheet '" & wsName & "' was found successfully."
    End If
End Sub
```
In this example, if `Sheets(wsName)` causes an error (because the sheet doesn't exist), `ws` will remain `Nothing`. We can then check for this condition and react accordingly. This is a much safer way to use `On Error Resume Next` than just letting the code continue blindly.

## `On Error GoTo 0`

This statement disables any active error handler in the current procedure. It resets VBA to its default state, where any run-time error will halt execution and display the standard error message. You should use it after you have successfully handled an error or after a section where you used `On Error Resume Next`.
