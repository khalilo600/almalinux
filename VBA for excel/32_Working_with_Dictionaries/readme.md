# 32: Working with Dictionaries

A `Dictionary` object is one of the most useful data structures available to a VBA programmer, yet it is not part of the standard VBA library. It is part of the **Microsoft Scripting Runtime** library.

A Dictionary is a collection of **key-value pairs**. It is extremely efficient for:
-   Storing unique items.
-   Looking up a value associated with a specific key.

Think of it like a real-world dictionary: the "key" is the word you look up, and the "value" is its definition.

## Creating a Dictionary

Since it's not a native VBA object, you must create it. We will use **Late Binding** so you don't have to set a reference.

```vba
Dim myDict As Object
Set myDict = CreateObject("Scripting.Dictionary")
```

## Key Dictionary Methods and Properties

-   `.Add (key, item)`: Adds a new key-value pair to the dictionary. The `key` must be unique.
-   `.Exists(key)`: Returns `True` or `False` if a key exists in the dictionary. This is very fast.
-   `.Item(key)` or `myDict(key)`: Retrieves the value associated with a key.
-   `.Remove(key)`: Removes a key-value pair.
-   `.Count`: Returns the number of items in the dictionary.
-   `.Keys`: Returns an array of all the keys.
-   `.Items`: Returns an array of all the items (values).

## Example: Counting Unique Items

Let's say you have a long list of items in Column A and you want to get a unique list and a count of each item.

|   | A       |
|---|---------|
| 1 | Apple   |
| 2 | Banana  |
| 3 | Apple   |
| 4 | Orange  |
| 5 | Banana  |
| 6 | Apple   |

```vba
Sub CountUniqueItems()
    Dim dict As Object
    Set dict = CreateObject("Scripting.Dictionary")
    
    ' Optional: Make the dictionary case-insensitive
    dict.CompareMode = vbTextCompare
    
    Dim dataRange As Range
    Dim cell As Range
    Dim lastRow As Long
    
    With ThisWorkbook.Sheets("Sheet1")
        lastRow = .Cells(.Rows.Count, "A").End(xlUp).Row
        Set dataRange = .Range("A1:A" & lastRow)
    End With
    
    ' Loop through the data
    For Each cell In dataRange
        Dim currentItem As String
        currentItem = cell.Value
        
        If dict.Exists(currentItem) Then
            ' If the item is already a key, increment its count
            dict(currentItem) = dict(currentItem) + 1
        Else
            ' If it's a new item, add it with a count of 1
            dict.Add key:=currentItem, item:=1
        End If
    Next cell
    
    ' --- Display the results ---
    Dim key As Variant
    Dim outputSheet As Worksheet
    
    Set outputSheet = ThisWorkbook.Sheets.Add
    outputSheet.Name = "Unique Counts"
    outputSheet.Range("A1").Value = "Item"
    outputSheet.Range("B1").Value = "Count"
    
    Dim i As Integer
    i = 2
    
    For Each key In dict.Keys
        outputSheet.Cells(i, 1).Value = key
        outputSheet.Cells(i, 2).Value = dict(key)
        i = i + 1
    Next key
    
    MsgBox "Unique counts have been generated on the 'Unique Counts' sheet."
End Sub
```

### Why use a Dictionary over a Collection?

-   **Uniqueness:** Dictionaries can be set to enforce unique keys automatically.
-   **`.Exists` Method:** Dictionaries have a built-in, highly efficient `.Exists` method. With a Collection, you would have to build a slow, looping function to check if an item exists.
-   **Key-Value Pairs:** Dictionaries are designed to store a value *associated* with a key. Collections just store values.
