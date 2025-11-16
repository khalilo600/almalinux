# 65: Working with Binary Files

While most file I/O in VBA deals with text files (`For Input`, `For Output`, `For Append`), you can also read and write files at the raw byte level. This is known as **binary file access**.

This is an advanced technique used for:
-   Reading or writing files with a custom, proprietary format.
-   Manipulating specific bytes within a file without having to load the whole thing into memory.
-   Reading structured data (like a `Type` record) directly from a file.

## The Process

1.  **Open a file `For Binary`**: This opens the file and allows you to read or write at any byte position.
2.  **Use `Seek`**: The `Seek` statement moves the read/write cursor to a specific byte position in the file.
3.  **Use `Get` and `Put`**: 
    -   `Get #fileNum, [Position], Variable`: Reads a specific number of bytes from the file directly into a variable.
    -   `Put #fileNum, [Position], Variable`: Writes the bytes from a variable directly to the file.
4.  **Close the file**.

## Example: Writing and Reading a Custom Type

This is a classic example. We define a custom `Type` in VBA, write a variable of that type to a file, and then read it back.

```vba
' In a Standard Module

' 1. Define a custom data structure with fixed-length fields
Private Type EmployeeRecord
    ID As Long
    FirstName As String * 50 ' Fixed-length string
    LastName As String * 50
    IsActive As Boolean
End Type

Sub WriteBinaryFile()
    Dim emp As EmployeeRecord
    Dim fileNum As Integer
    Dim filePath As String
    
    filePath = CurrentProject.Path & "\employees.dat"
    fileNum = FreeFile()
    
    ' Populate the record
    emp.ID = 101
    emp.FirstName = "John"
    emp.LastName = "Doe"
    emp.IsActive = True
    
    ' Open the file for binary access
    Open filePath For Binary As #fileNum
    
    ' Write the entire emp variable to the file.
    ' The position (1) is the first byte.
    Put #fileNum, 1, emp
    
    Close #fileNum
    
    MsgBox "Binary record has been written."
End Sub

Sub ReadBinaryFile()
    Dim emp As EmployeeRecord
    Dim fileNum As Integer
    Dim filePath As String
    
    filePath = CurrentProject.Path & "\employees.dat"
    fileNum = FreeFile()
    
    If Dir(filePath) = "" Then
        MsgBox "File not found!", vbCritical
        Exit Sub
    End If
    
    Open filePath For Binary As #fileNum
    
    ' Check the file length to make sure it's big enough
    If LOF(fileNum) < Len(emp) Then
        MsgBox "File is not a valid EmployeeRecord file.", vbCritical
        Close #fileNum
        Exit Sub
    End If
    
    ' Read the bytes from the file directly into our variable
    Get #fileNum, 1, emp
    
    Close #fileNum
    
    ' Display the results
    MsgBox "Record Read:" & vbCrLf & _
           "ID: " & emp.ID & vbCrLf & _
           "Name: " & Trim(emp.FirstName) & " " & Trim(emp.LastName) & vbCrLf & _
           "Active: " & emp.IsActive
End Sub
```

### Explanation

-   **Fixed-Length Strings:** When working with `Type` structures for binary I/O, you **must** use fixed-length strings (`String * 50`). A normal variable-length string contains a pointer, and writing that to a file would be meaningless.
-   **`Put` Statement:** The `Put` statement takes the `emp` variable, looks at its structure (`Type EmployeeRecord`), and writes the exact sequence of bytes representing that structure to the file.
-   **`Get` Statement:** The `Get` statement does the reverse. It reads a block of bytes from the file and maps them directly into the memory structure of the `emp` variable.
-   **`LOF(fileNum)`**: The `Length Of File` function returns the total size of the open file in bytes.
-   **`Len(emp)`**: The `Len()` function, when used on a variable of a custom `Type`, returns its total size in bytes.

Binary file access is a low-level technique, but it provides complete control over the file format and can be extremely fast and memory-efficient for structured data.
