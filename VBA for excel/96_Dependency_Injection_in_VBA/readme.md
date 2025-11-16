# 96: Dependency Injection in VBA

**Dependency Injection (DI)** is a design pattern where an object receives its dependencies from an external source rather than creating them itself. This is a powerful concept that leads to more flexible, testable, and loosely coupled code.

## The Problem: Tight Coupling

Consider this common scenario:

```vba
' In Class Module: CReportGenerator

Public Sub GenerateReport()
    Dim logger As New CFileLogger ' <-- Dependency created here
    
    logger.Log "Starting report generation..."
    ' ... report logic ...
    logger.Log "Report generation complete."
End Sub
```

In this example, `CReportGenerator` is **tightly coupled** to `CFileLogger`. 
-   It *knows* it needs a `CFileLogger` specifically.
-   It is responsible for *creating* its own logger.

What if you later want to use a different logger, like `CDatabaseLogger` or a `CImmediateWindowLogger` for testing? You would have to go into the `CReportGenerator` class and change the code. This violates the Open/Closed Principle (code should be open for extension, but closed for modification).

## The Solution: Injecting the Dependency

With Dependency Injection, we "inject" the dependency (the logger) into the class, usually through its constructor or a property.

### Step 1: Define an Interface

First, we define an `ILogger` interface. This contract ensures that any logger we create will have a `.Log` method.

```vba
' In Class Module: ILogger

Public Sub Log(ByVal message As String)
End Sub
```

### Step 2: Create Concrete Implementations

Now we create different logger classes that all implement the `ILogger` interface.

```vba
' In Class Module: CFileLogger
Implements ILogger

Private Sub ILogger_Log(ByVal message As String)
    Debug.Print "(File) " & message ' Simplified for example
End Sub

' In Class Module: CDatabaseLogger
Implements ILogger

Private Sub ILogger_Log(ByVal message As String)
    Debug.Print "(Database) " & message ' Simplified for example
End Sub
```

### Step 3: Inject the Dependency

We refactor our `CReportGenerator` to accept any object that conforms to the `ILogger` interface.

```vba
' In Class Module: CReportGenerator

Private m_Logger As ILogger

' The dependency is injected via this public property
Public Property Set Logger(ByVal value As ILogger)
    Set m_Logger = value
End Property

Public Sub GenerateReport()
    If m_Logger Is Nothing Then
        Debug.Print "Logger not set!"
        Exit Sub
    End If
    
    m_Logger.Log "Starting report generation..."
    ' ... report logic ...
    m_Logger.Log "Report generation complete."
End Sub
```

### Step 4: The "Composition Root"

Finally, in our main startup procedure, we create the specific objects and "wire them up".

```vba
' In a Standard Module

Sub Main()
    Dim reportGen As New CReportGenerator
    Dim fileLog As New CFileLogger
    Dim dbLog As New CDatabaseLogger
    
    ' --- Scenario 1: Use the file logger ---
    Set reportGen.Logger = fileLog
    reportGen.GenerateReport
    
    Debug.Print "---"
    
    ' --- Scenario 2: Use the database logger ---
    Set reportGen.Logger = dbLog
    reportGen.GenerateReport
End Sub
```

**Output:**
```
(File) Starting report generation...
(File) Report generation complete.
---
(Database) Starting report generation...
(Database) Report generation complete.
```

Now, the `CReportGenerator` class has no idea what kind of logger it's using; it only knows that it has an object with a `.Log` method. We can create new kinds of loggers in the future without ever having to modify the `CReportGenerator` class itself. This makes our code much more flexible and easier to maintain and test.
