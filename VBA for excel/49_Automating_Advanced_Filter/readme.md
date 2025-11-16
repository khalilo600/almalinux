# 49: Automating Advanced Filter

Excel's **Advanced Filter** is a powerful tool for filtering data with complex criteria. It can also be used to quickly extract a unique list of items from a column. You can fully automate this feature using VBA.

## How Advanced Filter Works

Advanced Filter requires three ranges:
1.  **List Range:** The source data you want to filter, including headers.
2.  **Criteria Range:** A range on a worksheet where you specify the filter criteria. It must have headers that exactly match headers in the List Range.
3.  **Copy To Range (Optional):** A range where you want to paste the filtered results. If omitted, the data is filtered in-place.

## Example 1: Extracting a List of Unique Records

This is one of the most common uses for Advanced Filter in VBA. It's a very fast way to get unique values from a list.

Let's say you have a list of regions in Column A, with duplicates.

|   | A       |
|---|---------|
| 1 | **Region**  |
| 2 | North   |
| 3 | South   |
| 4 | North   |
| 5 | East    |
| 6 | South   |

```vba
Sub GetUniqueList()
    Dim dataRange As Range
    Dim outputRange As Range
    
    With ThisWorkbook.Sheets("Sheet1")
        ' 1. Define the source data (must include the header)
        Set dataRange = .Range("A1:A6")
        
        ' 2. Define where to paste the unique list
        Set outputRange = .Range("C1")
    End With
    
    ' 3. Execute the Advanced Filter
    dataRange.AdvancedFilter Action:=xlFilterCopy, _
                             CopyToRange:=outputRange, _
                             Unique:=True
                             
    MsgBox "Unique list has been created in column C."
End Sub
```

### Explanation

-   `Action:=xlFilterCopy`: Specifies that we want to copy the results to a new location, not filter in-place.
-   `CopyToRange:=outputRange`: Specifies the top-left cell where the results should be pasted.
-   `Unique:=True`: This is the key parameter that tells Excel to only copy unique records.

## Example 2: Filtering with a Criteria Range

Now let's filter a larger dataset based on criteria.

**List Range (A1:C7):**
|   | Region | Product | Sales |
|---|--------|---------|-------|
| 1 | North  | Apples  | 500   |
| 2 | South  | Oranges | 800   |
| 3 | North  | Oranges | 700   |
| 4 | West   | Apples  | 400   |
| 5 | South  | Pears   | 600   |
| 6 | North  | Apples  | 900   |

**Criteria Range (E1:F2):**
To find all records where `Region` is "North" AND `Sales` are > 600.
|   | Region | Sales |
|---|--------|-------|
| 1 | North  | >600  |

```vba
Sub FilterWithCriteria()
    Dim listRange As Range
    Dim criteriaRange As Range
    Dim outputRange As Range
    
    With ThisWorkbook.Sheets("Sheet1")
        ' Setup the criteria on the sheet
        .Range("E1").Value = "Region"
        .Range("F1").Value = "Sales"
        .Range("E2").Value = "North"
        .Range("F2").Value = ">600"
        
        ' Define the ranges
        Set listRange = .Range("A1:C7")
        Set criteriaRange = .Range("E1:F2")
        Set outputRange = .Range("E5")
    End With
    
    ' Execute the filter
    listRange.AdvancedFilter Action:=xlFilterCopy, _
                             CriteriaRange:=criteriaRange, _
                             CopyToRange:=outputRange, _
                             Unique:=False
                             
    MsgBox "Filtered data has been copied starting at E5."
End Sub
```

### Criteria Rules

-   **AND logic:** Criteria on the same row are combined with AND (e.g., Region = "North" AND Sales > 600).
-   **OR logic:** Criteria on different rows are combined with OR. If we put `="South"` on row 3 of the criteria range, the logic would be (Region = "North" AND Sales > 600) OR (Region = "South").
