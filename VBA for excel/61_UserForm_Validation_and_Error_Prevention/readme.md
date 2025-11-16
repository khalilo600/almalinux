# 61: UserForm Validation and Error Prevention

When a user enters data into a UserForm, it's crucial to validate that data *before* you use it. This prevents errors in your code and ensures data integrity. Validation should happen when the user tries to submit the data (e.g., by clicking an "OK" or "Submit" button).

Another user-friendly technique is to prevent users from entering invalid data in the first place.

## 1. Validation on Submission

The most common method is to check all inputs when the user clicks the submit button. If any validation fails, you inform the user and cancel the submission process.

### Example

Consider a form with two textboxes, `txtName` and `txtAge`, and a submit button `btnSubmit`.

```vba
' In the UserForm's Code Module

Private Sub btnSubmit_Click()
    ' --- Validation Checks ---
    
    ' Check 1: Name cannot be empty
    If Trim(Me.txtName.Value) = "" Then
        MsgBox "The name field cannot be empty.", vbExclamation, "Validation Failed"
        Me.txtName.SetFocus ' Put the cursor back in the name field
        Exit Sub ' Cancel the submission
    End If
    
    ' Check 2: Age must be a number
    If Not IsNumeric(Me.txtAge.Value) Then
        MsgBox "The age field must be a valid number.", vbExclamation, "Validation Failed"
        Me.txtAge.SetFocus
        Exit Sub
    End If
    
    ' Check 3: Age must be within a reasonable range
    Dim age As Long
    age = CLng(Me.txtAge.Value)
    
    If age < 18 Or age > 99 Then
        MsgBox "Age must be between 18 and 99.", vbExclamation, "Validation Failed"
        Me.txtAge.SetFocus
        Exit Sub
    End If
    
    ' --- If all checks pass, proceed with the code ---
    MsgBox "Data is valid! Submitting...", vbInformation
    
    ' ... code to save the data ...
    
    Unload Me
End Sub
```

## 2. Proactive Validation (Preventing Bad Input)

You can use control events, like the `KeyPress` event of a textbox, to prevent the user from typing invalid characters.

### Example: Allowing Only Numbers in `txtAge`

This code will only allow the user to type digits (0-9) into the `txtAge` textbox.

```vba
' In the UserForm's Code Module

Private Sub txtAge_KeyPress(ByVal KeyAscii As MSForms.ReturnInteger)
    ' The KeyAscii is the ASCII value of the key that was pressed.
    
    ' ASCII values for digits '0' through '9' are 48 to 57.
    Select Case KeyAscii
        Case 48 To 57
            ' It's a number, so do nothing and allow the keypress.
        Case 8
            ' ASCII 8 is the Backspace key. Allow it.
        Case Else
            ' It's not a number or backspace, so cancel the keypress.
            KeyAscii = 0
            Beep ' Give the user some feedback
    End Select
End Sub
```

### How it Works

-   The `KeyPress` event fires for every key the user presses while the control has focus.
-   The `KeyAscii` argument contains the character code of the key.
-   By setting `KeyAscii = 0`, you effectively cancel the keypress, and the character does not appear in the textbox.
-   We explicitly allow the Backspace key (ASCII 8) so the user can still correct mistakes.

Combining both methods—proactive validation on keypress and a final check on submission—provides a robust and user-friendly experience.
