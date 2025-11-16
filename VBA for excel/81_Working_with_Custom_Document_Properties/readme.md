# 81: Working with Custom Document Properties

Document Properties are metadata fields stored within an Excel file. They include built-in properties like `Author`, `Title`, and `Subject`, but you can also create your own **Custom Document Properties**.

This is an excellent way to store simple configuration settings or application state information directly within the workbook, without needing to use a hidden worksheet.

## The `CustomDocumentProperties` Collection

You access these properties through `ThisWorkbook.CustomDocumentProperties`.

## Example: Storing and Retrieving Application Settings

This example shows how to create, read, modify, and delete custom properties to store a version number and a last-updated timestamp for your application.

```vba
Sub ManageCustomProperties()
    Dim props As DocumentProperties
    Set props = ThisWorkbook.CustomDocumentProperties
    
    Dim propName As String
    propName = "AppVersion"
    
    ' --- Add or Edit a Property ---
    ' We need an error handler because trying to add a property that
    ' already exists will cause an error.
    On Error Resume Next
    props.Add Name:=propName, _
              LinkToContent:=False, _
              Type:=msoPropertyTypeString, _
              Value:="1.0.0"
              
    ' If it already existed, the .Add method failed, so now we just set the value.
    If Err.Number <> 0 Then
        props(propName).Value = "1.0.1" ' Update the value
    End If
    On Error GoTo 0
    
    ' Add another property for the last update time
    On Error Resume Next
    props.Add "LastUpdate", False, msoPropertyTypeDate, Now()
    If Err.Number <> 0 Then
        props("LastUpdate").Value = Now()
    End If
    On Error GoTo 0
    
    MsgBox "Properties have been added/updated."
End Sub

Sub ReadCustomProperties()
    Dim props As DocumentProperties
    Set props = ThisWorkbook.CustomDocumentProperties
    Dim propValue As Variant
    
    On Error Resume Next
    propValue = props("AppVersion").Value
    On Error GoTo 0
    
    If IsEmpty(propValue) Then
        MsgBox "The 'AppVersion' property does not exist."
    Else
        MsgBox "Application Version: " & propValue
    End If
    
    ' Read the date property
    propValue = Empty
    On Error Resume Next
    propValue = props("LastUpdate").Value
    On Error GoTo 0
    MsgBox "Last Updated: " & propValue
End Sub

Sub DeleteCustomProperty()
    On Error Resume Next
    ThisWorkbook.CustomDocumentProperties("AppVersion").Delete
    On Error GoTo 0
    MsgBox "'AppVersion' property has been deleted (if it existed)."
End Sub
```

### Explanation

-   **`CustomDocumentProperties.Add`**: This method adds a new property.
    -   `Name`: The unique name for your property.
    -   `LinkToContent`: If `True`, the property is linked to the value of a named range. If `False` (most common for VBA), it stores a static value.
    -   `Type`: The data type, such as `msoPropertyTypeString`, `msoPropertyTypeNumber`, `msoPropertyTypeDate`, or `msoPropertyTypeBoolean`.
    -   `Value`: The initial value for the property.
-   **Error Handling:** The code uses `On Error Resume Next` because `.Add` will fail if the property already exists. The standard pattern is to try to add it, and if that fails, assume it exists and just set its `.Value`.
-   **Accessing a Property:** You access a property by its name, like a `Collection` or `Dictionary`: `props("AppVersion").Value`.
-   **`.Delete`**: This method removes the property.

### Where to See Them

You can view these properties manually in Excel by going to `File > Info > Properties > Advanced Properties`, and then clicking on the `Custom` tab.

Using custom document properties is a clean and professional way to make your workbook self-contained, carrying its own settings along with its data and code.
