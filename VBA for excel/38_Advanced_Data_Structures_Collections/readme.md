# 38: Advanced Data Structures (Collections)

While Arrays and Dictionaries handle many scenarios, the `Collection` object is another built-in VBA data structure that is useful for creating simple lists of items.

A `Collection` is an ordered set of items that can be referred to as a unit. You can add, remove, and retrieve items from it.

## Characteristics of a Collection

-   **Ordered:** Items are stored in the order they are added.
-   **1-Based Indexing:** The index for items in a collection starts at 1.
-   **Heterogeneous:** A single collection can hold items of different data types (e.g., strings, numbers, objects).
-   **Keyed (Optional):** You can optionally assign a unique string `key` to an item, allowing you to retrieve it by key instead of by index.

## Creating a Collection

```vba
Dim myCollection As Collection
Set myCollection = New Collection
```

## Key Collection Methods

-   `.Add(Item, [Key], [Before], [After])`: Adds an item to the collection. `Item` is required. The other arguments are optional.
-   `.Remove(Index)` or `.Remove(Key)`: Removes an item by its index or its key.
-   `.Item(Index)` or `.Item(Key)`: Retrieves an item by its index or key. This is the default method.
-   `.Count`: Returns the number of items in the collection.

## Example: Managing a List of Tasks

This example shows how to use a collection to manage a to-do list.

```vba
Sub ToDoList()
    Dim tasks As New Collection
    
    ' --- Add items to the collection ---
    ' Add item without a key
    tasks.Add "Write the project proposal"
    
    ' Add item with a key for easy access
    tasks.Add "Prepare the presentation", Key:="preso"
    
    ' Add an item at a specific position
    tasks.Add "Review budget", Before:=2
    
    ' --- Accessing items ---
    Debug.Print "--- To-Do List ---"
    Debug.Print "Total tasks: " & tasks.Count
    
    ' Access by index (1-based)
    Debug.Print "Task 1: " & tasks.Item(1)
    
    ' Access by key
    Debug.Print "Presentation Task: " & tasks.Item("preso")
    
    ' --- Looping through the collection ---
    Dim task As Variant
    Debug.Print vbCrLf & "All Tasks:"
    For Each task In tasks
        Debug.Print "- " & task
    Next task
    
    ' --- Removing an item ---
    ' Remove by index
    tasks.Remove 1 ' Removes "Write the project proposal"
    
    ' Remove by key
    tasks.Remove "preso" ' Removes "Prepare the presentation"
    
    Debug.Print vbCrLf & "Remaining tasks: " & tasks.Count
    Debug.Print tasks(1) ' Now returns "Review budget"
    
    ' Clean up
    Set tasks = Nothing
End Sub
```

## Collection vs. Dictionary

Choose the right tool for the job:

| Feature | `Collection` | `Scripting.Dictionary` |
| :--- | :--- | :--- |
| **Purpose** | Simple, ordered lists. | Storing key-value pairs. Fast lookups. |
| **Library** | Built-in to VBA. | Requires `CreateObject("Scripting.Dictionary")`. |
| **Check for Exists**| No built-in method. Requires a slow loop. | Has a very fast `.Exists(key)` method. |
| **Uniqueness** | Allows duplicate items and keys (if used). | Keys must be unique. |
| **Modify Items** | Cannot directly modify an item. Must remove and re-add. | Can easily change the value associated with a key: `dict(key) = newValue`. |

**General Rule:**
-   Use a **`Collection`** for a simple, ordered list of items, especially if you need to insert items at specific positions.
-   Use a **`Dictionary`** when you need to check for the existence of an item quickly, store unique items, or associate a value with a key.
