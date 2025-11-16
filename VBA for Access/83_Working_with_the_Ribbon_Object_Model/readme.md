# 83: Working with the Ribbon Object Model

When you create a custom ribbon using XML, the XML is loaded once when the application starts. After that, you cannot directly "push" changes to the ribbon (e.g., change a button's label or enable/disable it).

Instead, the ribbon works on a **callback** system. You need to tell the ribbon that one of its controls is "dirty" and needs to be updated. The ribbon will then call back into your VBA code to get the new state (e.g., the new label or the new enabled status).

To do this, you must first get a reference to the ribbon object itself.

## Capturing the Ribbon Object

1.  **Add the `onLoad` Callback to your XML:**
    In your `USysRibbons` table, modify the `<customUI>` tag in your XML to include the `onLoad` attribute. This attribute specifies the name of a VBA procedure that will run automatically as soon as the ribbon is loaded.

    ```xml
    <customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui" onLoad="OnRibbonLoad">
    ```

2.  **Create a Public Variable for the Ribbon:**
    In a **standard module**, declare a `Public` variable that will hold the ribbon object.

    ```vba
    ' In a Standard Module (e.g., modRibbon)

    Public g_ribbon As IRibbonUI
    ```

3.  **Implement the `onLoad` Callback:**
    In the same standard module, create the `onLoad` subroutine. Access will automatically pass the ribbon object to this procedure. Your job is to save that object into your global variable.

    ```vba
    ' In a Standard Module (e.g., modRibbon)

    Public g_ribbon As IRibbonUI

    ' This callback runs when the ribbon is first loaded
    Public Sub OnRibbonLoad(ByVal ribbon As IRibbonUI)
        ' Save the ribbon object to our global variable
        Set g_ribbon = ribbon
        
        Debug.Print "Ribbon object has been captured."
    End Sub
    ```

### How It Works

-   When the application starts, Access reads your custom XML.
-   It sees the `onLoad="OnRibbonLoad"` attribute.
-   It creates the ribbon UI object.
-   It then calls your `OnRibbonLoad` procedure and passes that UI object as the `ribbon` argument.
-   Your code saves this object to the global `g_ribbon` variable.

Now, the `g_ribbon` variable holds a reference to the live ribbon and can be used from anywhere in your application to interact with it.

## Using the Ribbon Object

The primary use for the ribbon object is to invalidate controls, which forces them to refresh. This is covered in the next topic.

**Important:** You must close and reopen the database for the `onLoad` callback to fire and capture the ribbon object.

### Checking if the Ribbon is Loaded

It's good practice to create a helper function to check if your global ribbon variable has been successfully set before you try to use it.

```vba
' In the same standard module

Public Function IsRibbonLoaded() As Boolean
    IsRibbonLoaded = (Not g_ribbon Is Nothing)
End Function

Sub TestRibbon()
    If IsRibbonLoaded() Then
        MsgBox "The ribbon object is available and ready to use."
    Else
        MsgBox "The ribbon object has not been captured. Please restart the application."
    End If
End Sub
```
