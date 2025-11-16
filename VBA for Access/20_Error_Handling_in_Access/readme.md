# 20: Error Handling in Access

Proper error handling is essential for creating robust, professional Access applications. An unhandled error will halt your code and present the user with a confusing, often intimidating, error message.

An error handler is a block of code that runs only when a run-time error occurs. It allows you to manage the error gracefully, log the details, and inform the user in a friendly way.

## The Standard Error Handling Block

The `On Error GoTo [Label]` statement is the foundation of error handling in VBA.

**The Template:**

```vba
Public Sub MyProcedure()
    ' 1. At the top of the procedure, turn on the error handler
    On Error GoTo ErrorHandler
    
    ' ...
    ' Your normal procedure code goes here.
    ' ...
    
' 2. Before the handler, have a clean exit point
CleanExit:
    ' Clean up any objects here
    Exit Sub

' 3. The error handling block at the bottom
ErrorHandler:
    Dim errorMsg As String
    errorMsg = "An unexpected error occurred." & vbCrLf & vbCrLf & _
               "Procedure: MyProcedure" & vbCrLf & _
               "Error #: " & Err.Number & vbCrLf & _
               "Description: " & Err.Description
               
    ' Show a friendly message to the user
    MsgBox errorMsg, vbCritical, "Application Error"
    
    ' Log the error to a table or file (optional but recommended)
    ' WriteLog "MyProcedure", Err.Number, Err.Description
    
    ' 4. Resume execution at the cleanup point
    Resume CleanExit
End Sub
```

### Explanation

1.  **`On Error GoTo ErrorHandler`**: This tells VBA that if an error occurs anywhere from this point forward, it should immediately jump to the code block labeled `ErrorHandler:`.
2.  **`CleanExit:`**: This label marks a clean exit point. The `Exit Sub` line is crucial to prevent your code from "falling into" the error handler block during a normal, error-free run.
3.  **`ErrorHandler:`**: This is the block that only runs when an error has occurred. Here, you can use the global `Err` object (`Err.Number`, `Err.Description`) to get information about what went wrong.
4.  **`Resume CleanExit`**: After you have logged the error and notified the user, `Resume` tells VBA where to continue execution. Resuming at the cleanup block ensures that any object variables are properly closed and set to `Nothing` before the procedure exits.

## Common Access-Specific Errors to Handle

While you can't anticipate every error, you can write specific code to handle common ones.

-   **Error 3021: No Current Record:** Occurs if you try to access a value from an empty recordset (`rs.RecordCount = 0`). You should always check `rs.EOF` or `rs.RecordCount` before trying to read from a recordset.

-   **Error 2501: The OpenForm action was canceled:** Occurs if you have code in a form's `Open` or `Load` event that sets `Cancel = True`. Your calling procedure should be prepared for this.

-   **Error 7777: The record has been changed by another user:** This is a classic concurrency error in a multi-user environment. You might try to `.Edit` a record that someone else has just changed. Your error handler could gracefully inform the user and requery the form (`Me.Requery`) to show the latest data.

-   **Data Entry Errors:** If a user enters text into a field bound to a number, you'll get a type mismatch error. This is best handled with the `Form_Error` event, which is specifically designed to trap data-level errors on a form.

By implementing a standard error handler in every non-trivial procedure, you make your application dramatically more stable and user-friendly.
