# 98: Singleton Pattern in VBA

The **Singleton Pattern** is a design pattern that ensures a class has only one instance and provides a single, global point of access to it.

This is useful for managing global resources or application state, such as:
-   A global application configuration object.
-   A single logging object.
-   A single object for managing a database connection.

## The Problem

If you have a global configuration object, you want to make sure that all parts of your application are accessing the *exact same instance* of that object. You don't want different parts of the code creating their own separate configuration objects, which could lead to inconsistent state.

## Implementing the Singleton Pattern in VBA

Because VBA doesn't have private constructors or static variables in the same way as other languages, the implementation is slightly different but the principle is the same.

We will create a class and a way to get its single instance, creating it only if it doesn't already exist.

### Step 1: The Singleton Class (`CAppSettings`)

Create a class module for the object you want to be a singleton. The key is that its `Instancing` property must be `Private`.

1.  Create a new Class Module and name it `CAppSettings`.
2.  In the Properties window (F4) for the class, change the **`Instancing`** property from `2 - PublicNotCreatable` to **`1 - Private`**. This prevents anyone outside the class from creating a new instance of it with the `New` keyword.
3.  Add some properties to the class.

```vba
' In Class Module: CAppSettings
' Instancing property MUST be set to 1 - Private

Option Explicit

Public UserName As String
Public ApiKey As String

Private Sub Class_Initialize()
    ' This runs when the single instance is created
    Debug.Print "CAppSettings instance created."
    ' Load settings from a config file or document properties
    Me.UserName = "DefaultUser"
    Me.ApiKey = "ABC-123"
End Sub
```

### Step 2: The Global Access Point

Now, in a **standard module**, we create a public function that will be the only way to get an instance of the `CAppSettings` class.

```vba
' In a Standard Module (e.g., modGlobal)

Option Explicit

' This private variable will hold the single instance of our class
Private m_appSettings As CAppSettings

' This is the global access point function
Public Function AppSettings() As CAppSettings
    ' If the instance does not exist yet, create it
    If m_appSettings Is Nothing Then
        Set m_appSettings = New CAppSettings
    End If
    
    ' Return the single instance
    Set AppSettings = m_appSettings
End Function
```

### Step 3: Using the Singleton

Now, from anywhere in your application, you can get the global settings object by calling the `AppSettings()` function. You will always get the exact same instance.

```vba
' In any module

Sub Procedure1()
    Debug.Print "Procedure 1: Current user is " & AppSettings.UserName
    
    ' Modify the setting
    AppSettings.UserName = "Admin"
    Debug.Print "Procedure 1: User changed to " & AppSettings.UserName
End Sub

Sub Procedure2()
    ' This procedure will see the change made by Procedure1 because
    ' it is accessing the exact same object instance.
    Debug.Print "Procedure 2: Current user is " & AppSettings.UserName
End Sub

Sub TestSingleton()
    Procedure1
    Procedure2
End Sub
```

**Output:**
```
CAppSettings instance created.
Procedure 1: Current user is DefaultUser
Procedure 1: User changed to Admin
Procedure 2: Current user is Admin
```

Notice that "CAppSettings instance created" only prints once. Both procedures call the `AppSettings()` function, but the object is only created the first time. After that, every subsequent call returns the same, existing object, preserving its state across the entire application.
