# 62: Creating Custom Right-Click Menus

A custom right-click menu (also called a context menu or shortcut menu) can make your application much more user-friendly by providing relevant actions for the specific form or control the user is working with.

You can create these custom menus using the legacy `CommandBars` object model.

## The Process

1.  Write a VBA procedure that creates the command bar menu.
2.  The menu must be created as a **`Popup`** type.
3.  Add `CommandBarButton` controls to the popup menu.
4.  Assign the `.OnAction` property for each button to a public VBA function.
5.  In your form's Design View, set the `Shortcut Menu Bar` property of the form or a specific control to the name of your custom menu.

## Example: A Custom Menu for a Form

This example will create a right-click menu with two options: "Add New Record" and "Delete Current Record".

### 1. The Code to Create the Menu

Place this code in a **standard module**.

```vba
' In a Standard Module

Public Sub CreateFormShortcutMenu()
    Dim cb As CommandBar
    Dim ctl As CommandBarButton
    Dim menuName As String
    
    menuName = "MyFormMenu"
    
    ' Delete the old menu if it exists
    On Error Resume Next
    Application.CommandBars(menuName).Delete
    On Error GoTo 0
    
    ' Create a new command bar of type Popup
    Set cb = Application.CommandBars.Add(Name:=menuName, Position:=msoBarPopup, Temporary:=False)
    
    ' --- Add the "Add New" button ---
    Set ctl = cb.Controls.Add(Type:=msoControlButton)
    With ctl
        .Caption = "Add New Record"
        .OnAction = "=AddNewRecord()"
        .FaceId = 295 ' A built-in icon
    End With
    
    ' --- Add the "Delete" button ---
    Set ctl = cb.Controls.Add(Type:=msoControlButton)
    With ctl
        .Caption = "Delete Current Record"
        .OnAction = "=DeleteCurrentRecord()"
        .FaceId = 296
        .BeginGroup = True ' Puts a separator line above this item
    End With
    
    Set cb = Nothing
    Set ctl = Nothing
End Sub

' --- Action Functions ---
' These must be Public Functions in a standard module.

Public Function AddNewRecord() As Boolean
    DoCmd.GoToRecord , , acNewRec
End Function

Public Function DeleteCurrentRecord() As Boolean
    If MsgBox("Are you sure you want to delete this record?", vbYesNo + vbQuestion) = vbYes Then
        DoCmd.RunCommand acCmdDeleteRecord
    End If
End Function
```

### 2. Run the Creation Code

Run the `CreateFormShortcutMenu` sub once. This will create the menu and save it as part of the application's settings. Because we set `Temporary:=False`, it will persist after Access closes.

### 3. Assign the Menu to a Form

1.  Open the form you want to use the menu on in **Design View**.
2.  Open the Property Sheet (F4).
3.  Select the form itself.
4.  On the `Other` tab, find the **`Shortcut Menu Bar`** property.
5.  In the dropdown list, you should now see the name of your custom menu (`MyFormMenu`). Select it.
6.  (Optional) You can also assign the menu to a specific control (like a subform control) instead of the whole form.
7.  Save the form.

Now, when you open the form in Form View and right-click anywhere on it (that isn't a control with its own menu), your custom menu with "Add New Record" and "Delete Current Record" will appear.
