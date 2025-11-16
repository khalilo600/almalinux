# 21: The `Form_Error` Event

In addition to the standard `On Error GoTo` block, Access forms have a special event called `Form_Error`. This event is specifically designed to intercept and manage data and database errors that occur on a bound form.

This event fires whenever Access would normally display its own default error message for issues like:
-   Data type mismatches (e.g., entering text into a number field).
-   Key violations (e.g., trying to enter a duplicate primary key).
-   Validation rule violations (defined at the table level).
-   Locked records in a multi-user environment.

Using the `Form_Error` event allows you to replace Access's generic, often confusing error messages with your own user-friendly ones.

## Syntax

```vba
Private Sub Form_Error(DataErr As Integer, Response As Integer)
    ' Your code goes here
End Sub
```

-   **`DataErr`**: The error number for the error that occurred. You can use this in a `Select Case` block to identify the specific error.
-   **`Response`**: This is the crucial argument. You set its value to tell Access what to do next.
    -   `acDataErrContinue`: (Default) Tells Access to proceed with its own default error message. If you don't write any code in the event, this is what happens.
    -   `acDataErrDisplay`: Tells Access that you have displayed your own custom message, and it should not show its default message.

## Example: Handling Common Data Errors

This example provides custom messages for a duplicate key error and a validation rule violation.

```vba
' In a form's code module

Private Sub Form_Error(DataErr As Integer, Response As Integer)
    ' --- Identify the error and provide a custom message ---
    Select Case DataErr
        Case 3022 ' Duplicate value in a unique index (e.g., primary key)
            MsgBox "Cannot save the record. The value you entered for the primary key already exists.", _
                   vbCritical, "Duplicate Record"
            ' Set the focus to the control causing the error, if known
            ' Me.txtMyPrimaryKey.SetFocus
            
        Case 3314 ' Field can't contain a Null value
            MsgBox "This field cannot be left empty. Please provide a value.", _
                   vbCritical, "Required Field"
                   
        Case 2113 ' The value you entered isn't valid for this field (e.g., text in a number field)
            MsgBox "The value you entered is not the correct data type for this field.", _
                   vbCritical, "Invalid Data Type"

        Case Else ' For all other errors
            MsgBox "An unexpected data error occurred." & vbCrLf & _
                   "Error #: " & DataErr, vbExclamation, "Data Error"
    End Select
    
    ' --- Tell Access that we have handled the message ---
    Response = acDataErrDisplay
End Sub
```

### How It Works

1.  A user tries to save a record with invalid data (e.g., they leave a required field blank).
2.  The database engine generates an error (e.g., error 3314).
3.  The `Form_Error` event on the form is triggered, and the error number is passed to the `DataErr` argument.
4.  Our `Select Case` block identifies the error number.
5.  We display our own, user-friendly message box explaining the problem in plain language.
6.  We set `Response = acDataErrDisplay`. This tells Access, "I've shown my own message, so you don't need to show yours."
7.  The user is returned to the form, and the invalid data is not saved, allowing them to correct their mistake.

Using `Form_Error` is a hallmark of a professional and polished Access application.
