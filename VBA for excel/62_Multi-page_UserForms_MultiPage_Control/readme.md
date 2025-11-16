# 62: Multi-page UserForms (MultiPage Control)

When you have a complex UserForm with many controls, it can become cluttered and overwhelming for the user. The `MultiPage` control is the perfect solution for this. It allows you to create a tabbed interface within a single UserForm, organizing controls into logical sections.

## Adding and Configuring a MultiPage Control

1.  Open your UserForm in the designer.
2.  From the `Toolbox`, select the `MultiPage` control and draw it onto your form.
3.  By default, it starts with two pages (tabs).
4.  **To add or remove pages:** Right-click on the tab area of the MultiPage control and select `New Page` or `Delete Page`.
5.  **To rename pages:**
    -   Click on a page's tab to select it.
    -   In the **Properties Window (F4)**, you can change its `Caption` (the text displayed on the tab) and its `(Name)` (the name you use to refer to it in code).

Now you can add controls (textboxes, labels, etc.) to each page independently. Just click on the tab you want to edit and drag controls onto that page.

## Example: A Settings Dialog

Let's create a settings form with two tabs: "General" and "Advanced".

### 1. Design the Form

1.  Add a `MultiPage` control to your form. Name it `mpSettings`.
2.  You will have `Page1` and `Page2`.
3.  Select `Page1`. In the properties, change its `(Name)` to `pageGeneral` and its `Caption` to `General`.
4.  Select `Page2`. In the properties, change its `(Name)` to `pageAdvanced` and its `Caption` to `Advanced`.
5.  On the **General** page, add a `CheckBox` named `chkEnableLogging` with the caption "Enable detailed logging".
6.  On the **Advanced** page, add a `TextBox` named `txtApiUrl` and a `Label` with the caption "API Endpoint URL:".
7.  Add an "OK" button (`btnOK`) and a "Cancel" button (`btnCancel`) **outside** of the MultiPage control, at the bottom of the form.

## 2. Programming the MultiPage Control

You can switch between pages programmatically by setting the `Value` property of the MultiPage control. The `Value` is the zero-based index of the page.

```vba
' Switch to the first page ("General")
Me.mpSettings.Value = 0

' Switch to the second page ("Advanced")
Me.mpSettings.Value = 1
```

You can also refer to pages and the controls on them by name.

### Code for the OK Button

```vba
' In the UserForm's Code Module

Private Sub btnOK_Click()
    Dim loggingEnabled As Boolean
    Dim apiUrl As String
    
    ' --- Get values from the controls on the different pages ---
    
    ' Get value from the "General" page
    loggingEnabled = Me.pageGeneral.chkEnableLogging.Value
    ' You can also use the full path:
    ' loggingEnabled = Me.mpSettings.Pages("pageGeneral").chkEnableLogging.Value
    
    ' Get value from the "Advanced" page
    apiUrl = Me.pageAdvanced.txtApiUrl.Value
    
    ' --- Display the selected settings ---
    Dim msg As String
    msg = "Settings Saved:" & vbCrLf & vbCrLf
    msg = msg & "Logging Enabled: " & loggingEnabled & vbCrLf
    msg = msg & "API URL: " & apiUrl
    
    MsgBox msg, vbInformation
    
    ' ... code to save these settings ...
    
    Unload Me
End Sub

Private Sub btnCancel_Click()
    Unload Me
End Sub
```

When you run the form, you can switch between the "General" and "Advanced" tabs. The `btnOK` button is always visible and can access the controls on any of the pages, making it easy to gather all the inputs at once.
