# 37: Working with the FileSystemObject (FSO)

The `FileSystemObject` (FSO) provides a powerful, object-oriented way to access and manipulate the computer's file system. It is more robust and often easier to use than VBA's older, built-in file functions (`Dir`, `Kill`, `MkDir`).

FSO is part of the **Microsoft Scripting Runtime** library, the same library that provides the `Dictionary` object.

## Creating the FileSystemObject

We will use **Late Binding** to create the FSO, making our code more portable.

```vba
Dim fso As Object
Set fso = CreateObject("Scripting.FileSystemObject")
```

## Common FSO Tasks

### 1. Checking if a File or Folder Exists

-   `.FileExists(filepath)`
-   `.FolderExists(folderpath)`

```vba
Sub CheckExistence()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    
    Dim folderPath As String
    folderPath = "C:\MyTestFolder"
    
    If fso.FolderExists(folderPath) Then
        MsgBox "Folder already exists."
    Else
        MsgBox "Folder does not exist."
    End If
    
    Dim filePath As String
    filePath = "C:\MyTestFolder\MyFile.txt"
    
    If fso.FileExists(filePath) Then
        MsgBox "File already exists."
    Else
        MsgBox "File does not exist."
    End If
    
    Set fso = Nothing
End Sub
```

### 2. Creating, Moving, and Deleting Folders

-   `.CreateFolder(folderpath)`
-   `.MoveFolder(source, destination)`
-   `.DeleteFolder(folderpath, [force])`

```vba
Sub ManageFolders()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    Dim basePath As String
    basePath = "C:\"

    ' Create a folder
    fso.CreateFolder basePath & "NewFolder"

    ' Move (rename) the folder
    fso.MoveFolder basePath & "NewFolder", basePath & "RenamedFolder"

    ' Delete the folder
    fso.DeleteFolder basePath & "RenamedFolder", True ' True = force delete even if not empty
    
    Set fso = Nothing
End Sub
```

### 3. Copying, Moving, and Deleting Files

-   `.CopyFile(source, destination, [overwrite])`
-   `.MoveFile(source, destination)`
-   `.DeleteFile(filepath, [force])`

```vba
Sub ManageFiles()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    Dim filePath As String
    filePath = ThisWorkbook.Path & "\MyFile.txt"
    
    ' First, create a dummy file to work with
    fso.CreateTextFile(filePath).WriteLine "Hello FSO!"
    
    ' Copy the file
    fso.CopyFile filePath, ThisWorkbook.Path & "\MyFileCopy.txt"
    
    ' Move the file
    fso.MoveFile ThisWorkbook.Path & "\MyFileCopy.txt", ThisWorkbook.Path & "\MyFileMoved.txt"
    
    ' Delete the files
    fso.DeleteFile filePath
    fso.DeleteFile ThisWorkbook.Path & "\MyFileMoved.txt"
    
    Set fso = Nothing
End Sub
```

### 4. Reading from a Text File

FSO provides a simple way to read the entire contents of a text file at once.

```vba
Sub ReadTextFileWithFSO()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    
    Dim filePath As String
    filePath = ThisWorkbook.Path & "\MyReport.txt"
    
    ' Create a file to read
    Dim ts As Object ' TextStream
    Set ts = fso.CreateTextFile(filePath, True)
    ts.WriteLine "First line."
    ts.WriteLine "Second line."
    ts.Close
    
    ' Open the file for reading
    Set ts = fso.OpenTextFile(filePath, 1) ' 1 = ForReading
    
    ' Read the entire file into a variable
    Dim fileContent As String
    fileContent = ts.ReadAll
    
    ts.Close
    
    MsgBox "File Content:" & vbCrLf & fileContent
    
    Set fso = Nothing
End Sub
```
