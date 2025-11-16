# 55: Practical Win32 API Examples

This topic provides some simple, safe, and useful examples of how to declare and use Windows API functions in your VBA code.

**Remember:** Always place `Declare` statements at the very top of a **standard module**.

## Example 1: Get the Current Windows User Name

This is a classic, simple example. We will call the `GetUserNameA` function from the `advapi32.dll` library.

### The Code

```vba
' In a Standard Module

Option Explicit

' 1. API Declaration
#If VBA7 Then
    Private Declare PtrSafe Function GetUserNameA Lib "advapi32.dll" ( _
        ByVal lpBuffer As String, _
        ByRef nSize As Long) As Long
#Else
    Private Declare Function GetUserNameA Lib "advapi32.dll" ( _
        ByVal lpBuffer As String, _
        ByRef nSize As Long) As Long
#End If

' 2. Wrapper Function
' It's a best practice to wrap API calls in your own, simpler VBA function.
Public Function GetCurrentUser() As String
    Dim buffer As String
    Dim bufferSize As Long
    
    ' Set the initial size of the buffer
    bufferSize = 255
    buffer = String(bufferSize, vbNullChar) ' Fill buffer with null characters
    
    ' Call the API function
    GetUserNameA buffer, bufferSize
    
    ' The buffer is now filled with the user name, but it has extra nulls.
    ' We need to trim it.
    If bufferSize > 0 Then
        GetCurrentUser = Left(buffer, bufferSize - 1)
    Else
        GetCurrentUser = ""
    End If
End Function

' 3. A Sub to Test the Wrapper Function
Sub ShowUser()
    Dim userName As String
    userName = GetCurrentUser()
    
    MsgBox "The current Windows user is: " & userName
End Sub
```

### Explanation

1.  **Declaration:** We declare the `GetUserNameA` function using the universal syntax for 32/64-bit compatibility.
2.  **Wrapper Function:** This is a key concept. We create a simple VBA function (`GetCurrentUser`) that hides the complexity of the API call.
3.  **Buffer:** Many API functions that return strings work by filling a "buffer" that you provide. We create a string of a fixed length (`String(255, vbNullChar)`) and pass it to the function.
4.  **`ByRef nSize`:** The `nSize` argument is passed `ByRef`. This is because the API function modifies its value. We pass it the maximum size of our buffer, and the function returns the actual length of the username written to the buffer.
5.  **Trimming the Result:** The `buffer` will contain the username followed by many null characters. The `Left(buffer, bufferSize - 1)` part cleans up the string to get only the actual name.

## Example 2: Make a Beep Sound

This is a very simple API call that does not require complex buffers.

```vba
' In a Standard Module

#If VBA7 Then
    Private Declare PtrSafe Function MessageBeep Lib "user32" (ByVal uType As Long) As Long
#Else
    Private Declare Function MessageBeep Lib "user32" (ByVal uType As Long) As Long
#End If

Public Sub MakeSystemSound(Optional soundType As Long = 0)
    ' 0 = Standard Beep
    ' 16 = Hand (Error)
    ' 32 = Question
    ' 48 = Exclamation
    ' 64 = Asterisk (Information)
    MessageBeep soundType
End Sub

Sub TestSounds()
    MakeSystemSound 64 ' Play the Information sound
    MsgBox "This is an informational message."
    
    MakeSystemSound 16 ' Play the Error sound
    MsgBox "This is an error message.", vbCritical
End Sub
```
This example shows how you can easily call API functions to add system-level functionality to your applications.
