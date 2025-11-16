# 25: Advanced UserForm Techniques

Beyond the basics, there are several techniques that can make your UserForms more powerful and professional.

## 1. Tab Order

The tab order is the sequence in which the cursor moves from one control to another when the user presses the `Tab` key. A logical tab order is crucial for good user experience and accessibility.

**How to set it:**
1.  In the UserForm designer, go to `View` > `Tab Order`.
2.  A dialog will appear listing all the controls on the form.
3.  Select a control and use the `Move Up` and `Move Down` buttons to change its position in the sequence.
4.  The order you set is the order the `Tab` key will follow.

## 2. Dynamic Controls

Sometimes you don't know at design time how many controls you will need. For example, you might want to create a series of textboxes based on a number provided by the user. You can add controls to a form programmatically at runtime.

**Method:** Use the `Me.Controls.Add` method.

### Example

This code adds a specified number of labels and textboxes to a form when a button is clicked.

```vba
' In a UserForm's Code Module

Private Sub btnCreateControls_Click()
    Dim i As Integer
    Dim numToCreate As Integer
    Dim newLabel As MSForms.Label
    Dim newTextBox As MSForms.TextBox
    
    numToCreate = 5
    
    For i = 1 To numToCreate
        ' Create a new Label
        Set newLabel = Me.Controls.Add("Forms.Label.1")
        With newLabel
            .Caption = "Field " & i & ":"
            .Left = 10
            .Top = 10 + ((i - 1) * 30) ' Position it vertically
        End With
        
        ' Create a new TextBox
        Set newTextBox = Me.Controls.Add("Forms.TextBox.1")
        With newTextBox
            .Name = "txtDynamic" & i ' Give it a unique name
            .Left = 70
            .Top = 10 + ((i - 1) * 30)
            .Width = 150
        End With
    Next i
End Sub
```
**Note:** Working with events for dynamically created controls requires more advanced techniques using Class Modules, which are covered in a later topic.

## 3. Passing Values To and From a Form

A common need is to open a form, have the user make selections, and then have the main code access those selections after the form closes.

One simple way to do this is to create **Public variables** or **Public properties** in the form's code.

### Example using a Public Variable

1.  Design a form (`UserForm1`) with a `ListBox` (`ListBox1`) and a `CommandButton` (`btnOK`).
2.  In the **UserForm's code module**, declare a public variable and hide the form instead of unloading it.

```vba
' In UserForm1 Code Module
Public SelectedItem As String

Private Sub UserForm_Initialize()
    Me.ListBox1.AddItem "Choice A"
    Me.ListBox1.AddItem "Choice B"
    Me.ListBox1.AddItem "Choice C"
End Sub

Private Sub btnOK_Click()
    If Me.ListBox1.ListIndex = -1 Then ' Nothing selected
        MsgBox "Please select an item."
        Exit Sub
    End If
    
    ' Store the selected value in the public variable
    SelectedItem = Me.ListBox1.Value
    
    ' Hide the form so the calling code can resume
    Me.Hide
End Sub
```

3.  In a **standard module**, use the following code to show the form and retrieve the value.

```vba
' In a Standard Module
Sub GetValueFromForm()
    ' Show the form
    UserForm1.Show
    
    ' After the form is hidden, the code here continues
    
    ' Check if a value was selected
    If UserForm1.SelectedItem <> "" Then
        MsgBox "You chose: " & UserForm1.SelectedItem
    Else
        MsgBox "You didn't choose anything."
    End If
    
    ' Unload the form completely now that we are done with it
    Unload UserForm1
End Sub
```
