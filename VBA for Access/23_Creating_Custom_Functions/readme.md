# 23: Creating Custom Functions

A custom function, also known as a User-Defined Function (UDF), is a `Public Function` that you write in a **standard module**. 

Once created, this function becomes available to use almost anywhere in your Access application, just like a built-in function (e.g., `Date()` or `IIf()`).

## Why Create Custom Functions?

-   **Reusability:** If you have a complex calculation or piece of logic that you need in multiple places, putting it in a single function means you only have to write and maintain it once.
-   **Simplification:** You can simplify complex SQL statements or form expressions by encapsulating the logic within a function.
-   **Extensibility:** You can create functionality that doesn't exist in Access natively.

## Where to Use Custom Functions

-   **In VBA Code:** Call it from any other procedure.
-   **In Queries:** Use it as a calculated field or in the `WHERE` clause.
-   **On Forms and Reports:** Use it as the `Control Source` for a textbox or in expressions.

## Example 1: A Simple Calculation Function

Let's create a function to calculate the age of a person based on their birthdate.

**The Code:**
Place this code in a **standard module** (e.g., `modGlobalFunctions`).

```vba
' In a Standard Module

Public Function CalculateAge(ByVal birthDate As Date) As Integer
    If IsNull(birthDate) Or birthDate > Date Then
        CalculateAge = 0
    Else
        CalculateAge = DateDiff("yyyy", birthDate, Date)
        ' Adjust if the birthday hasn't happened yet this year
        If Date < DateSerial(Year(Date), Month(birthDate), Day(birthDate)) Then
            CalculateAge = CalculateAge - 1
        End If
    End If
End Function
```

**How to Use It:**

-   **In VBA:**
    `Dim age As Integer: age = CalculateAge(#1/15/1990#)`

-   **In a Query:**
    Create a calculated field in your query design grid:
    `EmployeeAge: CalculateAge([DateOfBirth])`

-   **On a Form:**
    Set the `Control Source` of a textbox to:
    `=CalculateAge([DateOfBirth])`

## Example 2: A Data Lookup Function

Custom functions are often used to look up a single value from a table. This is similar to Excel's `VLOOKUP` and is often simpler than creating a complex subquery.

The `DLookup` function already does this, but creating your own wrapper can be useful.

**The Code:**
```vba
' In a Standard Module

Public Function GetSetting(ByVal settingName As String) As Variant
    ' This function looks up a value from a settings table.
    ' It uses DLookup for simplicity.
    ' DLookup(FieldName, TableName, Criteria)
    GetSetting = DLookup("SettingValue", "tblSettings", "[SettingName] = '" & settingName & "'")
End Function
```

**How to Use It:**

Now, anywhere in your application, you can easily get a setting without having to write a full `DLookup` statement every time.

-   **In VBA:**
    `Dim timeout As Long: timeout = GetSetting("DefaultTimeout")`

-   **On a Form:**
    Set the `Default Value` property of a textbox to:
    `=GetSetting("DefaultUserName")`

Creating a library of well-named, reusable public functions is a key step in building a large, maintainable Access application.
