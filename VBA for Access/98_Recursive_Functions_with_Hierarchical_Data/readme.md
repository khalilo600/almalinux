# 98: Recursive Functions with Hierarchical Data

**Recursion** is a powerful programming technique where a function calls itself to solve a problem. It is particularly well-suited for processing **hierarchical data**—data where records have a parent-child relationship with other records in the same table.

A classic example of this is an employee-manager hierarchy, where each employee record has a `ManagerID` field that points to the `EmployeeID` of their manager.

## The Problem: An Organizational Chart

Given a table of employees, how can you display the entire organizational structure in a tree-like format?

**`tblEmployees` Table:**
| EmployeeID | EmployeeName | ManagerID |
| :--- | :--- | :--- |
| 1 | CEO | *Null* |
| 2 | VP Sales | 1 |
| 3 | VP Marketing | 1 |
| 4 | Sales Rep A | 2 |
| 5 | Sales Rep B | 2 |
| 6 | Marketing Asst | 3 |

## The Solution: A Recursive Function

We can create a function that takes an `EmployeeID` as an argument and finds all the employees who report to that ID. For each employee it finds, it then **calls itself** to find *their* direct reports, and so on.

This example will use recursion to print the hierarchy to the Immediate Window.

```vba
' In a Standard Module

Public Sub ShowOrgChart()
    Debug.Print "--- Organizational Chart ---"
    ' Start the process by finding all employees with no manager (the top level)
    ProcessSubordinates Null, 0
End Sub

Private Sub ProcessSubordinates(ByVal managerID As Variant, ByVal indentLevel As Integer)
    Dim rs As DAO.Recordset
    Dim sql As String
    
    ' Build a SQL string to find direct reports for the given managerID.
    ' We have to handle the case where managerID is Null.
    If IsNull(managerID) Then
        sql = "SELECT EmployeeID, EmployeeName FROM tblEmployees WHERE ManagerID IS NULL"
    Else
        sql = "SELECT EmployeeID, EmployeeName FROM tblEmployees WHERE ManagerID = " & managerID
    End If
    
    Set rs = CurrentDb.OpenRecordset(sql)
    
    ' The Base Case: If the recordset is empty, the function will simply exit.
    Do While Not rs.EOF
        ' Print the current employee's name, indented by the current level
        Debug.Print String(indentLevel * 4, " ") & "- " & rs!EmployeeName
        
        ' --- The Recursive Step ---
        ' Call this same function for the current employee, increasing the indent level.
        ProcessSubordinates rs!EmployeeID, indentLevel + 1
        
        rs.MoveNext
    Loop
    
    rs.Close
    Set rs = Nothing
End Sub
```

### How to Run and Output

Run the `ShowOrgChart` sub. The output in the Immediate Window (`Ctrl+G`) will be:

```
--- Organizational Chart ---
- CEO
    - VP Sales
        - Sales Rep A
        - Sales Rep B
    - VP Marketing
        - Marketing Asst
```

### Explanation

1.  **`ShowOrgChart`**: The starting procedure. It makes the initial call to `ProcessSubordinates`, passing `Null` as the `managerID` to find the top-level employees.
2.  **`ProcessSubordinates(managerID, indentLevel)`**: 
    -   It opens a recordset to find all employees who report directly to the given `managerID`.
    -   It loops through these employees.
    -   For each employee, it prints their name, using `String(indentLevel * 4, " ")` to create the visual indentation.
    -   It then calls **itself** for the current employee (`ProcessSubordinates rs!EmployeeID, ...`), passing the current employee's ID as the new `managerID` and increasing the `indentLevel` by one.
3.  **The Base Case:** The recursion stops when an employee has no direct reports. In that case, the recordset opened within `ProcessSubordinates` is empty, the `Do While` loop does not run, and the function simply exits, returning control to the function that called it.

This is an elegant solution for navigating tree-like data structures.
