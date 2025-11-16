# 61: Legacy Command Bars and Menus

Before the introduction of the Ribbon interface in Access 2007, all menus and toolbars were built using the **`CommandBars`** object model. 

While the Ribbon is the modern standard, the `CommandBars` model is still supported in Access for backward compatibility. You can still use it to create custom toolbars and menus, although they will be displayed in a special "Add-Ins" tab on the ribbon.

This is now considered a **legacy** feature, and for any new application, you should use RibbonX XML for UI customization. However, you may encounter `CommandBars` code in older databases.

## The `CommandBars` Object Model

-   `Application.CommandBars`: The collection of all command bars in the application.
-   `CommandBar`: A single toolbar or menu.
-   `CommandBarControls`: The collection of all controls on a command bar.
-   `CommandBarControl`: A single control, which can be a `CommandBarButton` or a `CommandBarPopup` (a sub-menu).

## Example: Creating a Custom Toolbar

This code will create a new toolbar with a single button that runs a VBA procedure.

```vba
Sub CreateCustomToolbar()
    Dim cb As CommandBar
    Dim ctl As CommandBarButton
    Dim toolbarName As String
    
    toolbarName = "MyCustomToolbar"
    
    ' --- Delete the old toolbar first if it exists ---
    On Error Resume Next
    Application.CommandBars(toolbarName).Delete
    On Error GoTo 0
    
    ' --- Create the new toolbar ---
    ' The last argument, True, makes it temporary (it disappears when Access closes)
    Set cb = Application.CommandBars.Add(Name:=toolbarName, Position:=msoBarTop, Temporary:=True)
    cb.Visible = True
    
    ' --- Add a button to the toolbar ---
    Set ctl = cb.Controls.Add(Type:=msoControlButton)
    
    With ctl
        .Style = msoButtonIconAndCaption ' Show both an icon and text
        .Caption = "Run Report"
        .FaceId = 59 ' A built-in icon ID (a smiley face)
        .TooltipText = "Click to run the monthly sales report."
        
        ' This is the most important part: it sets the macro to run.
        .OnAction = "=RunSalesReport()" ' Note the = sign and parentheses
    End With
    
    Set cb = Nothing
    Set ctl = Nothing
End Sub

' The public function that the button will call
Public Function RunSalesReport() As Boolean
    DoCmd.OpenReport "rptSales", acViewPreview
End Function
```

### How It Works

1.  We first delete any existing toolbar with the same name to ensure a clean start.
2.  `CommandBars.Add` creates the new toolbar. We can set its position (top, bottom, left, right).
3.  `cb.Controls.Add(Type:=msoControlButton)` adds a new button to the toolbar.
4.  We set the button's properties, like its `Caption` and `FaceId` (a number corresponding to a built-in icon).
5.  The `.OnAction` property is set to the name of a `Public Function` in a standard module. The name must be a string that starts with `=` and ends with `()`.

When you run `CreateCustomToolbar`, a new toolbar will appear. If you are using a modern version of Access with the ribbon, you will find this toolbar on the **`Add-Ins`** tab.

While functional, this method is outdated. **RibbonX is the preferred method** for all modern UI customization.
