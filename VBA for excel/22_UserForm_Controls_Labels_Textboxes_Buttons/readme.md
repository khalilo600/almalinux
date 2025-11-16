# 22: UserForm Controls (Labels, TextBoxes, Buttons)

Controls are the building blocks of a UserForm. The most fundamental controls are `Label`, `TextBox`, and `CommandButton`.

-   **Label:** Displays static text. Used for titles, instructions, or labeling other controls.
-   **TextBox:** Allows the user to type in text.
-   **CommandButton:** A clickable button that performs an action.

## Control Properties

After adding a control to your form from the Toolbox, you should always set its properties in the **Properties Window (F4)**.

-   **(Name):** The name you use to refer to the control in your VBA code. Use a prefix like `lbl` for Label, `txt` for TextBox, and `btn` for CommandButton (e.g., `txtName`, `btnSubmit`).
-   **Caption:** The visible text displayed on a Label or CommandButton.
-   **Value / Text:** The content of a TextBox. `Value` is the default property.

## Example: A Simple Data Entry Form

Let's create a form that takes a user's name from a TextBox and writes it to cell A1 when a button is clicked.

### 1. Design the Form

1.  Insert a new UserForm.
2.  Change the form's `Caption` to "Data Entry".
3.  Add a `Label` control. Set its `Caption` to "Please enter your name:".
4.  Add a `TextBox` control below the label. Set its `(Name)` to `txtName` and clear its `Text` property so it's empty.
5.  Add a `CommandButton`. Set its `(Name)` to `btnSubmit` and its `Caption` to "Submit".
6.  Add a second `CommandButton`. Set its `(Name)` to `btnCancel` and its `Caption` to "Cancel".

Your form should look something like this:

```
┌───────────────────┐
│ Data Entry        │
├───────────────────┤
│ Please enter your name: │
│ [ txtName        ]│
│                   │
│ [ Submit ] [ Cancel ] │
└───────────────────┘
```

### 2. Write the Code

Double-click on each button to open the form's code window and add the following code.

```vba
' In the UserForm's Code Module

Private Sub btnSubmit_Click()
    Dim userName As String
    
    ' Get the value from the TextBox
    userName = Me.txtName.Value
    
    ' Check if the user entered anything
    If userName = "" Then
        MsgBox "Please enter a name.", vbExclamation
        Exit Sub
    End If
    
    ' Write the name to cell A1 of the active sheet
    ActiveSheet.Range("A1").Value = userName
    
    ' Give feedback to the user
    MsgBox "Thank you, " & userName & "! Your name has been saved."
    
    ' Clear the textbox for the next entry
    Me.txtName.Value = ""
    
    ' Optional: Close the form after submission
    ' Unload Me
End Sub

Private Sub btnCancel_Click()
    ' Close the form
    Unload Me
End Sub
```

### 3. Show the Form

In a **standard module**, create the sub to launch the form.

```vba
' In a Standard Module
Sub ShowDataEntryForm()
    UserForm1.Show
End Sub
```

Now, run `ShowDataEntryForm`. You can now enter a name, click Submit, and see the value appear in cell A1.
