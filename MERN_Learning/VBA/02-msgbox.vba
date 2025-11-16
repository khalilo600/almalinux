Sub SimpleMessage()
    MsgBox "Hello, World!"
End Sub

Sub MessageWithTitle()
    MsgBox "Operation completed successfully.", , "Status Update"
End Sub

Sub ConfirmAction()
    Dim response As VbMsgBoxResult
    response = MsgBox("Do you want to proceed?", vbYesNo + vbQuestion, "Confirmation")

    If response = vbYes Then
        MsgBox "You chose Yes!"
    Else
        MsgBox "You chose No!"
    End If
End Sub

Sub HandleError()
    Dim response As VbMsgBoxResult
    response = MsgBox("An unexpected error occurred!", vbAbortRetryIgnore + vbCritical, "Error")

    If response = vbAbort Then
        MsgBox "Aborting operation."
    ElseIf response = vbRetry Then
        MsgBox "Retrying operation."
    Else ' response = vbIgnore
        MsgBox "Ignoring error."
    End If
End Sub