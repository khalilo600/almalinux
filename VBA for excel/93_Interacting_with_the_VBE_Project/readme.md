# 93: Interacting with the VBE (Visual Basic Extensibility)

The **Visual Basic Extensibility** library allows you to write VBA code that can manipulate the VBA project itself. You can programmatically add modules, write code into those modules, read code, and create UserForms.

**WARNING:** This is a very advanced and potentially dangerous feature. It should be used with extreme caution.

## Enabling Access

For this to work, you must grant programmatic access to the VBA project:
1.  Go to `File > Options > Trust Center > Trust Center Settings...`.
2.  Go to the `Macro Settings` tab.
3.  Check the box for **`Trust access to the VBA project object model`**. If this is not checked, any attempt to access the VBE will fail.

## Setting the Reference

You must set a reference to the Extensibility library:
1.  In the VBE, go to `Tools > References...`.
2.  Check the box for **`Microsoft Visual Basic for Applications Extensibility 5.3`**.

## The VBE Object Model

-   `VBE`: The top-level object representing the Visual Basic Editor.
-   `VBProjects`: The collection of all projects currently open.
-   `VBProject`: A single project (e.g., your workbook).
-   `VBComponents`: The collection of all components (modules, classes, forms) in a project.
-   `VBComponent`: A single component.
-   `CodeModule`: The code behind a component. This is where you can read and write code.

## Example 1: Listing All Procedures in a Module

This code will loop through a standard module and print the name of every `Sub` and `Function` inside it.

```vba
' Requires reference to Extensibility library

Sub ListProceduresInModule()
    Dim vbProj As VBIDE.VBProject
    Dim vbComp As VBIDE.VBComponent
    Dim codeMod As VBIDE.CodeModule
    Dim startLine As Long
    
    Set vbProj = ThisWorkbook.VBProject
    Set vbComp = vbProj.VBComponents("Module1") ' Change to your module's name
    Set codeMod = vbComp.CodeModule
    
    Debug.Print "Procedures in " & vbComp.Name & ":"
    
    startLine = 1
    Do While startLine < codeMod.CountOfLines
        Dim procName As String
        procName = codeMod.ProcOfLine(startLine, vbext_pk_Proc)
        
        If procName <> "" Then
            Debug.Print "- " & procName
            ' Move to the line after the end of the current procedure
            startLine = codeMod.ProcStartLine(procName, vbext_pk_Proc) + _
                        codeMod.ProcCountLines(procName, vbext_pk_Proc)
        Else
            startLine = startLine + 1
        End If
    Loop
End Sub
```

## Example 2: Creating a New Module and Adding Code

This code will create a brand new standard module and write a simple "Hello, World" subroutine into it.

```vba
Sub CreateNewModule()
    Dim vbProj As VBIDE.VBProject
    Dim vbComp As VBIDE.VBComponent
    Dim codeMod As VBIDE.CodeModule
    
    Set vbProj = ThisWorkbook.VBProject
    
    ' --- 1. Add a new standard module ---
    Set vbComp = vbProj.VBComponents.Add(vbext_ct_StdModule)
    vbComp.Name = "MyNewModule"
    
    Set codeMod = vbComp.CodeModule
    
    ' --- 2. Add code to the new module ---
    Dim lineNum As Long
    lineNum = codeMod.CreateEventProc("Click", "MyButton")
    lineNum = lineNum + 1
    
    codeMod.InsertLines lineNum, "    MsgBox ""Hello from the new module!"""
    
    MsgBox "A new module named 'MyNewModule' has been created."
End Sub
```

### Use Cases

While risky, this can be useful for:
-   **Code Generators:** Creating boilerplate code automatically.
-   **Custom Add-Ins:** Building tools for developers that analyze or modify code.
-   **Advanced Frameworks:** Creating event handlers or classes on the fly.

Because of the security requirements, this is not suitable for most applications that you plan to distribute to other users.
