# 97: The Singleton Pattern for Global State

The **Singleton Pattern** is a design pattern that restricts a class to a single instance and provides a global point of access to that instance. 

This is the ideal solution for managing global application settings or resources in a structured, object-oriented way, as an alternative to using a collection of `TempVars` or global variables in a module.

## Implementing the Singleton in VBA

The key to the pattern in VBA is to create a class with its `Instancing` property set to `Private`, and then provide a single public function in a standard module that is responsible for creating and returning the single instance.

### 1. The Singleton Class (`CAppSettings`)

1.  Create a new Class Module and name it `CAppSettings`.
2.  In the class's Property Sheet (F4), change the **`Instancing`** property to **`1 - Private`**. This is the crucial step that prevents code outside the class from using `New CAppSettings`.
3.  Add the properties and methods for your global settings.

```vba
' In Class Module: CAppSettings
' **Instancing property must be set to 1 - Private**

Option Explicit

' Public properties to hold global state
Public CurrentUserID As Long
Public CurrentUserName As String
Public ConnectionString As String

' The constructor runs only once, when the single instance is created
Private Sub Class_Initialize()
    Debug.Print "Singleton AppSettings object created."
    ' You could load these settings from a table or file
    Me.ConnectionString = "DefaultConnectionString"
End Sub
```

### 2. The Global Access Function

In a **standard module**, create the public function that will act as the global access point.

```vba
' In a Standard Module (e.g., modGlobal)

Option Explicit

' This private variable holds the one and only instance of the class
Private m_Settings As CAppSettings

' This is the global access point. All code will call this function.
Public Function AppSettings() As CAppSettings
    ' If the object has not been created yet...
    If m_Settings Is Nothing Then
        ' ...create it.
        Set m_Settings = New CAppSettings
    End If
    
    ' Return the single instance
    Set AppSettings = m_Settings
End Function
```

### 3. Using the Singleton

Now, from anywhere in your application, you can get the global settings object by calling the `AppSettings()` function. Every call will return the exact same object instance.

```vba
' In a login form's code
Private Sub btnLogin_Click()
    ' ... user validation ...
    
    ' Set properties on the global settings object
    AppSettings.CurrentUserID = 101
    AppSettings.CurrentUserName = "Admin"
    
    MsgBox "Welcome, " & AppSettings.CurrentUserName
End Sub

' In another form or module
Sub DoSomething()
    ' Access the properties set from the login form
    If AppSettings.CurrentUserID > 0 Then
        Debug.Print "Performing action as user: " & AppSettings.CurrentUserName
    Else
        Debug.Print "No user is logged in."
    End If
End Sub

Sub TestSingleton()
    DoSomething ' Prints "No user is logged in."
    
    ' Simulate a login
    AppSettings.CurrentUserID = 50
    AppSettings.CurrentUserName = "TestUser"
    
    DoSomething ' Prints "Performing action as user: TestUser"
End Sub
```

Because every part of the application calls the same `AppSettings()` function, they all share the same instance of the `CAppSettings` object, ensuring that the application state (`CurrentUserID`, etc.) is consistent everywhere.
