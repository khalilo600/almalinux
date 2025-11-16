# 71: Working with the VBE in Code

Using the **Visual Basic Extensibility** library, your VBA code can programmatically interact with the Visual Basic Editor (VBE) itself. This allows you to do things like create new modules, add code to forms, or list all the procedures in your project.

**WARNING:** This is a powerful but dangerous feature. It requires changing a security setting and can easily corrupt your project if used incorrectly. It is intended for building developer tools, not for standard application logic.

## Enabling Programmatic Access

1.  In Access, go to `File > Options > Trust Center > Trust Center Settings...`.
2.  Go to the `Macro Settings` tab.
3.  Check the box for **`Trust access to the VBA project object model`**. This setting is required.

## Setting the Reference

1.  In the VBE (`Alt+F11`), go to `Tools > References...`.
2.  Check the box for **`Microsoft Visual Basic for Applications Extensibility 5.3`**.

## The VBE Object Model

-   `Application.VBE`: The top-level object for the editor.
-   `VBProject`: A project within the VBE (e.g., your current database file).
-   `VBComponents`: The collection of all modules, forms, reports, etc., in a project.
-   `VBComponent`: A single item, like a form or module.
-   `CodeModule`: The code associated with a component.

## Example 1: Listing All Forms and Modules

This code loops through all the components in the current project and identifies their type.

```vba
' Requires reference to Extensibility library

Sub ListAllComponents()
    Dim vbProj As VBIDE.VBProject
    Dim vbComp As VBIDE.VBComponent
    
    Set vbProj = Application.VBE.ActiveVBProject
    
    Debug.Print "--- Components in Project: " & vbProj.Name & " ---"
    
    For Each vbComp In vbProj.VBComponents
        Dim compType As String
        Select Case vbComp.Type
            Case vbext_ct_StdModule: compType = "Standard Module"
            Case vbext_ct_ClassModule: compType = "Class Module"
            Case vbext_ct_MSForm: compType = "UserForm" ' Note: This is for Excel/Word UserForms
            Case vbext_ct_Document: 
                ' In Access, Forms and Reports are Document types
                If vbComp.Properties("HasModule") Then
                    compType = "Form or Report"
                Else
                    compType = "Form/Report (No Module)"
                End If
            Case Else: compType = "Other"
        End Select
        
        Debug.Print vbComp.Name & " (" & compType & ")"
    Next vbComp
End Sub
```

## Example 2: Adding a New Function to a Module

This code will add a new standard module and write a complete function into it.

```vba
Sub AddNewFunction()
    Dim vbProj As VBIDE.VBProject
    Dim vbComp As VBIDE.VBComponent
    Dim codeMod As VBIDE.CodeModule
    Dim lineNum As Long
    
    Set vbProj = Application.VBE.ActiveVBProject
    
    ' Add a new module named "MyNewCode"
    Set vbComp = vbProj.VBComponents.Add(vbext_ct_StdModule)
    vbComp.Name = "MyNewCode"
    
    Set codeMod = vbComp.CodeModule
    
    ' Get the next available line
    lineNum = codeMod.CountOfLines + 1
    
    ' Build the code as a string
    Dim code As String
    code = "Public Function SayHello(ByVal userName As String) As String" & vbCrLf
    code = code & "    SayHello = ""Hello, "" & userName & ""!""" & vbCrLf
    code = code & "End Function"
    
    ' Insert the code into the module
    codeMod.InsertLines lineNum, code
    
    MsgBox "The module 'MyNewCode' and the 'SayHello' function have been created."
End Sub
```

Because of the security implications, code that uses the VBE object model is often blocked by default on user machines. It is best suited for creating developer tools and add-ins rather than for features in a standard, deployed application.
