# 87: Working with the Navigation Pane

The Navigation Pane is the panel on the left side of the Access window that displays all your database objects (tables, queries, forms, etc.). While users typically interact with it manually, you can control it to some extent with VBA.

## Key `DoCmd` Methods

-   **`DoCmd.SelectObject(ObjectType, [ObjectName], [InNavigationPane])`**: This method selects an object in the Navigation Pane. Setting the `InNavigationPane` argument to `True` gives the object focus in the pane itself, without necessarily opening it.

-   **`DoCmd.NavigateTo(Category, [Group])`**: This allows you to change the category that is currently displayed in the Navigation Pane (e.g., switching from "Object Type" to a custom group you have created).

-   **`DoCmd.RunCommand acCmdHidePane` / `acCmdUnhidePane`**: These commands can be used to programmatically show or hide the Navigation Pane.

## Example 1: Selecting an Object

This code will find and select the form `frmCustomers` in the Navigation Pane.

```vba
Sub SelectFormInNavPane()
    On Error Resume Next
    
    ' Select the frmCustomers object in the navigation pane
    DoCmd.SelectObject acForm, "frmCustomers", True
    
    If Err.Number <> 0 Then
        MsgBox "Could not find the object 'frmCustomers'."
    End If
End Sub
```

## Example 2: Hiding and Showing the Pane

This is useful for creating a "kiosk" mode where you want to maximize screen real estate and prevent users from accessing database objects directly.

```vba
Sub ToggleNavigationPane()
    ' Check if the pane is currently visible by checking the width
    If Application.GetOption("Show Navigation Pane") Then
        ' Hide the pane
        DoCmd.RunCommand acCmdHidePane
        Debug.Print "Navigation Pane hidden."
    Else
        ' Show the pane
        DoCmd.RunCommand acCmdUnhidePane
        Debug.Print "Navigation Pane shown."
    End If
End Sub
```

## Example 3: Changing the Navigation Category

If you have created custom categories in your Navigation Pane, you can switch between them.

```vba
Sub SwitchNavCategory()
    ' Switch to the built-in "Object Type" category
    DoCmd.NavigateTo "Object Type"
    
    ' Switch to a custom category you have created
    ' DoCmd.NavigateTo "My Custom Category"
End Sub
```

## Locking the Navigation Pane

While not a VBA method, the most effective way to prevent users from interacting with the Navigation Pane is to disable it in the application's startup options.

1.  Go to `File > Options > Current Database`.
2.  Uncheck the box for **`Display Navigation Pane`**.
3.  (Optional) Click the `Navigation Options...` button and also uncheck `Show Hidden Objects` and `Show System Objects` to further lock it down.

When you combine these startup options with a custom ribbon and a startup form, you can effectively hide the entire default Access interface from the end-user, providing a fully customized application experience.
