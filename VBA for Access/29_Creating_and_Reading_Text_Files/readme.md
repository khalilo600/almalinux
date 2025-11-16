# 29: Creating and Reading Text Files

While most data in Access lives in tables, you sometimes need to interact with external text files, such as `.txt` or `.csv` files. This is common for:

-   Exporting data to a format that can be used by another system.
-   Importing data from a simple text-based source.
-   Creating log files for your application.

VBA provides a classic, straightforward way to handle file I/O (Input/Output).

## The Process

1.  **Get a File Number:** Use the `FreeFile()` function to get the next available integer to use as a file handle.
2.  **Open the File:** Use the `Open` statement, specifying the file path, the mode (`Input`, `Output`, or `Append`), and the file number.
3.  **Process the File:** Use `Print #` or `Write #` to write to the file, or `Line Input #` to read from it.
4.  **Close the File:** Use the `Close` statement with the file number to release the file.

## Example 1: Exporting a Recordset to a CSV File

This code will export the contents of the `tblEmployees` table to a comma-separated value (CSV) file.

```vba
Sub ExportToCSV()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    Dim fileNum As Integer
    Dim filePath As String
    Dim i As Integer
    
    On Error GoTo ErrorHandler
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("SELECT * FROM tblEmployees")
    
    filePath = CurrentProject.Path & "\employees.csv"
    fileNum = FreeFile()
    
    Open filePath For Output As #fileNum
    
    ' --- Write the Header Row ---
    Dim headerLine As String
    For i = 0 To rs.Fields.Count - 1
        headerLine = headerLine & """" & rs.Fields(i).Name & """," 
    Next i
    ' Remove trailing comma
    headerLine = Left(headerLine, Len(headerLine) - 1)
    Print #fileNum, headerLine
    
    ' --- Write the Data Rows ---
    Do While Not rs.EOF
        Dim dataLine As String
        For i = 0 To rs.Fields.Count - 1
            ' Wrap each value in quotes to handle commas within the data
            dataLine = dataLine & """" & rs.Fields(i).Value & """," 
        Next i
        dataLine = Left(dataLine, Len(dataLine) - 1)
        Print #fileNum, dataLine
        rs.MoveNext
    Loop
    
    MsgBox "Data successfully exported to " & filePath

CleanUp:
    If Not rs Is Nothing Then rs.Close
    Close #fileNum ' Close the file
    Set rs = Nothing
    Set db = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Resume CleanUp
End Sub
```

-   **`Open ... For Output`**: Creates a new file. If the file already exists, it will be overwritten.
-   **`Print #`**: Writes a line of text to the file.
-   We build the header and data lines as strings, ensuring each field is wrapped in double quotes, which is standard for CSV files.

## Example 2: Reading a Text File Line by Line

This code reads a simple text file and prints each line to the Immediate Window.

```vba
Sub ReadTextFile()
    Dim fileNum As Integer
    Dim filePath As String
    Dim lineOfText As String
    
    filePath = CurrentProject.Path & "\config.txt"
    
    If Dir(filePath) = "" Then
        MsgBox "File not found!", vbCritical
        Exit Sub
    End If
    
    fileNum = FreeFile()
    Open filePath For Input As #fileNum
    
    ' Loop until the end of the file (EOF)
    Do While Not EOF(fileNum)
        Line Input #fileNum, lineOfText
        Debug.Print lineOfText
    Loop
    
    Close #fileNum
End Sub
```

-   **`Open ... For Input`**: Opens an existing file for reading.
-   **`EOF(fileNum)`**: This function returns `True` when you have read past the end of the file.
-   **`Line Input #`**: Reads one entire line of text from the file into a string variable.

For more complex file operations, the `FileSystemObject` (FSO) provides a more powerful, object-oriented approach.
