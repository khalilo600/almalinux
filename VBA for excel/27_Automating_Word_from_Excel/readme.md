# 27: Automating Word from Excel

This topic provides a practical example of controlling Microsoft Word from Excel VBA. We will create a simple Word document, add some text and a table from Excel, and then save the document.

For this example, we will use **Late Binding** as it is more robust for sharing with other users. This means we do not need to set a reference in `Tools > References`.

## Example: Create a Sales Report

Imagine you have the following data in `Sheet1` of your Excel workbook:

|   | A          | B     |
|---|------------|-------|
| 1 | **Region** | **Sales** |
| 2 | North      | 5000  |
| 3 | South      | 7500  |
| 4 | East       | 6200  |
| 5 | West       | 4800  |

Our goal is to create a Word document that includes a title and this data in a table.

### VBA Code

Place this code in a standard module in Excel.

```vba
Sub CreateWordReport()
    Dim wordApp As Object
    Dim wordDoc As Object
    Dim excelRange As Range
    
    ' --- 1. SETUP --- 
    ' Define the range in Excel that we want to copy
    Set excelRange = ThisWorkbook.Sheets("Sheet1").Range("A1:B5")
    
    ' Check if Word is already open
    On Error Resume Next
    Set wordApp = GetObject(, "Word.Application")
    If Err.Number <> 0 Then
        ' If not, create a new instance of Word
        Set wordApp = CreateObject("Word.Application")
    End If
    On Error GoTo 0
    
    ' Make Word visible
    wordApp.Visible = True
    
    ' --- 2. CREATE DOCUMENT AND ADD CONTENT --- 
    ' Add a new blank document
    Set wordDoc = wordApp.Documents.Add
    
    ' Use the 'Selection' object to add content
    With wordApp.Selection
        ' Add a title
        .Font.Name = "Arial"
        .Font.Size = 16
        .Font.Bold = True
        .TypeText Text:="Quarterly Sales Report"
        .TypeParagraph ' Press Enter
        
        ' Add some introductory text
        .Font.Size = 12
        .Font.Bold = False
        .TypeText Text:="The following table summarizes the sales data for the recent quarter."
        .TypeParagraph
        .TypeParagraph
    End With
    
    ' --- 3. COPY AND PASTE THE TABLE --- 
    ' Copy the range from Excel
    excelRange.Copy
    
    ' Go to the end of the Word document and paste the data
    wordApp.Selection.EndKey Unit:=6 ' wdStory = 6
    wordApp.Selection.PasteExcelTable LinkedToExcel:=False, WordFormatting:=True, RTF:=False
    
    ' --- 4. SAVE AND CLEAN UP --- 
    ' Define a path to save the document
    Dim docPath As String
    docPath = ThisWorkbook.Path & "\Sales Report.docx"
    
    ' Save the document
    wordDoc.SaveAs2 docPath
    
    ' Close the document
    ' wordDoc.Close
    
    ' Quit Word (optional, comment out if you want to leave it open)
    ' wordApp.Quit
    
    ' Release the object variables from memory
    Set wordDoc = Nothing
    Set wordApp = Nothing
    
    MsgBox "Word report has been created and saved to: " & vbCrLf & docPath
End Sub
```

### Explanation

1.  **Setup:** We define our Excel data range. We then use `GetObject` to try and hook into an already running instance of Word. If that fails, we use `CreateObject` to start a new one.
2.  **Content:** We create a new document. Using a `With wordApp.Selection` block, we add and format a title and some text.
3.  **Copy/Paste:** We use the standard `.Copy` method in Excel. In Word, we move the cursor to the end of the document (`.EndKey`) and use the `.PasteExcelTable` method to paste the data as a proper Word table.
4.  **Save & Cleanup:** We save the document using `.SaveAs2` and then release our object variables by setting them to `Nothing`. This is a crucial step to ensure the Word application closes properly from memory.
