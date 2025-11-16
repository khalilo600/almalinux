# 57: Code Performance & Optimization (Part 2)

Beyond turning off screen updating and calculation, the next biggest performance gain in VBA comes from minimizing the number of times you transfer data between your code and the worksheet.

**The Golden Rule:** Reading from and writing to the worksheet is slow. Processing data in memory is fast.

Therefore, you should read your data from the worksheet into an array in one single operation, process the array in memory, and then write the results back to the worksheet in one single operation.

## The Slow Way: Looping Through Cells

This is a common pattern for beginners, but it is extremely inefficient.

```vba
Sub SlowMethod_LoopingCells()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    
    Dim i As Long
    Dim lastRow As Long
    lastRow = 20000 ' Using a large number for the example
    
    ws.Cells.Clear
    ws.Range("A1:A" & lastRow).Value = 1 ' Setup some data
    
    Dim startTime As Double
    startTime = Timer ' Start the clock
    
    ' SLOW: Reading and writing one cell at a time inside a loop
    For i = 1 To lastRow
        ws.Cells(i, 2).Value = ws.Cells(i, 1).Value * 10
    Next i
    
    Debug.Print "Slow Method Duration: " & Timer - startTime & " seconds"
    ' On a typical machine, this might take several seconds.
End Sub
```
In this code, we are making 40,000 trips to the worksheet (20,000 reads and 20,000 writes).

## The Fast Way: Processing in an Array

This method reads all the data at once, processes it in a fast memory loop, and writes it all back at once.

```vba
Sub FastMethod_UsingArray()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    
    Dim i As Long
    Dim lastRow As Long
    lastRow = 20000
    
    ws.Cells.Clear
    Dim sourceRange As Range
    Set sourceRange = ws.Range("A1:A" & lastRow)
    sourceRange.Value = 1
    
    Dim startTime As Double
    startTime = Timer
    
    ' --- The Fast Method ---
    Dim dataArray As Variant
    Dim outputArray As Variant
    
    ' 1. Read the entire range into an array in one step
    dataArray = sourceRange.Value
    
    ' Create an output array of the same size
    ReDim outputArray(1 To UBound(dataArray, 1), 1 To 1)
    
    ' 2. Process the data in memory (this is extremely fast)
    For i = 1 To UBound(dataArray, 1)
        outputArray(i, 1) = dataArray(i, 1) * 10
    Next i
    
    ' 3. Write the entire output array to the worksheet in one step
    ws.Range("B1").Resize(UBound(outputArray, 1), 1).Value = outputArray
    
    Debug.Print "Fast Method Duration: " & Timer - startTime & " seconds"
    ' This will typically be almost instantaneous (e.g., < 0.1 seconds).
End Sub
```

### Explanation

1.  **Read to Array:** When you assign a multi-cell range's `.Value` to a `Variant` variable, VBA automatically creates a 2-dimensional array containing all the data. This is one single, efficient read operation.
2.  **Process in Memory:** Looping through an array in memory is orders of magnitude faster than looping through cells on a worksheet.
3.  **Write from Array:** You can assign a 2D array to a worksheet `Range` of the same dimensions, and it will populate all the cells in one single, efficient write operation.

This "Array Swap" technique is fundamental to writing high-performance VBA applications. For any non-trivial data manipulation task, you should always process the data in an array rather than directly on the worksheet.
