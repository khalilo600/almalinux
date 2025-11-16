# 73: Using the Image Control

The `Image` control on an Access form or report is used to display pictures. You can use it to display static images like a company logo, or you can use it to dynamically display images based on the current record, such as an employee's photo or a product picture.

## Static vs. Dynamic Images

-   **Static Image:** You set the `Picture` property of the image control at design time. The image is then embedded into the form and never changes. This is perfect for logos and background images.

-   **Dynamic Image:** The image control is bound to a field in the form's underlying table. The field can either be an `Attachment` field or a `Text` field that stores the file path to the image.

## Method 1: Binding to an Attachment Field

This is the modern and most robust method for handling images related to a record.

**Setup:**
1.  In your table (e.g., `tblEmployees`), create a field named `Photo` with the `Attachment` data type.
2.  For each record, you can manually add one or more image files to this field.
3.  Create a form bound to this table.
4.  Add an `Image` control to the form.
5.  In the Property Sheet for the image control, set the **`Control Source`** to `Photo` (the name of your attachment field).

That's it! Access will automatically display the first image from the attachment field for the current record. As you navigate through the records, the image will change.

## Method 2: Binding to a File Path (Text Field)

This method was common before the Attachment data type was introduced. You store the full file path to the image file in a text field, and then use VBA to load the picture.

**Setup:**
1.  In your table (`tblEmployees`), create a field named `PhotoPath` with the `Text` data type.
2.  Store the full path to the image file in this field for each record (e.g., `C:\App\Images\employee_101.jpg`).
3.  Add an `Image` control to your form. Name it `imgPhoto`. Do **not** set its `Control Source`.

**VBA Code:**

The code to load the picture goes in the `Form_Current` event, so it runs every time the user navigates to a new record.

```vba
' In the form's code module

Private Sub Form_Current()
    Dim imagePath As String
    
    ' Check if the PhotoPath field has a value
    If Not IsNull(Me.PhotoPath) And Me.PhotoPath <> "" Then
        imagePath = Me.PhotoPath.Value
        
        ' Check if the file actually exists before trying to load it
        If Dir(imagePath) <> "" Then
            ' Set the Picture property of the image control to the file path
            Me.imgPhoto.Picture = imagePath
        Else
            ' If the file doesn't exist, clear the image control
            Me.imgPhoto.Picture = ""
        End If
    Else
        ' If there is no path, clear the image control
        Me.imgPhoto.Picture = ""
    End If
End Sub
```

### How It Works

-   The `Form_Current` event fires for every record.
-   The code reads the file path from the `PhotoPath` text field of the current record.
-   It uses the `Dir()` function to quickly check if the file exists at that path.
-   If it exists, it sets the `.Picture` property of the `imgPhoto` control to the path, and Access loads and displays the image.
-   If the path is empty or the file doesn't exist, it sets the `.Picture` property to an empty string to clear it.

While storing the path is more flexible (it keeps the database file size smaller), using the `Attachment` data type is generally easier and more self-contained.
