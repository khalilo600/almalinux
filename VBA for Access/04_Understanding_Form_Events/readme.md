# 04: Understanding Form Events

Access is an **event-driven** application. Most of your VBA code will be written inside **event procedures**—subroutines that run automatically when a specific event occurs on a form, report, or control.

Understanding the sequence of these events is crucial for writing correct and efficient code.

## Key Form Events (in order of execution)

Here are the most important events in the lifecycle of a form:

1.  **`Open`**: Fires when the form is opened, but *before* the first record is loaded. This is a good place to do setup that doesn't depend on the data (e.g., positioning the form).

2.  **`Load`**: Fires *after* `Open`, when the form has loaded its source records. You can access the form's recordset here. This is a common place to apply filters or prepare the form.

3.  **`Resize`**: Fires whenever the form is resized.

4.  **`Current`**: This is one of the most important events. It fires whenever the focus moves to a different record, including when the form first loads. This is the perfect place to update calculations or controls that depend on the data in the *current* record.

5.  **`Unload`**: Fires when the form is about to be closed, but before it is removed from the screen. You can `Cancel` this event to prevent the form from closing.

6.  **`Close`**: Fires after `Unload`, as the form is finally closed and removed from memory.

## Key Data Events

These events are critical for data validation and managing changes.

1.  **`BeforeUpdate`**: Fires when a changed record is about to be saved (i.e., when the user tries to move to another record or close the form after changing data). This is the **most important event for data validation**. You can check the new values and, if they are invalid, set `Cancel = True` to prevent the save and show an error message.

2.  **`AfterUpdate`**: Fires *after* the changed data has been saved to the table. This is a good place to log changes or update other parts of the UI.

## Key Control Events

-   **`Click`**: Fires when a user clicks a control (most common for command buttons).
-   **`DblClick`**: Fires when a user double-clicks a control.
-   **`Change`**: Fires for a text box or combo box every time a character is typed. Use with caution as it fires very frequently.
-   **`AfterUpdate`** (for controls): Fires when you select a value from a combo box or list box, or when you leave a text box whose value has changed. This is much more useful than `Change` for validation and triggering actions.
-   **`GotFocus` / `LostFocus`**: Fire when a control gains or loses the focus.

## Example: A Typical Form Workflow

```vba
' In the code module for a form named "frmEmployees"

' When the form first loads, prepare it.
Private Sub Form_Load()
    Me.Caption = "Employee Data Entry"
    Debug.Print "Form loaded."
End Sub

' Every time we move to a new employee record...
Private Sub Form_Current()
    ' ...update a label to show their full name.
    Me.lblFullName.Caption = Me.txtFirstName & " " & Me.txtLastName
    Debug.Print "Current record is EmployeeID: " & Me.txtEmployeeID
End Sub

' When the user is about to save changes to an employee...
Private Sub Form_BeforeUpdate(Cancel As Integer)
    ' ...validate the data.
    If IsNull(Me.txtFirstName) Or Me.txtFirstName = "" Then
        MsgBox "First Name cannot be empty!", vbCritical, "Validation Failed"
        Me.txtFirstName.SetFocus ' Put the cursor in the problem field
        Cancel = True ' IMPORTANT: This stops the record from being saved.
    End If
End Sub

' When the user clicks the "Close" button...
Private Sub btnClose_Click()
    ' ...run the command to close the form.
    DoCmd.Close acForm, Me.Name
End Sub
```
