# 94: Using the FileDialog Object

While you can use the Windows API to show a file open/save dialog (see Topic 37), Office provides its own built-in `FileDialog` object that is much simpler to use and is guaranteed to be available without API declares.

This object allows you to display the standard Windows dialogs for selecting files, folders, or a save location.

## The `FileDialog` Object

You create an instance of the dialog using `Application.FileDialog(DialogType)`.

**Dialog Types:**
-   `msoFileDialogFilePicker`: Lets the user select one or more files.
-   `msoFileDialogFolderPicker`: Lets the user select a single folder.
-   `msoFileDialogOpen`: (Legacy) Similar to FilePicker.
-   `msoFileDialogSaveAs`: Lets the user specify a file name and location to save as.

## Example 1: A Single File Picker

This is the most common use case: asking the user to select a single file to import or process.

```vba
Sub SelectSingleFile()
    Dim fd As FileDialog
    
    ' Create a File Picker dialog object
    Set fd = Application.FileDialog(msoFileDialogFilePicker)
    
    With fd
        .Title = "Please select a file to import"
        .AllowMultiSelect = False ' Only allow one file to be selected
        
        ' Add filters to the dialog
        .Filters.Clear
        .Filters.Add "Excel Files", "*.xls*"
        .Filters.Add "Text Files", "*.txt; *.csv"
        .Filters.Add "All Files", "*.*"
        
        ' Show the dialog. The .Show method returns True if the user clicks OK,
        ' and False if they click Cancel.
        If .Show = True Then
            ' The .SelectedItems collection contains the path(s) of the chosen file(s).
            Dim selectedFile As String
            selectedFile = .SelectedItems(1)
            
            MsgBox "You selected: " & selectedFile
        Else
            MsgBox "You cancelled the operation."
        End If
    End With
    
    Set fd = Nothing
End Sub
```

## Example 2: A Folder Picker

This is useful for asking the user to select a folder for exporting reports or saving files.

```vba
Sub SelectFolder()
    Dim fd As FileDialog
    Set fd = Application.FileDialog(msoFileDialogFolderPicker)
    
    With fd
        .Title = "Please select a folder to save the reports"
        .InitialFileName = CurrentProject.Path ' Start in the current db folder
        
        If .Show = True Then
            Dim selectedFolder As String
            selectedFolder = .SelectedItems(1)
            
            MsgBox "Reports will be saved to: " & selectedFolder
        Else
            MsgBox "You cancelled the operation."
        End If
    End With
    
    Set fd = Nothing
End Sub
```

### Explanation of Key Properties

-   **`.Title`**: Sets the text in the title bar of the dialog window.
-   **`.AllowMultiSelect`**: A boolean that determines if the user can select more than one file.
-   **`.Filters`**: A collection of file filters that appear in the "Files of type" dropdown. Use `.Clear` first, then `.Add(Description, Extensions)`.
-   **`.Show`**: This method displays the dialog to the user and pauses the code. It returns `True` if the user clicks the OK/Open button.
-   **`.SelectedItems`**: After the user clicks OK, this is a collection of strings containing the full paths to the file(s) or folder they selected. Even if `AllowMultiSelect` is false, it is still a collection, so you access the first (and only) item with `.SelectedItems(1)`.

Using the `FileDialog` object is the standard, modern way to ask the user for file or folder paths in any Office application.
