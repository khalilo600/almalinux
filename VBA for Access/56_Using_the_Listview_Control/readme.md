# 56: Using the ListView Control

The `ListView` control is another powerful ActiveX control that allows you to display a list of items with multiple columns of details, similar to the "Details" view in Windows File Explorer.

It is highly flexible and is often used as a more powerful and customizable alternative to a standard Access `ListBox`.

**Note:** Like the TreeView, the ListView control relies on the `MSCOMCTL.OCX` system library and can present deployment challenges.

## Adding a ListView Control

1.  Open a form in Design View.
2.  Go to `Design > ActiveX Controls`.
3.  Select **`Microsoft ListView Control, version 6.0`** and click OK.
4.  Draw the control on your form and name it (e.g., `lvwFiles`).

## Key ListView Concepts

-   **View:** The ListView can be displayed in several ways (`lvwIcon`, `lvwList`, `lvwSmallIcon`), but the most useful is **`lvwReport`** (Details view).
-   **`ColumnHeaders`**: The collection of column headers for the `lvwReport` view.
-   **`ListItems`**: The collection of all the rows in the list.
-   **`ListItem`**: A single row in the list. The first column is the item's `Text` property.
-   **`ListSubItems`**: The collection of sub-items for a `ListItem`. These are the values that appear in columns 2, 3, 4, etc., for that row.

## Example: Listing Files with Details

This code will populate a ListView control with a list of files from a folder, showing the file name, size, and type.

```vba
' In a form's code module

Private Sub Form_Load()
    Dim lvw As ListView ' Requires reference to "Microsoft Windows Common Controls 6.0"
    Dim fso As Object
    Dim folder As Object
    Dim file As Object
    
    Set lvw = Me.lvwFiles.Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    Set folder = fso.GetFolder(CurrentProject.Path)
    
    ' --- 1. Set Up the ListView ---
    lvw.View = lvwReport ' Set to Details view
    lvw.GridLines = True
    lvw.FullRowSelect = True ' Highlights the whole row when selected
    
    ' Clear existing items and headers
    lvw.ListItems.Clear
    lvw.ColumnHeaders.Clear
    
    ' --- 2. Add Column Headers ---
    lvw.ColumnHeaders.Add Text:="Name", Width:=2500
    lvw.ColumnHeaders.Add Text:="Size (KB)", Width:=1000, Alignment:=lvwRight
    lvw.ColumnHeaders.Add Text:="Type", Width:=1500
    
    ' --- 3. Add Items and Sub-Items ---
    For Each file In folder.Files
        Dim li As ListItem
        
        ' Add a new ListItem. The text you provide here goes in the FIRST column.
        Set li = lvw.ListItems.Add(Text:=file.Name)
        
        ' Add the values for the other columns for this row.
        li.SubItems(1) = Round(file.Size / 1024, 0) ' Size in KB
        li.SubItems(2) = file.Type
    Next file
    
    Set lvw = Nothing
    Set fso = Nothing
End Sub
```

### Explanation

1.  **Setup:** We get a reference to the ListView object and set its properties. `lvwReport` is essential for a multi-column view.
2.  **`ColumnHeaders.Add`**: We add each column header, specifying its text, width (in twips), and alignment.
3.  **`ListItems.Add`**: This adds a new row to the list. The `Text` argument populates the *first* column.
4.  **`li.SubItems(n)`**: This is the key. After creating a `ListItem` (`li`), you populate the subsequent columns for that row by setting the value of its `SubItems`. `SubItems(1)` is the 2nd column, `SubItems(2)` is the 3rd, and so on.

## Getting the Selected Item

You can use the `SelectedItem` property to get information about the row the user has clicked.

```vba
' In the form's code module

Private Sub lvwFiles_ItemClick(ByVal Item As MSComctlLib.ListItem)
    ' The "Item" argument is the ListItem that was clicked.
    
    Dim fileName As String
    Dim fileSize As String
    
    fileName = Item.Text ' Get the text from the first column
    fileSize = Item.SubItems(1) ' Get the text from the second column
    
    MsgBox "You clicked on " & fileName & ", which is " & fileSize & " KB."
End Sub
```
