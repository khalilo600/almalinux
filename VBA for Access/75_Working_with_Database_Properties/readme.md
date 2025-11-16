# 75: Working with Database Properties

Similar to Excel's Document Properties, an Access database has a set of built-in and custom properties that you can use to store metadata about the database file.

This provides a simple, built-in way to store application-level settings or version information directly within the database file itself.

We will use **DAO (Data Access Objects)** to interact with these properties.

## The `Properties` Collection

-   `CurrentDb.Properties`: The collection of all database properties.
-   `Property`: A single property object with `.Name` and `.Value`.

There are two types of properties:
1.  **Built-in Properties:** These are created by the database engine automatically (e.g., "Connect", "Version"). You can read them but generally cannot change them.
2.  **Custom Properties:** These are properties that you create yourself. You can add, read, modify, and delete them.

## Example: Reading a Built-in Property

```vba
Sub ReadBuiltInProperty()
    Dim db As DAO.Database
    Dim prop As DAO.Property
    
    Set db = CurrentDb
    
    On Error Resume Next
    Set prop = db.Properties("Version")
    On Error GoTo 0
    
    If Not prop Is Nothing Then
        MsgBox "Access DB Version: " & prop.Value
    Else
        MsgBox "Version property not found."
    End If
    
    Set db = Nothing
End Sub
```

## Example: Creating and Using Custom Properties

This code shows how to create a custom property to store your application's version number, read it back, and delete it.

```vba
' Requires reference to DAO library

Sub CreateCustomProperty()
    Dim db As DAO.Database
    Dim prop As DAO.Property
    
    Set db = CurrentDb
    
    On Error GoTo ErrorHandler
    
    ' --- Create and Append the new property ---
    Set prop = db.CreateProperty("AppVersion", dbText, "1.0.0")
    db.Properties.Append prop
    
    MsgBox "Custom property 'AppVersion' created with value '1.0.0'."

CleanUp:
    Set db = Nothing
    Set prop = Nothing
    Exit Sub

ErrorHandler:
    If Err.Number = 3270 Then ' Property already exists
        MsgBox "Property already exists.", vbInformation
    Else
        MsgBox "Error: " & Err.Description, vbCritical
    End If
    Resume CleanUp
End Sub

Sub ReadCustomProperty()
    Dim propValue As Variant
    
    On Error Resume Next
    propValue = CurrentDb.Properties("AppVersion").Value
    On Error GoTo 0
    
    If IsEmpty(propValue) Then
        MsgBox "'AppVersion' property not found."
    Else
        MsgBox "Application Version is: " & propValue
    End If
End Sub

Sub DeleteCustomProperty()
    On Error Resume Next
    CurrentDb.Properties.Delete "AppVersion"
    On Error GoTo 0
    MsgBox "'AppVersion' property deleted (if it existed)."
End Sub
```

### Explanation

-   **`db.CreateProperty(Name, [Type], [Value])`**: This creates a new property object in memory. You must specify the name, data type (e.g., `dbText`, `dbLong`, `dbDate`), and an initial value.
-   **`db.Properties.Append prop`**: This is the crucial step that saves the new property to the database.
-   **Error Handling:** You must use an error handler when creating a property, because trying to `.Append` a property that already has the same name will cause a run-time error (3270).
-   **Accessing and Deleting:** You can access and delete properties from the collection by their name, just like any other collection.

Using database properties is a clean, self-contained way to store simple configuration data without needing to create a separate settings table.
