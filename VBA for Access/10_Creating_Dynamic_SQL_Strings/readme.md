# 10: Creating Dynamic SQL Strings

Often, the queries you need to run are not static. You need to build them **dynamically** based on user input from a form. For example, you might want to find all customers from a specific country that the user selects from a combo box.

This requires you to build a SQL string in your VBA code by concatenating the static parts of the query with the values from your form controls.

This is a fundamental skill, but it's also a place where many errors occur due to incorrect syntax, especially with text and dates.

## The Rules for Delimiting Criteria

When you add a value to the `WHERE` clause of a SQL string, you must surround it with the correct delimiters:

-   **Text/String:** Must be enclosed in single quotes (`'`). If the text itself contains a single quote, you must double it (`''`).
-   **Dates:** Must be enclosed in hash symbols (`#`). It's best to format the date in a universal format like `mm/dd/yyyy` or `yyyy-mm-dd`.
-   **Numbers:** Require **no** delimiters.

## Example: Filtering Based on Form Controls

Imagine you have a form `frmSearch` with three controls:
-   `txtCountry` (a text box for the country)
-   `txtMinOrderDate` (a text box for a start date)
-   `cboStatus` (a combo box for the order status)

This code will build a `WHERE` clause based on which controls the user has filled in.

```vba
' In the code module for the form frmSearch

Private Sub btnSearch_Click()
    Dim strSQL As String
    Dim strWhere As String
    
    strSQL = "SELECT * FROM tblOrders "
    strWhere = "WHERE 1=1 " ' Start with a true statement to make appending easy
    
    ' --- Build the WHERE clause dynamically ---
    
    ' 1. Filter for Country (Text)
    If Not IsNull(Me.txtCountry) And Me.txtCountry <> "" Then
        ' Note the single quotes surrounding the text value
        strWhere = strWhere & "AND [Country] = '" & Me.txtCountry.Value & "' "
    End If
    
    ' 2. Filter for Order Date (Date)
    If Not IsNull(Me.txtMinOrderDate) Then
        ' Note the # symbols surrounding the formatted date
        strWhere = strWhere & "AND [OrderDate] >= #" & Format(Me.txtMinOrderDate.Value, "mm/dd/yyyy") & "# "
    End If
    
    ' 3. Filter for Status (Number, assuming the combo box is bound to a numeric ID)
    If Not IsNull(Me.cboStatus) Then
        ' No delimiters needed for numbers
        strWhere = strWhere & "AND [StatusID] = " & Me.cboStatus.Value & " "
    End If
    
    ' --- Combine and run the query ---
    strSQL = strSQL & strWhere
    
    Debug.Print strSQL ' See the final SQL in the Immediate Window
    
    ' You can now use this SQL to open a recordset or apply it as a form's filter
    ' For example, to filter the current form:
    Me.Filter = strWhere
    Me.FilterOn = True
End Sub
```

### Explanation and Best Practices

1.  **`WHERE 1=1`**: This is a common trick. By starting your `WHERE` clause with a statement that is always true, you can append every subsequent condition with `AND ...` without having to worry about whether it's the *first* condition or not.
2.  **`IsNull` and `""`**: Always check if a control is `Null` (empty) or a zero-length string before adding it to your query.
3.  **Single Quotes for Text:** `... = '" & Me.txtCountry.Value & "' "`. This looks complex, but it's just wrapping the value in single quotes within the VBA string.
4.  **`Format()` for Dates:** Never just concatenate a date value directly. It might work on your machine but will fail on a machine with different regional settings. Always use `Format()` to convert the date to a specific, unambiguous string format that SQL can understand.
5.  **Use the `Filter` Property:** For filtering the *current* form, you don't need to build the full `SELECT * ...` string. You can just build the `WHERE` clause (without the word "WHERE") and assign it to the form's `Me.Filter` property, then set `Me.FilterOn = True`. This is very efficient.
