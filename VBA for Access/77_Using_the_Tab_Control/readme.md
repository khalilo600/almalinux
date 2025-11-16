# 77: Using the Tab Control

The `Tab Control` is a standard Access control that allows you to create a tabbed interface on a form, similar to the `MultiPage` control in Excel UserForms.

It is an excellent way to organize a large number of controls into logical groups, preventing your forms from becoming too cluttered and overwhelming for the user.

## Creating a Tab Control

1.  Open a form in Design View.
2.  From the `Design` tab, select the `Tab Control` from the controls gallery.
3.  Draw a rectangle on your form. The control will be created with two default tabs.

## Configuring the Tab Control

-   **Adding/Deleting Pages:** Right-click on the tab area and choose `Insert Page` or `Delete Page`.
-   **Renaming Pages:** Click on a tab to select that page. In the Property Sheet, you can set its:
    -   `Name`: The name to use in VBA (e.g., `pageCustomerDetails`).
    -   `Caption`: The text that appears on the tab itself (e.g., "Customer Details").
-   **Reordering Pages:** Right-click on the tab area and choose `Page Order...`.

Once you have your pages set up, you can click on each tab in Design View and place controls (textboxes, labels, buttons, etc.) onto that specific page.

## Using the Tab Control in VBA

You can programmatically switch between tabs, access controls on a specific page, and respond to the `Change` event of the tab control itself.

### Accessing Controls on a Page

Even though controls are on a specific page, they still belong directly to the **form**. You do not need a special reference to the page.

```vba
' In a form's code module

Private Sub btnSave_Click()
    Dim customerName As String
    Dim contactNotes As String
    
    ' Get a value from a control on the first page
    customerName = Me.txtCustomerName.Value
    
    ' Get a value from a control on the second page
    contactNotes = Me.txtContactNotes.Value
    
    MsgBox "Saving data for " & customerName
End Sub
```

### Changing the Active Tab

The value of the tab control corresponds to the zero-based index of the active page. You can set this value to change the visible tab.

```vba
' In a form's code module

Private Sub btnGoToNotes_Click()
    ' Switch to the second tab (index = 1)
    Me.tabMain.Value = 1
    
    ' Set the focus to a control on that page
    Me.txtContactNotes.SetFocus
End Sub

Private Sub btnGoToDetails_Click()
    ' Switch to the first tab (index = 0)
    Me.tabMain.Value = 0
End Sub
```

### The `Change` Event

The `Change` event of the tab control fires whenever the user clicks on a different tab. You can use this to run code, such as requerying data on the page that is about to become visible.

```vba
' In a form's code module

Private Sub tabMain_Change()
    ' The .Value property holds the index of the tab that was just selected
    Select Case Me.tabMain.Value
        Case 0 ' Details Page
            MsgBox "Switched to Details tab."
        Case 1 ' Notes Page
            MsgBox "Switched to Notes tab."
            ' You might requery a subform on this page
            ' Me.subNotes.Requery
    End Select
End Sub
```

The Tab Control is a fundamental tool for designing clean, organized, and user-friendly forms in Access.
