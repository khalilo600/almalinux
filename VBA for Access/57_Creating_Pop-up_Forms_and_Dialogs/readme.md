# 57: Creating Pop-up Forms and Dialogs

In Access, you can open forms in different window modes. The standard mode is a normal, overlapping window. However, you can also open forms as **Pop-up** or **Modal** dialogs.

-   **Pop-up Form:** A form that stays on top of all other Access windows. The user can still interact with other windows if the pop-up form is not modal.
-   **Modal Form:** A form that takes complete focus. The user **cannot** interact with any other part of the application until the modal form is closed. This is perfect for custom dialog boxes that require a user's immediate attention and response.

## Setting Form Properties

You can set these properties in the form's Design View:
1.  Select the form itself.
2.  In the Property Sheet, go to the `Other` tab.
3.  Set **`PopUp`** to `Yes`.
4.  Set **`Modal`** to `Yes`.

When both are set to `Yes`, you have a true dialog form.

## Opening a Form as a Dialog

A better way to open a form as a dialog is to use the `WindowMode` argument of the `DoCmd.OpenForm` method. This allows you to use the same form as either a normal form or a dialog box depending on the context.

`DoCmd.OpenForm "MyForm", WindowMode:=acDialog`

When you open a form using `acDialog`, two important things happen:
1.  The form is opened as both Pop-up and Modal.
2.  The VBA code that called `OpenForm` **pauses** and waits until the dialog form is either closed or hidden.

This second point is extremely powerful, as it allows you to get values back from the dialog form after the user has finished with it.

## Example: A Custom Message Box

Let's create a custom dialog form that asks a question and returns the user's choice.

**1. Design the Dialog Form (`frmConfirm`):**
-   Set its `PopUp` and `Modal` properties to `Yes`.
-   Add a `Label` named `lblMessage`.
-   Add two `Command Button`s: `btnYes` and `btnNo`.

**2. Code for the Dialog Form (`frmConfirm`):**

```vba
' In the code module for frmConfirm

' Public variable to hold the return value
Public UserResponse As VbMsgBoxResult

' When the form loads, default the response to No
Private Sub Form_Load()
    UserResponse = vbNo
End Sub

Private Sub btnYes_Click()
    UserResponse = vbYes
    Me.Visible = False ' Hide the form to resume the calling code
End Sub

Private Sub btnNo_Click()
    UserResponse = vbNo
    Me.Visible = False
End Sub
```
**Key Idea:** We don't `Unload` the form. We just hide it (`Me.Visible = False`). This keeps it in memory so the calling code can read its `UserResponse` property.

**3. Code to Call the Dialog:**

```vba
' In any other form or module

Sub AskCustomQuestion()
    ' Open the form as a dialog, which pauses this code
    DoCmd.OpenForm "frmConfirm", WindowMode:=acDialog
    
    ' --- The code resumes here after the dialog form is hidden ---
    
    ' Check if the form is still open (it should be, just hidden)
    If IsLoaded("frmConfirm") Then
        ' Check the public variable on the form to see what the user clicked
        If Forms!frmConfirm.UserResponse = vbYes Then
            MsgBox "The user clicked Yes!"
        Else
            MsgBox "The user clicked No."
        End If
        
        ' Now we can close the form completely
        DoCmd.Close acForm, "frmConfirm"
    End If
End Sub

' Helper function
Public Function IsLoaded(ByVal formName As String) As Boolean
    IsLoaded = (SysCmd(acSysCmdGetObjectState, acForm, formName) <> 0)
End Function
```

This pattern allows you to create rich, complex dialog boxes that go far beyond the capabilities of the standard `MsgBox` function.
