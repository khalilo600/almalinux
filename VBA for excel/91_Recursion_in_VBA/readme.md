# 91: Recursion in VBA

**Recursion** is a programming concept where a procedure calls itself in order to solve a problem. A recursive procedure must have two parts:

1.  **A Base Case:** A condition that stops the recursion. Without a base case, the procedure would call itself forever, leading to a "Stack Overflow" error.
2.  **A Recursive Step:** The part of the procedure that calls itself, typically with a modified argument that moves it closer to the base case.

Recursion is an elegant way to solve problems that can be broken down into smaller, self-similar sub-problems. A classic example is traversing a hierarchical structure, like a file system.

## Example: Listing All Files in a Folder and its Subfolders

This example will use recursion to list every file in a starting folder and all of its subfolders.

We will use the `FileSystemObject` for this task.

```vba
' In a Standard Module

Sub ListAllFilesRecursively()
    Dim startFolder As String
    startFolder = ThisWorkbook.Path ' Start in the same folder as the workbook
    
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets.Add
    ws.Name = "File List"
    ws.Range("A1").Value = "File Path"
    
    ' Call the recursive procedure to start the process
    ProcessFolder startFolder, ws.Range("A2")
    
    ws.Columns("A").AutoFit
    MsgBox "File list has been generated."
End Sub

' The recursive procedure
Private Sub ProcessFolder(ByVal folderPath As String, ByRef outputCell As Range)
    Dim fso As Object
    Dim folder As Object
    Dim subFolder As Object
    Dim file As Object
    
    Set fso = CreateObject("Scripting.FileSystemObject")
    Set folder = fso.GetFolder(folderPath)
    
    ' --- Process files in the current folder ---
    For Each file In folder.Files
        outputCell.Value = file.Path
        Set outputCell = outputCell.Offset(1, 0) ' Move the output cell down one row
    Next file
    
    ' --- Recursive Step ---
    ' Call this same procedure for each subfolder
    For Each subFolder In folder.SubFolders
        ProcessFolder subFolder.Path, outputCell
    Next subFolder
    
    ' The Base Case is implicit: when a folder has no more subfolders,
    ' the second loop simply doesn't run, and the procedure ends.
End Sub
```

### How It Works

1.  **`ListAllFilesRecursively`**: This is the main sub that sets everything up. It specifies the starting folder, creates a new sheet for the output, and makes the *first* call to the recursive procedure `ProcessFolder`.
2.  **`ProcessFolder(folderPath, outputCell)`**: This is the recursive workhorse.
    -   It takes a `folderPath` to process and a `ByRef outputCell` to write to.
    -   It lists all the files in the *current* `folderPath` and writes them to the worksheet, moving the `outputCell` down each time.
    -   Then, it loops through all the subfolders in the current folder.
    -   For each `subFolder`, it **calls itself** (`ProcessFolder subFolder.Path, outputCell`). This is the recursive call. It passes the path of the subfolder and the (now updated) output cell.
3.  **The Base Case:** The recursion stops naturally. When `ProcessFolder` is called on a folder that has no subfolders, the `For Each subFolder In folder.SubFolders` loop is empty. The procedure finishes its work for that folder and returns to the procedure that called it.

This creates a chain reaction that elegantly traverses the entire directory tree from the starting point downwards.
