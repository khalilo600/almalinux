# 92: Automating Slicers and Timelines

**Slicers** and **Timelines** are interactive controls that make it easy to filter PivotTables, PivotCharts, and Excel Tables. While they are designed for manual use, you can also control them with VBA.

Automating slicers is useful for programmatically changing the filters on a dashboard or report based on user input or other conditions.

## The SlicerCache Object

The key object for controlling a slicer is the `SlicerCache`. A single `SlicerCache` can be connected to multiple PivotTables and have multiple slicers (the UI elements) associated with it.

All slicer caches in a workbook are in the `ThisWorkbook.SlicerCaches` collection.

## Example: Controlling a Slicer

### 1. Setup

1.  Create a PivotTable.
2.  Select the PivotTable, go to the `PivotTable Analyze` tab, and click `Insert Slicer`.
3.  Choose a field to create a slicer for (e.g., "Region").
4.  Select the slicer. In the `Slicer` ribbon tab, click `Slicer Settings` and note the `Name to use in formulas` (e.g., `Slicer_Region`). This is the name of the `SlicerCache`.

### 2. VBA Code

This code shows how to get a reference to the slicer cache and manipulate its filters.

```vba
Sub ControlSlicer()
    Dim sc As SlicerCache
    Dim si As SlicerItem
    
    ' Get the slicer cache by its name
    On Error Resume Next
    Set sc = ThisWorkbook.SlicerCaches("Slicer_Region")
    If sc Is Nothing Then
        MsgBox "Slicer cache not found!", vbCritical
        Exit Sub
    End If
    On Error GoTo 0
    
    ' --- 1. Clear Existing Filter ---
    ' This deselects all items and sets the slicer to a "Select All" state.
    sc.ClearManualFilter
    MsgBox "Slicer has been cleared."
    Application.Wait Now + TimeValue("00:00:02")
    
    ' --- 2. Select a Single Item ---
    ' To select one item, you set the .Selected property of all other items to False.
    sc.ClearManualFilter ' Start fresh
    sc.SlicerItems("North").Selected = True
    MsgBox "Slicer is now filtered to 'North'."
    Application.Wait Now + TimeValue("00:00:02")
    
    ' --- 3. Select Multiple Items ---
    sc.ClearManualFilter
    sc.SlicerItems("North").Selected = True
    sc.SlicerItems("South").Selected = True
    MsgBox "Slicer is now filtered to 'North' and 'South'."
    Application.Wait Now + TimeValue("00:00:02")
    
    ' --- 4. Loop Through Items and Get Current State ---
    Debug.Print "--- Current Slicer State ---"
    For Each si In sc.SlicerItems
        Debug.Print si.Name & ": Selected = " & si.Selected
    Next si
    
    sc.ClearManualFilter
End Sub
```

### Explanation

-   **`SlicerCaches("Slicer_Region")`**: You reference the cache by the name you found in the Slicer Settings.
-   **`ClearManualFilter`**: This is the most important method. It resets the slicer to show all items. You should almost always call this before applying a new filter to avoid strange multi-selection behavior.
-   **`SlicerItems`**: A slicer cache contains a collection of `SlicerItem` objects, one for each unique value in the field.
-   **`.Selected = True/False`**: You filter the slicer by setting the `.Selected` property of the items you want to see to `True` and all others to `False`. Note that when you start, you must explicitly set the items you *don't* want to `False` if you are trying to select just one.

Automating slicers allows you to create dynamic dashboards where a user might select an option from a UserForm dropdown, and your code can then update multiple slicers and timelines to filter all the visuals on the sheet accordingly.
