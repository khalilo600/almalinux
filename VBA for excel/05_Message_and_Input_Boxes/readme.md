# 05: Message and Input Boxes

VBA allows you to easily interact with the user through simple dialog boxes: `MsgBox` for displaying information and `InputBox` for gathering information.

## Message Box (`MsgBox`)

The `MsgBox` function displays a message to the user and can include different buttons (`OK`, `Cancel`, `Yes`, `No`) and icons.

### Simple Syntax
`MsgBox "Your message here"`

### Advanced Syntax
`result = MsgBox("Your message", [buttons], [title])`

-   **buttons**: A constant that defines which buttons and icon to show (e.g., `vbYesNo`, `vbCritical`).
-   **title**: The text in the title bar of the message box.
-   **result**: A variable that captures which button the user clicked (e.g., `vbYes`, `vbNo`).

### Example

```vba
Sub MsgBoxExamples()
    ' Simple message
    MsgBox "This is a simple message."

    ' Message with a title and an information icon
    MsgBox "Task complete!", vbInformation, "Status"

    ' Ask a Yes/No question and check the response
    Dim response As VbMsgBoxResult
    response = MsgBox("Do you want to continue?", vbYesNo + vbQuestion, "Confirmation")

    If response = vbYes Then
        MsgBox "You clicked Yes!"
    Else
        MsgBox "You clicked No!"
    End If
End Sub
```

## Input Box (`InputBox`)

The `InputBox` function prompts the user to enter a value.

### Syntax
`result = InputBox("Prompt message", [title], [default_value])`

-   **Prompt message**: The text that asks the user for input.
-   **title**: The text for the title bar.
-   **default_value**: A default value that appears in the input field.

### Example

```vba
Sub InputBoxExample()
    Dim userName As String

    ' Prompt the user for their name
    userName = InputBox("Please enter your name:", "User Input")

    ' Check if the user entered something (and didn't click Cancel)
    If userName <> "" Then
        MsgBox "Hello, " & userName & "!"
    Else
        MsgBox "You did not enter a name."
    End If
End Sub
```
