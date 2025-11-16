# 79: Timer-based Events with `Application.OnTime`

`Application.OnTime` is a method that allows you to schedule a VBA procedure to run at a specific time of day, or after a certain amount of time has passed.

This is useful for:
-   Creating a macro that runs automatically at a set time (e.g., a report that runs at 5 PM).
-   Creating a recurring task (e.g., auto-saving the workbook every 10 minutes).
-   Displaying reminders or alerts.
-   Creating short delays in your code that, unlike `Application.Wait`, do not freeze the Excel user interface.

## Syntax

`Application.OnTime(EarliestTime, Procedure, [LatestTime], [Schedule])`

-   **`EarliestTime`**: The time you want the procedure to run. This is a `Date` value.
-   **`Procedure`**: The name of the macro to run, as a string (e.g., `"MyMacro"`).
-   **`LatestTime`**: (Optional) If Excel is busy at `EarliestTime`, it will keep trying until `LatestTime`. If it still can't run, the schedule is cancelled.
-   **`Schedule`**: (Optional) If `True` (the default), it schedules the procedure. If `False`, it **cancels** a previously set schedule.

## Example 1: Running a Macro at a Specific Time

This will schedule a macro to run 10 seconds from now.

```vba
' In a Standard Module

Public Sub ScheduleTheMacro()
    Dim runTime As Date
    runTime = Now + TimeValue("00:00:10") ' 10 seconds from now
    
    Application.OnTime EarliestTime:=runTime, Procedure:="ShowAlert"
    
    MsgBox "An alert has been scheduled to run at " & Format(runTime, "hh:mm:ss AM/PM")
End Sub

' This is the macro that will be run by the schedule
Public Sub ShowAlert()
    MsgBox "This is the scheduled alert!", vbInformation
End Sub
```

When you run `ScheduleTheMacro`, you will see the first message box immediately. Then, 10 seconds later, the `ShowAlert` macro will run automatically and show the second message box.

## Example 2: Creating a Recurring Task (Auto-Save)

To create a recurring task, the scheduled procedure must schedule *itself* to run again.

```vba
' In a Standard Module

' Public variable to hold the next scheduled time
Public nextSaveTime As Date

Public Sub StartAutoSave()
    ' Run the save routine now, and schedule the next one for 1 minute from now
    nextSaveTime = Now + TimeValue("00:01:00")
    Application.OnTime EarliestTime:=nextSaveTime, Procedure:="AutoSaveRoutine"
    
    MsgBox "Auto-save has been started and will run every minute."
End Sub

Public Sub AutoSaveRoutine()
    ' Save the workbook
    ThisWorkbook.Save
    Debug.Print "Workbook saved at " & Now()
    
    ' --- Reschedule this same macro to run again ---
    nextSaveTime = Now + TimeValue("00:01:00")
    Application.OnTime EarliestTime:=nextSaveTime, Procedure:="AutoSaveRoutine"
End Sub
```

## How to Cancel a Scheduled Task

To cancel an `OnTime` event, you must call the method again with the **exact same `EarliestTime` and `Procedure`** arguments, but with `Schedule:=False`.

This is why it's important to store the scheduled time in a public variable.

```vba
' In the same Standard Module as the Auto-Save example

Public Sub StopAutoSave()
    On Error Resume Next ' In case the schedule has already run
    
    ' Cancel the previously scheduled event
    Application.OnTime EarliestTime:=nextSaveTime, _
                       Procedure:="AutoSaveRoutine", _
                       Schedule:=False
                       
    If Err.Number = 0 Then
        MsgBox "Auto-save has been stopped."
    Else
        MsgBox "Could not stop auto-save. It may not have been running."
    End If
    On Error GoTo 0
End Sub
```
