# 20: Reading From and Writing to Text Files

VBA can interact with the file system, including reading from and writing to simple text files (`.txt`, `.csv`, `.log`). This is useful for importing data, exporting reports, or creating logs for your macros.

This process is often called File I/O (Input/Output).

## The Three Key Steps

1.  **Open:** Open the file and assign it a file number.
2.  **Process:** Read from or write to the file.
3.  **Close:** Close the file to release it from memory.

## Writing to a Text File

To write data to a file, you open it in `Output` or `Append` mode.
-   `For Output`: Creates a new file. **If the file already exists, it will be completely overwritten.**
-   `For Append`: Adds data to the end of an existing file. If the file doesn't exist, it will be created.

### Example: Writing a Report

```vba
Sub WriteTextFile()
    Dim filePath As String
    Dim fileNum As Integer
    
    ' Define the path for the output file
    filePath = ThisWorkbook.Path & "\MyReport.txt"
    
    ' Get the next available file number
    fileNum = FreeFile
    
    ' 1. Open the file for output (overwrites existing file)
    Open filePath For Output As #fileNum
    
    ' 2. Process: Write lines to the file using Print #
    Print #fileNum, "Sales Report"
    Print #fileNum, "Generated on: " & Now()
    Print #fileNum, "---"
    
    Dim i As Integer
    For i = 1 To 5
        Print #fileNum, "Product " & i & ", " & Rnd() * 1000
    Next i
    
    ' 3. Close the file
    Close #fileNum
    
    MsgBox "Report has been written to " & filePath
End Sub
```

## Reading From a Text File

To read data, you open the file `For Input`.

### Example: Reading a Log File

This code reads the file we created above, line by line, until it reaches the end of the file (`EOF`).

```vba
Sub ReadTextFile()
    Dim filePath As String
    Dim fileNum As Integer
    Dim lineOfText As String
    
    filePath = ThisWorkbook.Path & "\MyReport.txt"
    fileNum = FreeFile
    
    ' Check if the file exists before trying to open it
    If Dir(filePath) = "" Then
        MsgBox "File not found!"
        Exit Sub
    End If
    
    ' 1. Open the file for input
    Open filePath For Input As #fileNum
    
    ' 2. Process: Loop until the end of the file (EOF)
    Do Until EOF(fileNum)
        ' Read one line from the file
        Line Input #fileNum, lineOfText
        
        ' Display the line in the Immediate Window (Ctrl+G)
        Debug.Print lineOfText
    Loop
    
    ' 3. Close the file
    Close #fileNum
    
    MsgBox "File has been read. Check the Immediate Window."
End Sub
```
