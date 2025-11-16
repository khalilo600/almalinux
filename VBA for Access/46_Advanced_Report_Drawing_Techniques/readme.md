# 46: Advanced Report Drawing Techniques

While most report formatting is done through the property sheet, you can use the `Print` event of a report section combined with the report's drawing methods to create highly customized, dynamic visuals.

This allows you to draw lines, circles, and boxes directly onto the report page as it is being generated.

## Key Drawing Methods

These methods are available on the `Report` object:

-   **`.Line(x1, y1) - (x2, y2), [color], [B], [F]`**: Draws a line or a box.
    -   `(x1, y1)` and `(x2, y2)` are the start and end coordinates.
    -   `color`: The color of the line (e.g., `vbRed`).
    -   `B`: If included, draws a box instead of a line.
    -   `F`: If `B` is also included, fills the box with the same color.
-   **`.Circle(x, y), radius, [color]`**: Draws a circle.
-   **`.PSet(x, y), [color]`**: Draws a single point (pixel).

## The Report Coordinate System

-   The coordinates are measured in **twips** (1/1440 of an inch).
-   The origin `(0, 0)` is the top-left corner of the **report**, not the current section.
-   You can use the `ScaleWidth` and `ScaleHeight` properties of the report to get its total dimensions.
-   You can use the `Top` and `Left` properties of a section or control to position your drawing relative to them.

## The `Print` Event

The `Print` event of a section (e.g., `Detail_Print`) is the best place to use drawing methods. It fires just before the section is printed, after all the data has been formatted and all controls have been sized and positioned. This ensures your drawing coordinates will be accurate.

## Example: Drawing a Box Around Negative Values

Let's say we have a report with a textbox `txtProfit` in the Detail section. We want to draw a red box around the entire detail section for any record where the profit is negative.

```vba
' In the report's code module

Private Sub Detail_Print(Cancel As Integer, PrintCount As Integer)
    ' Check the value of the profit for the current record
    If Me.txtProfit.Value < 0 Then
        ' --- Draw a red box around the entire Detail section ---
        
        Dim x1 As Single, y1 As Single
        Dim x2 As Single, y2 As Single
        
        ' Get the coordinates of the Detail section
        ' The coordinates are relative to the top-left of the report.
        x1 = Me.Section(acDetail).Left
        y1 = Me.Section(acDetail).Top
        
        ' Calculate the bottom-right corner
        x2 = x1 + Me.Section(acDetail).Width
        y2 = y1 + Me.Section(acDetail).Height
        
        ' Set the drawing properties
        Me.DrawWidth = 20 ' Width of the line in pixels (approx)
        Me.DrawStyle = 0 ' Solid line
        
        ' Draw the box. The B flag makes it a box.
        Me.Line (x1, y1)-(x2, y2), vbRed, B
    End If
End Sub
```

### How It Works

1.  The `Detail_Print` event fires for each record.
2.  We check the profit value.
3.  If it's negative, we get the `Top`, `Left`, `Width`, and `Height` properties of the Detail section itself (`Me.Section(acDetail)`).
4.  We use these properties to calculate the start `(x1, y1)` and end `(x2, y2)` coordinates for the box.
5.  We call the `.Line` method with the `B` flag, which tells it to draw a rectangle instead of a simple line.

This technique can be used for many purposes, such as drawing trend lines on top of data, creating custom separator bars, or visually highlighting entire sections based on complex criteria that are not possible with standard conditional formatting.
