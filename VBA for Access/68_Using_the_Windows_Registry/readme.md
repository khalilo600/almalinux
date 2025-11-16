# 68: Using the Windows Registry

The **Windows Registry** is a hierarchical database that stores low-level settings for the Windows operating system and for applications installed on it.

VBA can read from and write to the registry. This can be used as a way to store application settings that persist between sessions and are specific to the current user, rather than being stored in the database file itself.

**WARNING:** The Registry is a critical component of Windows. Incorrectly modifying it can cause severe system instability or prevent Windows from starting. **Always be extremely careful** when writing to the registry, and always back up any key before you change it. For most application settings, using a local table or custom document properties is a safer alternative.

## Using `WScript.Shell`

The easiest and safest way to interact with the registry from VBA is by using the `WScript.Shell` object, which is part of the Windows Script Host library.

**Methods:**
-   `RegWrite(Name, Value, [Type])`: Writes a key or value.
-   `RegRead(Name)`: Reads a key or value.
-   `RegDelete(Name)`: Deletes a key or value.

## The Registry Structure

The registry has several root hives, but your application settings should almost always be stored under:

`HKEY_CURRENT_USER\Software\YourCompanyName\YourAppName\`

Storing settings here ensures that they are specific to the current user and that your application does not require administrator rights to save its settings.

## Example: Saving and Reading a Form's Position

This code will save the last known position of a form to the registry when it closes, and read that position from the registry when it opens.

```vba
' In a Standard Module

Const REG_KEY_PATH As String = "HKEY_CURRENT_USER\Software\MyCompany\MyApp\Settings\"

Public Sub SaveSetting(ByVal valueName As String, ByVal value As Variant)
    Dim shell As Object
    Set shell = CreateObject("WScript.Shell")
    shell.RegWrite REG_KEY_PATH & valueName, value, "REG_SZ"
    Set shell = Nothing
End Sub

Public Function ReadSetting(ByVal valueName As String, ByVal defaultValue As Variant) As Variant
    Dim shell As Object
    Set shell = CreateObject("WScript.Shell")
    On Error Resume Next
    ReadSetting = shell.RegRead(REG_KEY_PATH & valueName)
    If Err.Number <> 0 Then
        ReadSetting = defaultValue ' Return a default if the key doesn't exist
    End If
    On Error GoTo 0
    Set shell = Nothing
End Function

' In the code module for a form named "frmMain"

Private Sub Form_Load()
    ' When the form loads, try to read the last saved position
    Dim lastTop As Variant
    Dim lastLeft As Variant
    
    lastTop = ReadSetting("MainFormTop", 1000) ' Default to 1000 twips
    lastLeft = ReadSetting("MainFormLeft", 1000)
    
    ' Move the form to the last saved position
    Me.Move Left:=lastLeft, Top:=lastTop
End Sub

Private Sub Form_Unload(Cancel As Integer)
    ' When the form unloads, save its current position to the registry
    SaveSetting "MainFormTop", Me.WindowTop
    SaveSetting "MainFormLeft", Me.WindowLeft
End Sub

' In a standard module, a sub to clean up the keys
Public Sub DeleteSettings()
    Dim shell As Object
    Set shell = CreateObject("WScript.Shell")
    On Error Resume Next
    ' The path must end in a backslash to delete the key
    shell.RegDelete REG_KEY_PATH
    On Error GoTo 0
    MsgBox "Settings deleted."
    Set shell = Nothing
End Sub
```

### How It Works

1.  We create two helper functions, `SaveSetting` and `ReadSetting`, that handle the interaction with the `WScript.Shell` object and provide a single, consistent path for our application's settings.
2.  In the form's `Unload` event, we call `SaveSetting` to store the form's current `WindowTop` and `WindowLeft` properties.
3.  In the form's `Load` event, we call `ReadSetting` to retrieve those saved values. Our `ReadSetting` function includes a `defaultValue` argument, which is crucial in case this is the first time the application is run and the registry keys do not exist yet.
4.  We then use the `Me.Move` method to position the form.

This provides a seamless experience for the user, as the application appears to remember where they last placed their windows.
