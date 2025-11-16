# 77: Zipping and Unzipping Files

VBA does not have a built-in function to create or extract zip files. However, you can achieve this by automating the **Windows Shell Application**, which is the same engine that powers Windows File Explorer.

This technique allows you to create `.zip` archives and extract files from them programmatically.

## The `Shell.Application` Object

We will use late binding to create an instance of the Shell application.

`Set shellApp = CreateObject("Shell.Application")`

## Example 1: Zipping a Single File or Folder

This code will take a specific file and create a new zip archive containing it.

```vba
Sub ZipAFile()
    Dim shellApp As Object
    Dim fileToZip As Variant
    Dim zipFile As Variant
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Define Paths ---
    ' The full path to the file you want to zip
    fileToZip = ThisWorkbook.Path & "\MyReport.xlsx"
    
    ' The full path for the new zip archive
    zipFile = ThisWorkbook.Path & "\Archive.zip"
    
    ' Create a dummy file for the example
    If Dir(fileToZip) = "" Then Workbooks.Add.SaveAs fileToZip
    
    ' --- 2. Create an Empty Zip File ---
    ' The standard way to do this is to create a blank file
    ' and write the standard zip header to it.
    Open zipFile For Output As #1
    Print #1, Chr$(80) & Chr$(75) & Chr$(5) & Chr$(6) & String(18, 0)
    Close #1
    
    ' --- 3. Copy the File into the Zip Archive ---
    Set shellApp = CreateObject("Shell.Application")
    
    ' Copy the source file(s) into the destination zip folder
    ' The Namespace method treats file paths as folder objects.
    shellApp.Namespace(zipFile).CopyHere fileToZip
    
    ' --- 4. Wait for Zipping to Complete ---
    ' Zipping happens in the background, so we need to wait.
    Do Until shellApp.Namespace(zipFile).Items.Count = 1
        Application.Wait Now + TimeValue("00:00:01")
    Loop
    
    MsgBox "File has been zipped successfully."
    
    Set shellApp = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Set shellApp = Nothing
End Sub
```

### Explanation

1.  **Paths:** We define the full path to the source file and the destination zip file.
2.  **Create Empty Zip:** This is a quirky but standard step. We create a new, blank file and write the 22-byte header for an empty zip archive to it.
3.  **`Namespace(...).CopyHere`:** This is the core of the operation. `shellApp.Namespace(zipFile)` treats our `.zip` file as a folder. The `.CopyHere` method then copies the source file into that "folder". You can pass a single file path or an array of file paths to `CopyHere`.
4.  **Wait Loop:** The `CopyHere` method is asynchronous (it starts the process and VBA continues). We must add a loop to pause our code and wait for the zipping process to finish before we continue.

## Example 2: Unzipping Files

Unzipping is a similar process. We use `CopyHere` to copy the items *from* the zip file *to* a regular folder.

```vba
Sub UnzipFiles()
    Dim shellApp As Object
    Dim zipFile As Variant
    Dim extractToFolder As String
    
    On Error GoTo ErrorHandler
    
    zipFile = ThisWorkbook.Path & "\Archive.zip"
    extractToFolder = ThisWorkbook.Path & "\ExtractedFiles\"
    
    If Dir(zipFile) = "" Then
        MsgBox "Zip file not found!", vbCritical
        Exit Sub
    End If
    
    ' Create the destination folder if it doesn't exist
    If Dir(extractToFolder, vbDirectory) = "" Then MkDir extractToFolder
    
    Set shellApp = CreateObject("Shell.Application")
    
    ' Copy all items from the zip file to the destination folder
    shellApp.Namespace(extractToFolder).CopyHere shellApp.Namespace(zipFile).Items
    
    MsgBox "Files have been extracted."
    
    Set shellApp = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Set shellApp = Nothing
End Sub
```