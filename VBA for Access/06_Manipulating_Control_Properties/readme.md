# 06: Manipulating Control Properties

Once you have a reference to a control on a form, you can read and change its properties using VBA. This allows you to create dynamic, responsive user interfaces.

You can change a control's value, its appearance (color, visibility), and its behavior (enabled/disabled).

## The `Value` Property

This is the most common property. It represents the data contained within the control.

-   For a `TextBox`, it's the text the user typed.
-   For a `ComboBox`, it's the value of the selected item.
-   For a `CheckBox` or `OptionButton`, it's `True` or `False`.

```vba
' In a Form's module

Private Sub btnProcess_Click()
    ' Get a value from a text box
    Dim userName As String
    userName = Me.txtUserName.Value
    
    ' Set the value of another text box
    Me.txtLog.Value = "Processing user: " & userName
    
    ' Set the value of a check box
    Me.chkIsProcessed.Value = True
End Sub
```
**Note:** `.Value` is the default property for many controls, so you can often omit it (e.g., `Me.txtUserName`), but being explicit is clearer.

## Appearance Properties

You can change how a control looks in response to events or data.

-   **`.Visible` (Boolean):** Hides or shows a control.
-   **`.ForeColor` (Long):** The color of the text.
-   **`.BackColor` (Long):** The background color of the control.
-   **`.FontBold` (Boolean):** Makes the text bold.
-   **`.Caption` (String):** The visible text on a `Label` or `CommandButton`.

**Example:** Highlight a negative balance in red.

```vba
' In a Form's module, in the Form_Current event

Private Sub Form_Current()
    Dim balance As Currency
    balance = Me.txtBalance.Value
    
    If balance < 0 Then
        ' If balance is negative, make the text red and bold
        Me.txtBalance.ForeColor = vbRed
        Me.txtBalance.FontBold = True
    Else
        ' Otherwise, set it back to the default (black, not bold)
        Me.txtBalance.ForeColor = vbBlack
        Me.txtBalance.FontBold = False
    End If
End Sub
```

## Behavior Properties

You can enable or disable controls to guide the user and prevent invalid actions.

-   **`.Enabled` (Boolean):** If `False`, the control is visible but grayed out and cannot be interacted with.
-   **`.Locked` (Boolean):** If `True`, the user can see the data in the control but cannot change it. The control is not grayed out.

**Example:** Enable a "Save" button only after the user has agreed to the terms.

```vba
' In a Form's module

' The form starts with the Save button disabled
Private Sub Form_Load()
    Me.btnSave.Enabled = False
End Sub

' When the user checks the "Agree to Terms" checkbox...
Private Sub chkAgreeToTerms_Click()
    ' ...enable the Save button if the box is checked.
    If Me.chkAgreeToTerms.Value = True Then
        Me.btnSave.Enabled = True
    Else
        Me.btnSave.Enabled = False
    End If
End Sub

Private Sub btnSave_Click()
    ' This code can only run if the button is enabled
    MsgBox "Saving data..."
End Sub
```
By manipulating these properties in response to form and control events, you can transform a static form into a dynamic and interactive application.
