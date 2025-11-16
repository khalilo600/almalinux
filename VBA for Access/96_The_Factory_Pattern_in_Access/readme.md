# 96: The Factory Pattern in Access

The **Factory Pattern** is a design pattern that provides a centralized way to create objects without the calling code needing to know the exact class of object being created. It encapsulates the creation logic in one place.

This is useful in Access when you need to create different types of objects based on some condition, such as creating different report generator objects for different report types.

## The Problem

Imagine you have several classes that can generate a report, all sharing a common interface `IReportGenerator`. 
- `CrosstabReportGenerator`
- `MailingLabelsReportGenerator`
- `SummaryReportGenerator`

Without a factory, your code might look like this:

```vba
Dim generator As IReportGenerator
Select Case reportType
    Case "CROSSTAB": Set generator = New CCrosstabReportGenerator
    Case "LABELS": Set generator = New CMailingLabelsReportGenerator
    Case "SUMMARY": Set generator = New CSummaryReportGenerator
End Select
generator.Generate
```
If you add a new report type, you have to find and update every `Select Case` block. 

## The Solution: A Report Factory

A factory class centralizes this `Select Case` logic.

### 1. The Interface (`IReportGenerator`)

All generator classes must implement this interface.

```vba
' In Class Module: IReportGenerator
Public Sub Generate(ByVal reportID As Long)
End Sub
```

### 2. The Concrete Classes

Each class provides its own implementation.

```vba
' In Class Module: CSummaryReportGenerator
Implements IReportGenerator

Private Sub IReportGenerator_Generate(ByVal reportID As Long)
    Debug.Print "Generating a SUMMARY report for ID: " & reportID
    ' ... logic to open a summary report ...
End Sub
```

### 3. The Factory (`CReportFactory`)

This class contains the logic for creating the correct object.

```vba
' In Class Module: CReportFactory

Public Function CreateGenerator(ByVal reportType As String) As IReportGenerator
    Select Case UCase(reportType)
        Case "CROSSTAB"
            Set CreateGenerator = New CCrosstabReportGenerator
        Case "LABELS"
            Set CreateGenerator = New CMailingLabelsReportGenerator
        Case "SUMMARY"
            Set CreateGenerator = New CSummaryReportGenerator
        Case Else
            ' Optionally, raise an error or return a default object
            Err.Raise 999, "CReportFactory", "Unknown report type"
    End Select
End Function
```

### 4. Using the Factory

Now, your main code is much simpler and is decoupled from the concrete classes.

```vba
' In a Standard Module

Sub RunReport(ByVal reportID As Long, ByVal reportType As String)
    Dim factory As New CReportFactory
    Dim reportGenerator As IReportGenerator
    
    On Error GoTo ErrorHandler
    
    ' Ask the factory to give us the correct object
    Set reportGenerator = factory.CreateGenerator(reportType)
    
    ' Use the object. We don't care what kind it is, only that
    ' it implements the IReportGenerator interface.
    reportGenerator.Generate reportID
    
    Exit Sub

ErrorHandler:
    MsgBox "Could not generate report. " & Err.Description, vbCritical
End Sub

Sub TestFactories()
    RunReport 101, "SUMMARY"
    RunReport 102, "LABELS"
End Sub
```

By using the Factory Pattern, you centralize the object creation logic. If you invent a new `CChartReportGenerator` in the future, you only need to update the `Select Case` block in the factory. None of the code that *uses* the factory needs to change, making your application significantly easier to extend and maintain.
