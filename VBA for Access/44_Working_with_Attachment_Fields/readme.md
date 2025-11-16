# 44: Working with Attachment Fields

The `Attachment` data type in Access allows you to store one or more files (like images, PDFs, or documents) directly within a record in your database.

Working with these fields in VBA is different from standard fields. It requires using the `Recordset2` and `Field2` objects, which are part of the DAO library.

## The `Recordset2` and `Field2` Objects

-   **`Recordset2`**: An enhanced version of the standard `Recordset` object. You must cast your recordset variable as `DAO.Recordset2` to access the attachment-specific features.
-   **`Field2`**: An enhanced version of the `Field` object. When you access an attachment field on a `Recordset2`, it returns a `Field2` object. This object has a `.Value` property which is, itself, another `Recordset2` containing the list of attached files.

## Example: Saving Attachments from a Record to Disk

This example opens a record for a specific employee and saves all the files from their "Resume" attachment field to a folder on the disk.

**Setup:**
-   A table `tblEmployees` with a field named `Resume` of type `Attachment`.

**VBA Code:**
```vba
' Requires reference to "Microsoft Office XX.X Access database engine Object Library"

Sub SaveAttachments()
    Dim db As DAO.Database
    Dim rsEmployee As DAO.Recordset2 ' Must be Recordset2
    Dim rsAttachments As DAO.Recordset2 ' The attachments themselves are a recordset
    Dim fldAttachment As DAO.Field2 ' Must be Field2
    
    Dim saveFolder As String
    saveFolder = CurrentProject.Path & "\SavedResumes\"
    
    ' Create the save folder if it doesn't exist
    If Dir(saveFolder, vbDirectory) = "" Then MkDir saveFolder
    
    Set db = CurrentDb
    Set rsEmployee = db.OpenRecordset("SELECT * FROM tblEmployees WHERE EmployeeID = 101")
    
    If Not rsEmployee.EOF Then
        ' Get the attachment field, casting it as Field2
        Set fldAttachment = rsEmployee!Resume
        
        ' The .Value of an attachment field is another recordset
        Set rsAttachments = fldAttachment.Value
        
        If rsAttachments.RecordCount > 0 Then
            Do While Not rsAttachments.EOF
                Dim fileName As String
                Dim savePath As String
                
                fileName = rsAttachments!FileName
                savePath = saveFolder & fileName
                
                Debug.Print "Saving attachment: " & fileName & " to " & savePath
                
                ' Save the file data to the disk
                rsAttachments!FileData.SaveToFile savePath
                
                rsAttachments.MoveNext
            Loop
            MsgBox rsAttachments.RecordCount & " file(s) were saved."
        Else
            MsgBox "No attachments found for this employee."
        End If
        
        rsAttachments.Close
    End If

CleanUp:
    If Not rsEmployee Is Nothing Then rsEmployee.Close
    Set rsEmployee = Nothing
    Set rsAttachments = Nothing
    Set fldAttachment = Nothing
    Set db = Nothing
End Sub
```

## Example: Adding an Attachment to a Record

This code adds a new file from the disk into the attachment field for a specific record.

```vba
Sub AddAttachment()
    Dim db As DAO.Database
    Dim rsEmployee As DAO.Recordset2
    Dim rsAttachments As DAO.Recordset2
    
    Dim filePath As String
    filePath = CurrentProject.Path & "\SampleResume.pdf"
    
    Set db = CurrentDb
    Set rsEmployee = db.OpenRecordset("tblEmployees", dbOpenDynaset)
    
    rsEmployee.FindFirst "[EmployeeID] = 101"
    
    If Not rsEmployee.NoMatch Then
        rsEmployee.Edit
        Set rsAttachments = rsEmployee!Resume.Value
        
        ' Add a new blank record to the attachment recordset
        rsAttachments.AddNew
        
        ' Load the file from disk into the FileData field
        rsAttachments!FileData.LoadFromFile filePath
        
        rsAttachments.Update
        rsEmployee.Update
        
        MsgBox "Attachment added successfully."
    End If

CleanUp:
    If Not rsEmployee Is Nothing Then rsEmployee.Close
    If Not rsAttachments Is Nothing Then rsAttachments.Close
    Set rsEmployee = Nothing
    Set rsAttachments = Nothing
    Set db = Nothing
End Sub
```

### Explanation

-   **`rs!Resume.Value`**: The key is that the `.Value` of the `Field2` attachment object is itself a recordset of the attached files.
-   **Attachment Recordset Fields**: This inner recordset has special fields like `FileName` (the name of the attached file) and `FileData` (the binary data of the file itself).
-   **`.SaveToFile`**: A method of the `FileData` field that saves the binary data to a specified path.
-   **`.LoadFromFile`**: A method of the `FileData` field that loads a file from disk into the record.

