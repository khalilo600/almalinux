# 37: Using the Windows API in Access

The Windows API (Application Programming Interface) is a library of functions built into Windows that you can call from VBA to perform tasks not natively supported by Access.

**Warning:** Calling the API is an advanced technique. An incorrect declaration or bad arguments can crash Access.

## Declaring API Functions

To use an API function, you must first declare it at the top of a **standard module**. You must use the `PtrSafe` keyword and conditional compilation to ensure your code works on both 32-bit and 64-bit versions of Office.

```vba
' Universal declaration for 32/64-bit
#If VBA7 Then
    Private Declare PtrSafe Function FunctionName Lib "LibraryName" (arguments) As ReturnType
#Else
    Private Declare Function FunctionName Lib "LibraryName" (arguments) As ReturnType
#End If
```

## Example 1: The File Open/Save Dialog

Access doesn't have a built-in, easy-to-use file picker dialog. The Windows API provides a very powerful one via the `comdlg32.dll` library.

This is a complex but extremely useful function to have in your library.

**The Code:**
This complete code can be placed in a standard module.

```vba
' In a Standard Module

' API constants and types needed for the dialog
Private Type OPENFILENAME
    lStructSize As Long
    hwndOwner As LongPtr
    hInstance As LongPtr
    lpstrFilter As String
    lpstrCustomFilter As String
    nMaxCustFilter As Long
    nFilterIndex As Long
    lpstrFile As String
    nMaxFile As Long
    lpstrFileTitle As String
    nMaxFileTitle As Long
    lpstrInitialDir As String
    lpstrTitle As String
    flags As Long
    nFileOffset As Integer
    nFileExtension As Integer
    lpstrDefExt As String
    lCustData As LongPtr
    lpfnHook As LongPtr
    lpTemplateName As String
End Type

Private Const OFN_FILEMUSTEXIST = &H1000
Private Const OFN_PATHMUSTEXIST = &H800

#If VBA7 Then
    Private Declare PtrSafe Function GetOpenFileName Lib "comdlg32.dll" Alias "GetOpenFileNameA" (pOpenfilename As OPENFILENAME) As Long
#Else
    Private Declare Function GetOpenFileName Lib "comdlg32.dll" Alias "GetOpenFileNameA" (pOpenfilename As OPENFILENAME) As Long
#End If

' A wrapper function to make the API call easier to use
Public Function ShowFileOpenDialog() As String
    Dim ofn As OPENFILENAME
    Dim strFilter As String
    Dim strFile As String
    
    strFilter = "All Files (*.*)" & vbNullChar & "*.*" & vbNullChar & _
                "Text Files (*.txt)" & vbNullChar & "*.txt" & vbNullChar
                
    strFile = String(255, vbNullChar)
    
    With ofn
        .lStructSize = Len(ofn)
        .hwndOwner = Application.hWndAccessApp
        .lpstrFilter = strFilter
        .nFilterIndex = 1
        .lpstrFile = strFile
        .nMaxFile = Len(strFile)
        .lpstrTitle = "Please select a file"
        .flags = OFN_FILEMUSTEXIST Or OFN_PATHMUSTEXIST
    End With
    
    If GetOpenFileName(ofn) <> 0 Then
        ShowFileOpenDialog = Trim(Left(ofn.lpstrFile, InStr(ofn.lpstrFile, vbNullChar) - 1))
    Else
        ShowFileOpenDialog = ""
    End If
End Function

' A sub to test the dialog
Sub TestFileDialog()
    Dim selectedFile As String
    selectedFile = ShowFileOpenDialog()
    
    If selectedFile <> "" Then
        MsgBox "You selected: " & selectedFile
    Else
        MsgBox "You cancelled the dialog."
    End If
End Sub
```

## Example 2: Checking Network Connection Status

This API call checks if a network connection is alive.

```vba
' In a Standard Module

#If VBA7 Then
    Private Declare PtrSafe Function IsNetworkAlive Lib "Sensapi.dll" (ByRef lpdwFlags As Long, ByVal dwReserved As Long) As Long
#Else
    Private Declare Function IsNetworkAlive Lib "Sensapi.dll" (ByRef lpdwFlags As Long, ByVal dwReserved As Long) As Long
#End If

Public Function IsConnectedToNetwork() As Boolean
    Dim flags As Long
    IsConnectedToNetwork = (IsNetworkAlive(flags, 0) <> 0)
End Function

Sub CheckConnection()
    If IsConnectedToNetwork() Then
        MsgBox "A network connection is available."
    Else
        MsgBox "No active network connection found."
    End If
End Sub
```

By creating simple wrapper functions like `ShowFileOpenDialog` and `IsConnectedToNetwork`, you can hide the complexity of the API calls and create a library of powerful, reusable tools for your applications.
