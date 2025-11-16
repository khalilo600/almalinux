# 78: Using SendKeys and its Dangers

`Application.SendKeys` is a VBA statement that sends one or more keystrokes to the active application, just as if you had typed them on the keyboard. 

It can be used to control applications that do not support Automation (OLE) or to automate simple, repetitive keyboard tasks.

**WARNING:** `SendKeys` is notoriously unreliable and should be considered a **last resort**. It is not robust and can have unpredictable side effects. 

## Why is `SendKeys` Dangerous?

1.  **It sends keys to the *active* window.** If the user switches to a different application (e.g., their email) while your macro is running, the keystrokes will be sent to that application instead of Excel. This can lead to unintended and potentially disastrous consequences.
2.  **Timing Issues:** `SendKeys` does not wait for the application to be ready to receive the keystrokes. You often have to add `Application.Wait` or `DoEvents` to your code to prevent timing issues, but this is just guesswork.
3.  **It's Fragile:** If the user interface of the application you are controlling changes (e.g., a menu is rearranged), your `SendKeys` sequence will fail.

**Always prefer to use object models (like automating Word or using ADO) whenever possible.** Only use `SendKeys` when there is absolutely no other option.

## Syntax

`Application.SendKeys(String, [Wait])`

-   **`String`**: The key or keys you want to send.
-   **`Wait`**: If `True`, VBA waits for the keystrokes to be processed before continuing. If `False` (default), the macro continues immediately.

### Special Key Codes

-   **Enter:** `{ENTER}` or `~`
-   **Tab:** `{TAB}`
-   **Ctrl:** `^`
-   **Alt:** `%`
-   **Shift:** `+`
-   **Function Keys:** `{F1}`, `{F2}`, etc.

To send a sequence, you group them. For example, to send `Ctrl+Shift+S`, you would use `^(+S)`.

## Example: Opening the Format Cells Dialog

This is a relatively safe example of using `SendKeys` to automate a command within Excel itself.

```vba
Sub OpenFormatCellsDialog()
    MsgBox "This macro will now send the keys 'Ctrl+1' to open the Format Cells dialog."
    
    ' Ensure the correct cell is active first
    Range("A1").Activate
    
    ' It's good practice to add a small delay
    Application.Wait Now + TimeValue("00:00:01")
    
    ' Send Ctrl+1
    Application.SendKeys "^1"
End Sub
```

## Example: Controlling an External Application (e.g., Notepad)

This demonstrates the more common (and more dangerous) use case.

```vba
Sub ControlNotepad()
    Dim shell As Object
    Set shell = CreateObject("WScript.Shell")
    
    ' 1. Open Notepad
    shell.Run "notepad.exe"
    
    ' 2. Wait for Notepad to open and become active
    ' This is a major point of failure - the timing is just a guess.
    Application.Wait Now + TimeValue("00:00:02")
    
    ' 3. Send keystrokes to Notepad (the active window)
    shell.SendKeys "Hello from Excel VBA!"
    shell.SendKeys "~"
    shell.SendKeys "This is a new line."
    
    ' Send Alt+F to open the File menu
    shell.SendKeys "%F"
    ' Send X to choose Exit
    shell.SendKeys "X"
    ' Send N to choose "Don't Save"
    shell.SendKeys "N"
    
    Set shell = Nothing
End Sub
```
This code is extremely fragile. If the user clicks back to Excel in that 2-second window, all the keystrokes will be sent to Excel instead of Notepad.
