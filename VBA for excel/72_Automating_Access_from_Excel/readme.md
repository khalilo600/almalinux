# 72: Automating Access from Excel

While ADO is the standard way to *query* data from an Access database, you can also automate the Access application itself to perform actions that ADO cannot, such as running macros, importing/exporting specifications, or printing reports that are defined within Access.

This is analogous to automating Word or PowerPoint.

## The Process

1.  Get or create an instance of the Access application.
2.  Open a specific database file.
3.  Perform actions using the Access object model.
4.  Close the database and quit the Access application.

We will use **Late Binding**.

## Example: Running an Access Macro

Let's say you have an Access database (`MyDatabase.accdb`) that contains a macro named `ImportDailyData`. This Access macro is designed to import a specific CSV file and process it. We can trigger this macro from Excel.

### VBA Code (in Excel)

```vba
Sub RunAccessMacro()
    Dim accApp As Object
    Dim dbPath As String
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Define Path and Get Access Application ---
    dbPath = ThisWorkbook.Path & "\MyDatabase.accdb"
    
    If Dir(dbPath) = "" Then
        MsgBox "Database file not found!", vbCritical
        Exit Sub
    End If
    
    ' Get or create an instance of Access
    On Error Resume Next
    Set accApp = GetObject(, "Access.Application")
    If Err.Number <> 0 Then
        Set accApp = CreateObject("Access.Application")
    End If
    On Error GoTo ErrorHandler
    
    ' Optional: Make the Access window visible
    accApp.Visible = True
    
    ' --- 2. Open the Database ---
    accApp.OpenCurrentDatabase dbPath
    
    ' --- 3. Perform an Action ---
    ' Use DoCmd to run a macro within Access
    accApp.DoCmd.RunMacro "ImportDailyData"
    
    MsgBox "The Access macro 'ImportDailyData' has been executed.", vbInformation
    
    ' --- 4. Clean Up ---
    accApp.CloseCurrentDatabase
    accApp.Quit
    
    Set accApp = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    If Not accApp Is Nothing Then
        ' Attempt to quit Access if an error occurred
        On Error Resume Next
        accApp.Quit
        On Error GoTo 0
        Set accApp = Nothing
    End If
End Sub
```

### Explanation

1.  **`CreateObject("Access.Application")`**: This creates an instance of the MS Access application.
2.  **`OpenCurrentDatabase`**: This method opens the specified `.accdb` or `.mdb` file.
3.  **`DoCmd` Object**: The `DoCmd` object in Access is used to run various commands that you might normally perform from the user interface. `DoCmd.RunMacro` is a common one, but you can also use it to open forms, run queries, print reports, etc. (e.g., `accApp.DoCmd.OpenReport "MyReport", 0` where 0 is `acViewNormal`).
4.  **`CloseCurrentDatabase` and `Quit`**: It is crucial to close the database and then quit the application to ensure the `MSACCESS.EXE` process terminates correctly.

This technique is powerful when you have a pre-existing Access application with complex logic built into its forms, macros, and reports, and you simply want to trigger those processes from an Excel workflow.
