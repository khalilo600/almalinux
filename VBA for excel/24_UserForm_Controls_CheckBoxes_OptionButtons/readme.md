# 24: UserForm Controls (CheckBoxes and OptionButtons)

`CheckBox` and `OptionButton` controls are used for boolean (True/False) choices.

-   **CheckBox:** Used when the user can select zero, one, or multiple independent options. Each checkbox is its own True/False choice. (e.g., "Include formatting", "Email results").
-   **OptionButton (Radio Button):** Used when the user must select **only one** option from a group. OptionButtons must be grouped together to be mutually exclusive.

## Grouping OptionButtons

To make `OptionButton` controls work together, you must group them. There are two ways:
1.  **Implicitly:** All OptionButtons placed directly on the form are in one group.
2.  **Explicitly (Best Practice):** Place the OptionButtons inside a **`Frame`** control. All buttons inside the same Frame belong to one group, and you can have multiple frames on a single form for different groups of choices.

## Example Form

Let's create a form to generate a report.

### 1. Design the Form

1.  Insert a UserForm.
2.  **Add a `Frame` control.** Set its `Caption` to "Report Type".
3.  **Inside the Frame**, add two `OptionButton` controls.
    -   `optSummary`: Caption = "Summary Report"
    -   `optDetailed`: Caption = "Detailed Report"
    -   Set the `Value` of `optSummary` to `True` so it's the default selection.
4.  **On the form**, add two `CheckBox` controls.
    -   `chkIncludeCharts`: Caption = "Include Charts"
    -   `chkSendEmail`: Caption = "Send Email upon Completion"
5.  Add a `CommandButton` (`btnGenerate`) with the caption "Generate".

Your form should look roughly like this:
```
┌──────────────────────────┐
│ Report Options           │
├──────────────────────────┤
│ ┌ Report Type ────────┐  │
│ │ (o) Summary Report  │  │
│ │ ( ) Detailed Report │  │
│ └─────────────────────┘  │
│                          │
│ [x] Include Charts       │
│ [ ] Send Email...        │
│                          │
│      [ Generate ]        │
└──────────────────────────┘
```

### 2. Write the Code

Double-click the "Generate" button to write the code that checks the state of the controls.

```vba
' In the UserForm's Code Module

Private Sub btnGenerate_Click()
    Dim reportMsg As String
    reportMsg = "Generating report with the following options:" & vbCrLf & vbCrLf
    
    ' --- Check the OptionButtons --- 
    ' Since they are in a group, only one can be True.
    If Me.optSummary.Value = True Then
        reportMsg = reportMsg & "- Report Type: Summary" & vbCrLf
    Else ' Me.optDetailed.Value must be True
        reportMsg = reportMsg & "- Report Type: Detailed" & vbCrLf
    End If
    
    ' --- Check the CheckBoxes --- 
    ' Each CheckBox is independent.
    If Me.chkIncludeCharts.Value = True Then
        reportMsg = reportMsg & "- Including Charts: Yes" & vbCrLf
    Else
        reportMsg = reportMsg & "- Including Charts: No" & vbCrLf
    End If
    
    If Me.chkSendEmail.Value = True Then
        reportMsg = reportMsg & "- Send Email: Yes" & vbCrLf
    Else
        reportMsg = reportMsg & "- Send Email: No" & vbCrLf
    End If
    
    MsgBox reportMsg, vbInformation, "Report Settings"
    
    ' Here you would add the actual code to generate the report...
    
End Sub
```

When you run the form and click "Generate", the message box will accurately reflect the combination of choices you made.
