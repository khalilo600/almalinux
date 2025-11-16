# 97: Factory Pattern for Object Creation

The **Factory Pattern** is a design pattern used to create objects without specifying the exact class of object that will be created. It encapsulates the logic of object creation in one central place, making your code more flexible and easier to manage.

This is useful when the type of object you need to create depends on some input or configuration setting.

## The Problem

Imagine you have an application that can export a report in different formats (e.g., PDF, CSV, XML). You might have different classes for each exporter:
- `CPdfExporter`
- `CCsvExporter`
- `CXMLExporter`

In your main code, you might have a `Select Case` block to decide which object to create:

```vba
Dim exporter As Object
Select Case exportFormat
    Case "PDF"
        Set exporter = New CPdfExporter
    Case "CSV"
        Set exporter = New CCsvExporter
    Case "XML"
        Set exporter = New CXMLExporter
End Select

exporter.Export(data)
```

This works, but it has a problem: if you add a new export format (e.g., `CJsonExporter`), you have to find and modify every `Select Case` block in your application that creates an exporter. This is tedious and error-prone.

## The Solution: A Factory

A factory is a class or a function that takes care of this creation logic for you.

### Step 1: Define a Common Interface

First, we ensure all our exporter classes share a common interface, so we know they all have an `.Export` method.

```vba
' In Class Module: IExporter

Public Sub Export(ByVal data As Variant)
End Sub
```

(Each concrete class like `CPdfExporter` would then `Implements IExporter`.)

### Step 2: Create the Factory

Now, we create a factory class that contains the `Select Case` logic.

```vba
' In Class Module: CExporterFactory

Public Function CreateExporter(ByVal format As String) As IExporter
    Select Case UCase(format)
        Case "PDF"
            Set CreateExporter = New CPdfExporter
        Case "CSV"
            Set CreateExporter = New CCsvExporter
        Case "XML"
            Set CreateExporter = New CXMLExporter
        Case Else
            ' Return a default or null object if format is unknown
            Set CreateExporter = Nothing
    End Select
End Function
```

### Step 3: Use the Factory

Now, our main code becomes much simpler. It doesn't need to know about any of the concrete exporter classes; it only needs to know about the factory.

```vba
' In a Standard Module

Sub GenerateReport(ByVal exportFormat As String)
    Dim factory As New CExporterFactory
    Dim exporter As IExporter
    
    ' Ask the factory to create the correct object for us
    Set exporter = factory.CreateExporter(exportFormat)
    
    If exporter Is Nothing Then
        MsgBox "Unknown export format: " & exportFormat
        Exit Sub
    End If
    
    Dim someData As Variant
    ' ... get the data to be exported ...
    
    ' Use the created object
    exporter.Export someData
End Sub

Sub TestFactory()
    GenerateReport "PDF"
    GenerateReport "CSV"
End Sub
```

## Benefits of the Factory Pattern

-   **Centralized Logic:** The logic for deciding which class to instantiate is all in one place (the factory). If you add a new `CJsonExporter`, you only have to update the `Select Case` block inside the factory, and the rest of your application will support it automatically.
-   **Decoupling:** Your main code is decoupled from the concrete classes. It only depends on the factory and the `IExporter` interface.
-   **Flexibility:** The factory can contain more complex logic, such as creating and configuring objects with specific settings before returning them.
