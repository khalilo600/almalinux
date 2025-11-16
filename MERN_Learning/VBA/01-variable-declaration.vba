Sub VariableDeclarationExample()
    ' Incorrect way (syntax error in VBA)
    ' Dim s As String = "Nasr"

    ' Correct way: Declare first, then assign
    Dim s As String
    s = "Nasr"
    MsgBox "The value of s is: " & s

    ' Best practice: Use Option Explicit at the top of your module
    ' This forces all variables to be declared.
End Sub